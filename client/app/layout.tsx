import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import VisitorTracker from "../components/VisitorTracker";
import CounselorChatBot from "../components/CounselorChatBot";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const GTM_ID = "GTM-WP77FSW2";

export const metadata: Metadata = {
  title: "Inxyme - Job-Ready Certification Courses | SAP, Data Science, AI/ML",
  description:
    "Inxyme is a premier e-learning platform offering job-ready certification courses in SAP, Data Science, AI/ML, and more. Start your career transformation today.",
  icons: {
    icon: [
      { rel: "icon", type: "image/png", url: "/images/inxyme-logo.png" },
      { rel: "icon", type: "image/x-icon", url: "/favicon.ico" },
    ],
    shortcut: "/images/inxyme-logo.png",
    apple: "/images/inxyme-logo.png",
  },
  verification: {
    google: "CknxLEi-2fHtHDEyeKydZvqLUFbx5eRVDUNT7UM_ueo",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-18502686371"
        />
        <Script
          id="google-tag-aw"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-18502686371');
            `,
          }}
        />

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* End Google Tag Manager */}

        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1656186522835498');
              fbq('track', 'PageView');
            `,
          }}
        />
        {/* End Meta Pixel Code */}

        {/* Tawk.to Script (Commented Out) */}
        {/*
        <Script
          id="tawk-to"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6aaa4135f70b143446323d1a/1k2kgtfb3';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
`,
          }}
        />
        */}
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {/* Meta Pixel (noscript) */}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1656186522835498&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel (noscript) */}
        <VisitorTracker />
        <CounselorChatBot />
        {children}
        {/* [GenLead Integration] Global UTM & Click-ID (gclid/fbclid) tracker for all lead forms */}
        <Script
          id="cv-utm-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var params = new URLSearchParams(window.location.search);
                  var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'gclid', 'fbclid'];
                  var hasNewUtm = utmKeys.some(function(k) { return params.has(k); });
                  var existing = {};
                  try { existing = JSON.parse(localStorage.getItem('cv_utm_tracking') || '{}'); } catch(e) {}
                  if (hasNewUtm || !existing.page_url) {
                    var data = {
                      utm_source: params.get('utm_source') || existing.utm_source || '',
                      utm_medium: params.get('utm_medium') || existing.utm_medium || '',
                      utm_campaign: params.get('utm_campaign') || existing.utm_campaign || '',
                      gclid: params.get('gclid') || existing.gclid || '',
                      fbclid: params.get('fbclid') || existing.fbclid || '',
                      page_url: window.location.href
                    };
                    localStorage.setItem('cv_utm_tracking', JSON.stringify(data));
                  }

                  var origFetch = window.fetch;
                  window.fetch = function(input, init) {
                    try {
                      var url = typeof input === 'string' ? input : (input && input.url) || '';
                      if (init && init.method && init.method.toUpperCase() === 'POST' && (url.indexOf('/api/leads') !== -1 || url.indexOf('/api/capture') !== -1) && typeof init.body === 'string') {
                        var saved = JSON.parse(localStorage.getItem('cv_utm_tracking') || '{}');
                        var bodyObj = JSON.parse(init.body);
                        ['utm_source', 'utm_medium', 'utm_campaign', 'gclid', 'fbclid', 'page_url'].forEach(function(k) {
                          if (!bodyObj[k] && saved[k]) bodyObj[k] = saved[k];
                        });
                        init = Object.assign({}, init, { body: JSON.stringify(bodyObj) });
                      }
                    } catch(e) {}
                    return origFetch.apply(this, arguments);
                  };
                } catch(e) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
