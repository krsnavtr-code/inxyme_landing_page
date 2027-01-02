import { SubdomainModule } from "./types";

import SapPage from "./sap/page";
import SapThankYou from "./sap/thank-you";
import { metadata as sapMetadata } from "./sap/metadata";

import DataSciencePage from "./data-science/page";
import DataScienceThankYou from "./data-science/thank-you";
import { metadata as dataScienceMetadata } from "./data-science/metadata";

import FdePage from "./fde/page";
import FdeThankYou from "./fde/thank-you";
import { metadata as fdeMetadata } from "./fde/metadata";

import AiMlPage from "./ai-ml/page";
import AiMlThankYou from "./ai-ml/thank-you";
import { metadata as aiMlMetadata } from "./ai-ml/metadata";

import SapWebinarPage from "./sap-webinar/page";
import SapWebinarThankYou from "./sap-webinar/thank-you";
import { metadata as sapWebinarMetadata } from "./sap-webinar/metadata";

import ItalianPage from "./italian/page";
import ItalianThankYou from "./italian/thank-you";
import { metadata as italianMetadata } from "./italian/metadata";

import ArabicPage from "./arabic/page";
import ArabicThankYou from "./arabic/thank-you";
import { metadata as arabicMetadata } from "./arabic/metadata";

import KoreanPage from "./korean/page";
import KoreanThankYou from "./korean/thank-you";
import { metadata as koreanMetadata } from "./korean/metadata";

import MandarinPage from "./mandarin/page";
import MandarinThankYou from "./mandarin/thank-you";
import { metadata as mandarinMetadata } from "./mandarin/metadata";

import SpanishPage from "./spanish/page";
import SpanishThankYou from "./spanish/thank-you";
import { metadata as spanishMetadata } from "./spanish/metadata";

import FrenchPage from "./french/page";
import FrenchThankYou from "./french/thank-you";
import { metadata as frenchMetadata } from "./french/metadata";

import JapanesePage from "./japanese/page";
import JapaneseThankYou from "./japanese/thank-you";
import { metadata as japaneseMetadata } from "./japanese/metadata";

import GermanPage from "./german/page";
import GermanThankYou from "./german/thank-you";
import { metadata as germanMetadata } from "./german/metadata";

export const SUBDOMAIN_REGISTRY: Record<string, SubdomainModule> = {
  sap: {
    Component: SapPage,
    ThankYouComponent: SapThankYou,
    metadata: sapMetadata,
  },
  "data-science": {
    Component: DataSciencePage,
    ThankYouComponent: DataScienceThankYou,
    metadata: dataScienceMetadata,
  },
  fde: {
    Component: FdePage,
    ThankYouComponent: FdeThankYou,
    metadata: fdeMetadata,
  },
  "ai-ml": {
    Component: AiMlPage,
    ThankYouComponent: AiMlThankYou,
    metadata: aiMlMetadata,
  },
  "sap-webinar": {
    Component: SapWebinarPage,
    ThankYouComponent: SapWebinarThankYou,
    metadata: sapWebinarMetadata,
  },
  italian: {
    Component: ItalianPage,
    ThankYouComponent: ItalianThankYou,
    metadata: italianMetadata,
  },
  arabic: {
    Component: ArabicPage,
    ThankYouComponent: ArabicThankYou,
    metadata: arabicMetadata,
  },
  korean: {
    Component: KoreanPage,
    ThankYouComponent: KoreanThankYou,
    metadata: koreanMetadata,
  },
  mandarin: {
    Component: MandarinPage,
    ThankYouComponent: MandarinThankYou,
    metadata: mandarinMetadata,
  },
  spanish: {
    Component: SpanishPage,
    ThankYouComponent: SpanishThankYou,
    metadata: spanishMetadata,
  },
  french: {
    Component: FrenchPage,
    ThankYouComponent: FrenchThankYou,
    metadata: frenchMetadata,
  },
  japanese: {
    Component: JapanesePage,
    ThankYouComponent: JapaneseThankYou,
    metadata: japaneseMetadata,
  },
  german: {
    Component: GermanPage,
    ThankYouComponent: GermanThankYou,
    metadata: germanMetadata,
  },
};

export function getSubdomainModule(subdomain: string): SubdomainModule | null {
  const normalized = (subdomain || "").toLowerCase().trim();
  return SUBDOMAIN_REGISTRY[normalized] || null;
}

export function getAllSubdomainSlugs(): string[] {
  return Object.keys(SUBDOMAIN_REGISTRY);
}

export function isValidSubdomain(subdomain: string): boolean {
  const normalized = (subdomain || "").toLowerCase().trim();
  return Boolean(SUBDOMAIN_REGISTRY[normalized]);
}
