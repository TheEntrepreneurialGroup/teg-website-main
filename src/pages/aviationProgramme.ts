/**
 * Programme of the Aviation Management Conference, 3 June 2027, as of
 * December 2026. The topics are set; speakers follow at the end of February
 * 2027, so no session carries a name yet.
 *
 * Only start times are published. A block's span is the one place with an end
 * time. Times are 24-hour "H:MM"; `formatTime` renders them per language.
 */
import type { PageLang } from "../i18n/pageLang";

type L = Record<PageLang, string>;

export type SessionKind =
  | "welcome"
  | "keynote"
  | "panel"
  | "talks"
  | "break"
  | "closing";

export interface Session {
  start: string;
  kind: SessionKind;
  title: L;
  /** Titles of the 15-minute talks in an "Industry Talks" slot. */
  talks?: L[];
}

export interface ProgrammeBlock {
  title: L;
  from: string;
  to: string;
  sessions: Session[];
}

/** "13:50" → "13:50" in German, "1:50 pm" in English. */
export function formatTime(time: string, lang: PageLang): string {
  if (lang === "de") return time;
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${
    hours < 12 ? "am" : "pm"
  }`;
}

const INDUSTRY_TALKS: L = { de: "Industry Talks", en: "Industry talks" };
const COFFEE: L = { de: "Kaffee und Gespräche", en: "Coffee and conversation" };

export const programme: ProgrammeBlock[] = [
  {
    title: {
      de: "Flotte, Triebwerke, Hochlauf",
      en: "Fleet, engines, ramp-up",
    },
    from: "9:30",
    to: "12:40",
    sessions: [
      {
        start: "9:30",
        kind: "welcome",
        title: { de: "Begrüßung", en: "Welcome" },
      },
      {
        start: "9:40",
        kind: "keynote",
        title: {
          de: "Flotte 2050: Was die Branche bis 2030 entscheiden muss",
          en: "Fleet 2050: What the industry has to decide by 2030",
        },
      },
      {
        start: "10:10",
        kind: "keynote",
        title: {
          de: "Triebwerke: Verfügbarkeit heute, Architektur morgen",
          en: "Engines: availability today, architecture tomorrow",
        },
      },
      {
        start: "10:40",
        kind: "panel",
        title: {
          de: "Hochlauf auf Rate 75: Hält die Lieferkette?",
          en: "Ramping up to rate 75: Will the supply chain hold?",
        },
      },
      { start: "11:20", kind: "break", title: COFFEE },
      {
        start: "11:40",
        kind: "talks",
        title: INDUSTRY_TALKS,
        talks: [
          {
            de: "Zeit am Flügel: Triebwerke, Ersatzteile, Werkstattkapazität",
            en: "Time on wing: engines, spare parts, shop capacity",
          },
          {
            de: "Zivil und Verteidigung: zwei Kunden, eine Lieferkette",
            en: "Civil and defence: two customers, one supply chain",
          },
          {
            de: "Weniger Teile, weniger Lieferanten: Wie 3D-Druck komplexe Baugruppen vereinfacht",
            en: "Fewer parts, fewer suppliers: how 3D printing simplifies complex assemblies",
          },
          {
            de: "KI mit Zulassung: Was in Entwicklung, Fertigung und Wartung schon geht",
            en: "Certified AI: what already works in development, production and maintenance",
          },
        ],
      },
      {
        start: "12:40",
        kind: "break",
        title: { de: "Mittagspause", en: "Lunch break" },
      },
    ],
  },
  {
    title: {
      de: "Betreiber: Luftrettung und Airlines",
      en: "Operators: air rescue and airlines",
    },
    from: "13:50",
    to: "15:35",
    sessions: [
      {
        start: "13:50",
        kind: "keynote",
        title: {
          de: "Luftrettung als Innovationslabor: Was ein Betreiber vom Hersteller verlangt",
          en: "Air rescue as an innovation lab: what an operator expects from manufacturers",
        },
      },
      {
        start: "14:20",
        kind: "panel",
        title: {
          de: "Schneller, sparsamer, teurer? Was die nächste Hubschraubergeneration für Betreiber bedeutet",
          en: "Faster, more efficient, more expensive? What the next helicopter generation means for operators",
        },
      },
      {
        start: "14:50",
        kind: "talks",
        title: INDUSTRY_TALKS,
        talks: [
          {
            de: "Fachkräfte: Woher kommen Piloten, Techniker und Ingenieure?",
            en: "Skilled staff: where will pilots, technicians and engineers come from?",
          },
          {
            de: "SAF: Was kostet die Quote, und wer liefert?",
            en: "SAF: what does the mandate cost, and who delivers?",
          },
          {
            de: "Flugzeuge fehlen: Wie Airlines mit Lieferverzug und stehenden Triebwerken planen",
            en: "Aircraft shortage: how airlines plan around delivery delays and grounded engines",
          },
        ],
      },
      { start: "15:35", kind: "break", title: COFFEE },
    ],
  },
  {
    title: {
      de: "Neue Hersteller, Infrastruktur, Standort",
      en: "New manufacturers, infrastructure, Germany as a location",
    },
    from: "16:05",
    to: "18:00",
    sessions: [
      {
        start: "16:05",
        kind: "panel",
        title: {
          de: "Neue Flugzeuge, neue Hersteller: Wer finanziert, wer lässt zu?",
          en: "New aircraft, new manufacturers: who finances, who certifies?",
        },
      },
      {
        start: "16:35",
        kind: "talks",
        title: INDUSTRY_TALKS,
        talks: [
          {
            de: "Flugsicherung: mehr Kapazität mit KI und Remote Tower",
            en: "Air traffic control: more capacity with AI and remote towers",
          },
          {
            de: "Automatisierung am Flughafen: Was sich auf dem Vorfeld rechnet",
            en: "Airport automation: what pays off on the apron",
          },
          {
            de: "Drohnenabwehr am Flughafen",
            en: "Counter-drone defence at airports",
          },
        ],
      },
      {
        start: "17:20",
        kind: "keynote",
        title: {
          de: "Standort Deutschland: Was sich bis 2030 ändern muss",
          en: "Germany as an aviation location: what has to change by 2030",
        },
      },
      {
        start: "17:50",
        kind: "closing",
        title: {
          de: "Schlusswort, danach Get-together",
          en: "Closing remarks, followed by a get-together",
        },
      },
    ],
  },
];
