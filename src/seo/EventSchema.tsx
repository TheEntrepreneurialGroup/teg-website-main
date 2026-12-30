/**
 * Structured data (schema.org JSON-LD) for the upcoming events and for TEG
 * itself. It ships in the prerendered HTML, so search engines and AI crawlers
 * read date, place, organiser and price without running any script.
 *
 * Only facts that also stand on the page go in here: an event without a
 * confirmed time carries the date alone, one without a venue just the city.
 */
import React from "react";
import { localizePath, PageLang } from "../i18n/pageLang";
import {
  localize,
  pastConferences,
  upcomingConferences,
  upcomingEveningEvents,
} from "../pages/eventsData";
import { siteConfig } from "./siteConfig";

interface EventFacts {
  /** ISO 8601; date only until the times are announced. */
  startDate: string;
  endDate?: string;
  venue?: { name: string; streetAddress: string };
  /** Place name when the event is not in Munich. */
  place?: Record<PageLang, string>;
  /** Language the event is held in. */
  inLanguage?: string;
  image?: string;
  registrationUrl?: string;
  /** Lowest ticket price in euros, as stated on the page. */
  price?: string;
}

/** Keyed by the event's id in eventsData.ts. */
const facts: Record<string, EventFacts> = {
  supplychainconference2026: {
    startDate: "2026-12-08T09:00:00+01:00",
    endDate: "2026-12-08T18:30:00+01:00",
    venue: {
      name: "MaibornWolff Kraftwerk",
      streetAddress: "Drygalski-Allee 25",
    },
    inLanguage: "de",
    image: "/events/supply-chain/past/scmc-2026-1.webp",
  },
  "aviation-management-conference-2027": {
    startDate: "2027-06-03T09:30:00+02:00",
    endDate: "2027-06-03T18:00:00+02:00",
    place: {
      de: "Oberpfaffenhofen bei München",
      en: "Oberpfaffenhofen near Munich",
    },
    inLanguage: "de",
  },
  "enterprise-sales-summit-2027": {
    startDate: "2027-01-19T17:00:00+01:00",
    inLanguage: "de",
    image: "/events/enterprise-sales/og-cover.jpg",
    registrationUrl: "https://luma.com/teg-4sug",
  },
};

const organiser = {
  "@type": "Organization",
  name: siteConfig.organization.name,
  url: siteConfig.buildAbsoluteUrl("/"),
};

const pageUrl = (page: string, lang: PageLang) =>
  siteConfig.buildAbsoluteUrl(`${localizePath(page, lang)}/`);

function eventSchema(id: string, lang: PageLang) {
  // A past conference keeps its entry for as long as its page stays online.
  const listed = [
    ...upcomingConferences,
    ...upcomingEveningEvents,
    ...pastConferences,
  ].find((event) => event.id === id);
  const fact = facts[id];
  if (!listed || !fact || !listed.page) return undefined;
  const city = fact.place?.[lang] ?? (lang === "de" ? "München" : "Munich");
  // Theme or topic first, then the sentences shown on /events.
  const headline = "theme" in listed ? listed.theme : listed.topic;
  const description = [
    headline,
    "description" in listed ? listed.description : undefined,
  ]
    .filter((part) => part !== undefined)
    .map((part) => localize(part, lang).replace(/[.]$/, ""))
    .join(". ");
  return {
    "@type": "Event",
    name: localize(listed.title, lang),
    ...(description && { description: `${description}.` }),
    startDate: fact.startDate,
    ...(fact.endDate && { endDate: fact.endDate }),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    ...(fact.inLanguage && { inLanguage: fact.inLanguage }),
    url: pageUrl(listed.page, lang),
    ...(fact.image && { image: siteConfig.buildAbsoluteUrl(fact.image) }),
    location: {
      "@type": "Place",
      name: fact.venue?.name ?? city,
      address: {
        "@type": "PostalAddress",
        ...(fact.venue && { streetAddress: fact.venue.streetAddress }),
        addressLocality: city,
        addressCountry: "DE",
      },
    },
    organizer: organiser,
    ...(fact.registrationUrl && {
      offers: {
        "@type": "Offer",
        url: fact.registrationUrl,
        ...(fact.price && { price: fact.price, priceCurrency: "EUR" }),
        availability: "https://schema.org/LimitedAvailability",
      },
    }),
  };
}

const JsonLd: React.FC<{ data: unknown }> = ({ data }) => (
  <script
    type="application/ld+json"
    // "<" is escaped so no value can close the script element.
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

/** Every upcoming event listed in eventsData.ts, in listing order. */
export const upcomingEventIds = [
  ...upcomingConferences,
  ...upcomingEveningEvents,
].map((event) => event.id);

const EventSchema: React.FC<{ ids: string[]; lang: PageLang }> = ({
  ids,
  lang,
}) => {
  const events = ids
    .map((id) => eventSchema(id, lang))
    .filter((event) => event !== undefined);
  if (events.length === 0) return null;
  return (
    <JsonLd data={{ "@context": "https://schema.org", "@graph": events }} />
  );
};

export const OrganisationSchema: React.FC<{ lang: PageLang }> = ({ lang }) => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "NGO",
      name: siteConfig.organization.name,
      alternateName: ["TEG", "TEG München"],
      url: siteConfig.buildAbsoluteUrl("/"),
      logo: siteConfig.buildAbsoluteUrl(siteConfig.organization.logoPath),
      foundingDate: "1986",
      description: siteConfig.defaultDescription[lang],
      email: siteConfig.organization.email,
      address: { "@type": "PostalAddress", ...siteConfig.organization.address },
      sameAs: siteConfig.organization.sameAs,
    }}
  />
);

/**
 * An education programme TEG offers, described only by what its page says.
 * Carries no dates or duration, so it also fits a programme in preparation.
 */
export const ProgramSchema: React.FC<{
  name: string;
  description: string;
  /** German path of the programme's page, e.g. "/for-phds". */
  path: string;
  audience: string;
  lang: PageLang;
}> = ({ name, description, path, audience, lang }) => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalProgram",
      name,
      description,
      url: siteConfig.buildAbsoluteUrl(`${localizePath(path, lang)}/`),
      inLanguage: lang,
      provider: {
        "@type": "NGO",
        name: siteConfig.organization.name,
        url: siteConfig.buildAbsoluteUrl("/"),
      },
      audience: { "@type": "Audience", audienceType: audience },
    }}
  />
);

/** Questions and answers as shown on a page, for search engines. */
export const FaqSchema: React.FC<{ items: { q: string; a: string }[] }> = ({
  items,
}) => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    }}
  />
);

export default EventSchema;
