/**
 * Programme of the Aviation Management Conference, 3 June 2027, as of
 * December 2026. Most topics are set and six talk slots are deliberately
 * kept open for submissions. Speakers follow at the end of February 2027, so
 * no session carries a name yet.
 *
 * Industry briefings run 10 minutes: 5 from 11:40, 4 from 14:50, 4 from 16:35,
 * each slot with 5 to 10 minutes to spare for changing over. The totals (13
 * talks, 20 sessions, 6 open) also stand in words in AviationConference.tsx:
 * in the lede, the key figures, the programme note and "Mitwirken".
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
  /** The 10-minute talks in an "Industry Briefings" slot, by title. */
  talks?: L[];
  /** Further talks in the same slot still open for submissions. */
  openSlots?: 1 | 2;
}

export interface ProgrammeBlock {
  title: L;
  from: string;
  to: string;
  sessions: Session[];
}

/** "13:40" → "13:40" in German, "1:40 pm" in English. */
export function formatTime(time: string, lang: PageLang): string {
  if (lang === "de") return time;
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${
    hours < 12 ? "am" : "pm"
  }`;
}

const INDUSTRY_TALKS: L = {
  de: "Industry Briefings",
  en: "Industry briefings",
};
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
            de: "KI mit Zulassung: Was in Entwicklung, Fertigung und Wartung schon geht",
            en: "Certified AI: what already works in development, production and maintenance",
          },
        ],
        openSlots: 2,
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
    from: "13:40",
    to: "15:35",
    sessions: [
      {
        start: "13:40",
        kind: "keynote",
        title: {
          de: "Luftrettung als Innovationstreiber: Was ein Betreiber vom Hersteller verlangt",
          en: "Air rescue as a driver of innovation: what an operator expects from manufacturers",
        },
      },
      {
        start: "14:10",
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
            de: "Flugzeuge fehlen: Wie Airlines mit Lieferverzug und stehenden Triebwerken planen",
            en: "Aircraft shortage: how airlines plan around delivery delays and grounded engines",
          },
        ],
        openSlots: 2,
      },
      { start: "15:35", kind: "break", title: COFFEE },
    ],
  },
  {
    title: {
      de: "Neue Hersteller, Infrastruktur, Standort",
      en: "New manufacturers, infrastructure, Germany as a location",
    },
    from: "15:55",
    to: "18:00",
    sessions: [
      {
        start: "15:55",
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
            de: "Drohnenabwehr am Flughafen",
            en: "Counter-drone defence at airports",
          },
        ],
        openSlots: 2,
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
