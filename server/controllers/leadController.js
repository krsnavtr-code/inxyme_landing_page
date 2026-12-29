const db = require("../config/db");
const { sendLeadNotificationToAdmin } = require("../services/mailService");
const { pushToGenlead } = require("../services/genleadService");

exports.captureLead = async (req, res) => {
  const {
    name,
    email,
    phone,
    state,
    qualification,
    specialisation,
    university,
    program,
    subdomain,
    source,
    timeSlot,
    time_slot,
  } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and phone number are required",
    });
  }

  const cleanSubdomain = (subdomain || "sap").toLowerCase().trim();
  const cleanTimeSlot = (timeSlot || time_slot || "").trim();

  try {
    // 1. Insert lead record into database
    try {
      await db.execute(
        `INSERT INTO leads (name, email, phone, state, qualification, specialisation, university, program, time_slot, subdomain, source) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name.trim(),
          email.trim(),
          phone.trim(),
          state ? state.trim() : null,
          qualification ? qualification.trim() : null,
          specialisation ? specialisation.trim() : null,
          university ? university.trim() : null,
          program ? program.trim() : null,
          cleanTimeSlot || null,
          cleanSubdomain,
          source ? source.trim() : "landing-page",
        ],
      );
    } catch (colErr) {
      console.warn("Fallback to standard lead insert:", colErr.message);
      try {
        await db.execute(
          `INSERT INTO leads (name, email, phone, state, qualification, time_slot, subdomain, source) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            name.trim(),
            email.trim(),
            phone.trim(),
            state ? state.trim() : null,
            qualification ? qualification.trim() : null,
            cleanTimeSlot || null,
            cleanSubdomain,
            source ? source.trim() : "landing-page",
          ],
        );
      } catch (innerErr) {
        await db.execute(
          `INSERT INTO leads (name, email, phone, state, qualification, subdomain, source) 
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            name.trim(),
            email.trim(),
            phone.trim(),
            state ? state.trim() : null,
            qualification ? qualification.trim() : null,
            cleanSubdomain,
            source ? source.trim() : "landing-page",
          ],
        );
      }
    }

    console.log(
      `[LEAD CAPTURED] ${name} | ${email} | ${phone} | TimeSlot: ${cleanTimeSlot || "N/A"} | Subdomain: ${cleanSubdomain} | Source: ${source}`,
    );

    // 2. Dispatch email notification to admin asynchronously
    sendLeadNotificationToAdmin({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      state: state ? state.trim() : null,
      qualification: qualification ? qualification.trim() : null,
      specialisation: specialisation ? specialisation.trim() : null,
      university: university ? university.trim() : null,
      program: program ? program.trim() : null,
      subdomain: cleanSubdomain,
      source: source ? source.trim() : "landing-page",
      timeSlot: cleanTimeSlot || null,
    }).catch((mailErr) => {
      console.error("[MAIL ASYNC ERROR]:", mailErr.message);
    });
    // 3. Push lead in real-time to Genlead CRM
    pushToGenlead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      course: program || specialisation || qualification || cleanSubdomain || "Landing Page",
      source: source || "Landing Page",
      lead_type: "Landing Page Lead",
      landing_page: req.body.page_url || req.headers.referer || "",
      utm_source: req.body.utm_source || req.query.utm_source || null,
      utm_medium: req.body.utm_medium || req.query.utm_medium || null,
      utm_campaign: req.body.utm_campaign || req.query.utm_campaign || null,
      gclid: req.body.gclid || req.query.gclid || null,
      fbclid: req.body.fbclid || req.query.fbclid || null,
      message: [
        state ? `State: ${state.trim()}` : "",
        cleanTimeSlot ? `Slot: ${cleanTimeSlot}` : "",
        university ? `University: ${university.trim()}` : "",
      ]
        .filter(Boolean)
        .join(" | "),
    }).catch((syncErr) => {
      console.error("[GENLEAD SYNC ASYNC ERROR]:", syncErr.message);
    });

    return res.status(201).json({
      success: true,
      message: "Lead captured successfully and saved in database",
    });
  } catch (error) {
    console.error("Lead capture database error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while saving lead",
      error: error.message,
    });
  }
};

exports.getLeads = async (req, res) => {
  const { subdomain, search, limit = 50, offset = 0 } = req.query;

  try {
    let query = "SELECT * FROM leads WHERE 1=1";
    let params = [];

    if (subdomain) {
      query += " AND subdomain = ?";
      params.push(subdomain.toLowerCase().trim());
    }

    if (search && search.trim()) {
      query += " AND (name LIKE ? OR email LIKE ? OR phone LIKE ? OR program LIKE ? OR specialisation LIKE ?)";
      const pattern = `%${search.trim()}%`;
      params.push(pattern, pattern, pattern, pattern, pattern);
    }

    // Count query
    let countQuery = query.replace("SELECT *", "SELECT COUNT(*) as total");
    const [countRows] = await db.execute(countQuery, params);
    const total = countRows[0]?.total || 0;

    query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.execute(query, params);
    return res.json({
      success: true,
      count: rows.length,
      total,
      leads: rows,
      data: rows,
    });
  } catch (error) {
    console.error("Fetch leads error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching leads",
      error: error.message,
    });
  }
};

// CRM Sync API Endpoint with authentication and filtering
exports.syncLeads = async (req, res) => {
  const apiKey = req.headers["x-api-key"];
  const CRM_API_KEY = process.env.CRM_API_KEY || "your-secret-crm-api-key";

  // API Key Authentication
  if (!apiKey || apiKey !== CRM_API_KEY) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized - Invalid or missing API key",
    });
  }

  const {
    subdomain,
    last_sync,
    start_date,
    end_date,
    limit = 100,
    offset = 0,
  } = req.query;

  try {
    let query = "SELECT * FROM leads WHERE 1=1";
    let params = [];

    // Subdomain filter
    if (subdomain) {
      query += " AND subdomain = ?";
      params.push(subdomain.toLowerCase().trim());
    }

    // Date range filter (using last_sync timestamp or start_date/end_date)
    if (last_sync) {
      query += " AND created_at >= ?";
      params.push(last_sync);
    } else if (start_date) {
      query += " AND created_at >= ?";
      params.push(start_date);
      if (end_date) {
        query += " AND created_at <= ?";
        params.push(end_date);
      }
    }

    // Ordering and pagination
    query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.execute(query, params);

    // Get total count for pagination
    let countQuery = "SELECT COUNT(*) as total FROM leads WHERE 1=1";
    let countParams = [];

    if (subdomain) {
      countQuery += " AND subdomain = ?";
      countParams.push(subdomain.toLowerCase().trim());
    }

    if (last_sync) {
      countQuery += " AND created_at >= ?";
      countParams.push(last_sync);
    } else if (start_date) {
      countQuery += " AND created_at >= ?";
      countParams.push(start_date);
      if (end_date) {
        countQuery += " AND created_at <= ?";
        countParams.push(end_date);
      }
    }

    const [countResult] = await db.execute(countQuery, countParams);
    const total = countResult[0].total;

    // Get latest sync timestamp for next incremental sync
    const [latestResult] = await db.execute(
      "SELECT MAX(created_at) as latest_sync FROM leads",
    );
    const latestSync = latestResult[0].latest_sync;

    return res.json({
      success: true,
      data: {
        leads: rows,
        pagination: {
          total,
          limit: parseInt(limit),
          offset: parseInt(offset),
          has_more: parseInt(offset) + parseInt(limit) < total,
        },
        sync_info: {
          latest_sync: latestSync,
          synced_count: rows.length,
          timestamp: new Date().toISOString(),
        },
      },
    });
  } catch (error) {
    console.error("CRM sync error:", error);
    return res.status(500).json({
      success: false,
      message: "Error syncing leads",
      error: error.message,
    });
  }
};

