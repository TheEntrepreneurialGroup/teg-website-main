/**
 * Aviation Management Conference 2027 — sub-page of /events.
 * Built along the lines of SupplyChainConference.tsx; aviation.css adds the
 * conference's sky hero and wordmark.
 *
 * Deliberately absent until confirmed: speakers (names, companies), the exact
 * venue, registration and price. The sections for them are left out rather
 * than shown with placeholders; the programme's note says when speakers follow.
 *
 * Rendered in German at /conferences/… and in English at /en/conferences/….
 * Both are prerendered, so every word below ships as static HTML.
 */
import React from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./editorial.css";
import "./aviation.css";
import AircraftPlan from "../components/events/AircraftPlan";
import {
  ContactCard,
  ContactPerson,
  TegFounders,
} from "../components/events/EditorialParts";
import LanguageNotice from "../components/LanguageNotice";
import { PageLang, useLocalizePath, usePageLang } from "../i18n/pageLang";
import EventSchema from "../seo/EventSchema";
import { formatTime, programme, Session } from "./aviationProgramme";
import { localize, pastConferences } from "./eventsData";

/** Montserrat 800 is not in the site-wide font request; subset to the wordmark. */
const WORDMARK_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Montserrat:wght@800&text=AVITON&display=swap";
const DATE = "2027-06-03";

const copy = {
  de: {
    when: [
      "3. Juni 2027",
      "9:30 bis 18:00 Uhr",
      "Oberpfaffenhofen bei München",
    ],
    lede: "Ein Tag für die Menschen, die über Flotten, Triebwerke, Lieferketten und den Luftverkehrsstandort Deutschland entscheiden. Vier Keynotes, drei Panels und 13 kurze Industry Talks auf einer Bühne.",
    viewProgramme: "Zum Programm",
    becomePartner: "Als Partner mitwirken",
    partnerSubject: "Aviation Management Conference 2027: Partnerschaft",
    glance: "Auf einen Blick",
    facts: [
      ["150–200", "Teilnehmende, Teilnahme auf Bewerbung"],
      [
        "20",
        "Programmpunkte: 4\u00a0Keynotes, 3\u00a0Panels, 13\u00a0Industry\u00a0Talks",
      ],
      ["1", "Tag, eine Bühne"],
    ],
    aboutHeading: "Worum es geht",
    aboutLead:
      "Die Auftragsbücher der zivilen Luftfahrt sind voll, und trotzdem fehlt es an Flugzeugen. Triebwerke und Zulieferteile sind knapp, Kerosin und Standortkosten drücken auf die Margen.",
    aboutText:
      "Parallel muss die Branche über die nächste Flugzeuggeneration entscheiden. Die Konferenz bringt die Menschen zusammen, die diese Entscheidungen treffen: Hersteller, Zulieferer, Betreiber, Forschung und Verbände.",
    questionsIntro: "Das Programm folgt drei Fragen:",
    questions: [
      "Was lässt sich bis 2030 liefern,",
      "was muss für die Flotte von 2050 jetzt entschieden werden,",
      "und wer bezahlt es?",
    ],
    focusHeading: "Fokus",
    focus: [
      {
        title: "Flotte, Triebwerke, Hochlauf",
        points: [
          "Welche Flottenentscheidungen bis 2030 fallen müssen",
          "Triebwerke und Ersatzteile: Verfügbarkeit und Werkstattkapazität",
          "Hochlauf auf Rate 75 und die Belastbarkeit der Lieferkette",
          "Zivil und Verteidigung in einer Lieferkette",
          "Weniger Teile durch 3D-Druck und KI mit Zulassung",
        ],
      },
      {
        title: "Betreiber: Luftrettung und Airlines",
        points: [
          "Luftrettung als Innovationstreiber",
          "Die nächste Hubschraubergeneration aus Sicht der Betreiber",
          "Airlines zwischen Lieferverzug und stehenden Triebwerken",
          "SAF: Kosten der Quote und Lieferfähigkeit",
          "Fachkräfte: Piloten, Techniker, Ingenieure",
        ],
      },
      {
        title: "Neue Hersteller, Infrastruktur, Standort",
        points: [
          "Neue Flugzeuge: Finanzierung und Zulassung",
          "Flugsicherung: Kapazität mit KI und Remote Tower",
          "Automatisierung auf dem Vorfeld",
          "Drohnenabwehr am Flughafen",
          "Luftverkehrsstandort Deutschland",
        ],
      },
    ],
    programmeHeading: "Programm",
    programmeNote:
      "Stand Dezember 2026. Die Themen stehen weitgehend, sechs Talk-Slots sind noch offen. Die Besetzung geben wir Ende Februar 2027 bekannt.",
    span: (from: string, to: string) => `${from} bis ${to} Uhr`,
    kinds: { keynote: "Keynote", panel: "Panel", talks: "Industry Talks" },
    talkLength: "je 10 Minuten",
    openSlots: { 1: "Ein offener Slot:", 2: "Zwei offene Slots:" },
    proposeTopic: "Thema einreichen",
    topicSubject: "Aviation Management Conference 2027: Themenvorschlag",
    joinHeading: "Teilnahme",
    terms: [
      ["Datum", "3. Juni 2027, 9:30 bis 18:00 Uhr, danach Get-together"],
      [
        "Ort",
        "Oberpfaffenhofen bei München. Den genauen Ort geben wir mit der Anmeldung bekannt.",
      ],
      ["Sprache", "Deutsch"],
      ["Format", "Eine Bühne mit Keynotes, Panels und Industry Talks"],
      [
        "Publikum",
        "150 bis 200 Teilnehmende, vor allem Führungskräfte aus Luftfahrtindustrie, Luftverkehr und Forschung, dazu Young Professionals",
      ],
      [
        "Anmeldung",
        "Die Teilnahme ist nur auf Bewerbung möglich. Den Start der Bewerbung geben wir an dieser Stelle bekannt.",
      ],
      [
        "Medien",
        "Die Konferenz findet ohne Presse und ohne Aufzeichnung statt. Es werden nur Fotos gemacht.",
      ],
    ],
    involveHeading: "Mitwirken",
    involveSpeakers: {
      title: "Für Referentinnen und Referenten",
      text: [
        "Eine Keynote besteht aus etwa 20 Minuten Vortrag und 10 Minuten Fragen, ein Panel aus 30 Minuten Gespräch und 10 Minuten Fragen. Industry Talks dauern 10 Minuten. Thema und Zuschnitt stimmen wir vorab ab. Durch Panels und Fragerunden führen gebriefte Mitglieder der TEG.",
        "Sechs Talk-Slots von je 10 Minuten halten wir für Einreichungen frei. Schreiben Sie uns Thema und Referentin oder Referent in wenigen Sätzen.",
      ],
    },
    involvePartners: {
      title: "Als Partner",
      points: [
        [
          "Inhalte:",
          "Themen setzen, Referentinnen und Referenten vorschlagen oder stellen.",
        ],
        ["Netzwerk:", "Mitglieder und Kunden auf die Konferenz hinweisen."],
        [
          "Sichtbarkeit:",
          "Als Partner genannt werden, vor Ort und in den Unterlagen.",
        ],
      ],
    },
    involveClosing: [
      "Wir freuen uns über eine kurze Nachricht an die ",
      "unten genannten Ansprechpartner",
      ".",
    ],
    contactHeading: "Kontakt",
    contactText:
      "Für Partnerschaften und Speaker-Anfragen zu dieser Konferenz.",
    contactRole: "Organisation und Programm",
    pastHeading: "Zuletzt veranstaltet",
    pastLink: "Alle Events der TEG",
  },
  en: {
    when: ["3 June 2027", "9:30 am to 6:00 pm", "Oberpfaffenhofen near Munich"],
    lede: "One day for the people who decide on fleets, engines, supply chains and Germany's future as an aviation location. Four keynotes, three panels and 13 short industry talks on one stage. The conference is held in German.",
    viewProgramme: "View programme",
    becomePartner: "Become a partner",
    partnerSubject: "Aviation Management Conference 2027: Partnership",
    glance: "At a glance",
    facts: [
      ["150–200", "Participants, by application"],
      [
        "20",
        "Sessions: 4\u00a0keynotes, 3\u00a0panels, 13\u00a0industry\u00a0talks",
      ],
      ["1", "Day, one stage"],
    ],
    aboutHeading: "What it is about",
    aboutLead:
      "Order books in civil aviation are full, and yet aircraft are in short supply. Engines and supplier parts are scarce, while fuel and location costs squeeze margins.",
    aboutText:
      "At the same time, the industry has to decide on the next generation of aircraft. The conference brings together the people who make these decisions: manufacturers, suppliers, operators, research and associations.",
    questionsIntro: "The programme follows three questions:",
    questions: [
      "What can be delivered by 2030?",
      "What has to be decided now for the fleet of 2050?",
      "And who pays for it?",
    ],
    focusHeading: "Focus",
    focus: [
      {
        title: "Fleet, engines, ramp-up",
        points: [
          "Which fleet decisions have to be made by 2030",
          "Engines and spare parts: availability and shop capacity",
          "Ramping up to rate 75 and the resilience of the supply chain",
          "Civil and defence in one supply chain",
          "Fewer parts through 3D printing, and certified AI",
        ],
      },
      {
        title: "Operators: air rescue and airlines",
        points: [
          "Air rescue as a driver of innovation",
          "The next helicopter generation from the operators' point of view",
          "Airlines between delivery delays and grounded engines",
          "SAF: cost of the mandate and supply",
          "Skilled staff: pilots, technicians, engineers",
        ],
      },
      {
        title: "New manufacturers, infrastructure, Germany as a location",
        points: [
          "New aircraft: financing and certification",
          "Air traffic control: capacity with AI and remote towers",
          "Automation on the apron",
          "Counter-drone defence at airports",
          "Germany as an aviation location",
        ],
      },
    ],
    programmeHeading: "Programme",
    programmeNote:
      "As of December 2026. Most topics are set; six talk slots are still open. Speakers will be announced at the end of February 2027.",
    span: (from: string, to: string) => `${from} to ${to}`,
    kinds: { keynote: "Keynote", panel: "Panel", talks: "Industry talks" },
    talkLength: "10 minutes each",
    openSlots: { 1: "One open slot:", 2: "Two open slots:" },
    proposeTopic: "submit a topic",
    topicSubject: "Aviation Management Conference 2027: Topic proposal",
    joinHeading: "Participation",
    terms: [
      ["Date", "3 June 2027, 9:30 am to 6:00 pm, followed by a get-together"],
      [
        "Venue",
        "Oberpfaffenhofen near Munich. The exact venue will be announced with registration.",
      ],
      ["Language", "German"],
      ["Format", "One stage with keynotes, panels and industry talks"],
      [
        "Audience",
        "150 to 200 participants, mainly executives from the aviation industry, air transport and research, plus young professionals",
      ],
      [
        "Registration",
        "Participation is by application only. We will announce the start of applications here.",
      ],
      [
        "Media",
        "The conference takes place without press and without recording. Only photos are taken.",
      ],
    ],
    involveHeading: "Get involved",
    involveSpeakers: {
      title: "For speakers",
      text: [
        "A keynote is about 20 minutes of talk followed by 10 minutes of questions; a panel is 30 minutes of discussion followed by 10 minutes of questions. Industry talks last 10 minutes. We agree on topic and angle in advance. Panels and Q&A sessions are moderated by briefed TEG members.",
        "We are keeping six talk slots of 10 minutes each open for submissions. Send us your topic and speaker in a few sentences.",
      ],
    },
    involvePartners: {
      title: "As a partner",
      points: [
        ["Content:", "set topics, suggest or provide speakers."],
        ["Network:", "point members and customers to the conference."],
        [
          "Visibility:",
          "be named as a partner, on site and in the conference materials.",
        ],
      ],
    },
    involveClosing: [
      "We look forward to a short message to the ",
      "contacts listed below",
      ".",
    ],
    contactHeading: "Contact",
    contactText: "For partnerships and speaker enquiries for this conference.",
    contactRole: "Organisation and programme",
    pastHeading: "Recent conferences",
    pastLink: "All TEG events",
  },
} satisfies Record<PageLang, unknown>;

type Copy = (typeof copy)[PageLang];

/** Both organise the conference, so both cards carry the same role. */
const contacts: Omit<ContactPerson, "role">[] = [
  {
    name: "Markus Ramsauer",
    photo: "/events/enterprise-sales/team/ramsauer.webp",
    email: "markus.ramsauer@teg-ev.de",
    linkedin: "https://www.linkedin.com/in/markus-ramsauer-0488763a5/",
  },
  // Portrait follows; until then the card shows his initials.
  { name: "Can Canitez", email: "can.canitez@teg-ev.de" },
];
/** Receives the partner enquiries and the topic proposals sent from the page. */
const enquiries = contacts[0];
const mailto = (subject: string) =>
  `mailto:${enquiries.email}?subject=${encodeURIComponent(subject)}`;

/**
 * The most recent conference leads the list. It is not in `pastConferences`
 * yet (on /events it still stands as the next one) and has no photos, so its
 * wordmark takes their place.
 */
const supplyChain = {
  page: "/conferences/supplychain-management-conference",
  title: "Supply Chain Management Conference",
  wordmark: "/events/supply-chain/wordmark.webp",
  meta: {
    de: "8. Dezember 2026, MaibornWolff Kraftwerk, München",
    en: "8 December 2026, MaibornWolff Kraftwerk, Munich",
  },
  note: {
    de: "Über 20 Referentinnen und Referenten, unter anderem von Intel, Siltronic und ams Osram.",
    en: "More than 20 speakers, including from Intel, Siltronic and ams Osram.",
  },
};

const SessionRow: React.FC<{ session: Session; lang: PageLang; t: Copy }> = ({
  session,
  lang,
  t,
}) => {
  const kind =
    session.kind === "keynote" ||
    session.kind === "panel" ||
    session.kind === "talks"
      ? t.kinds[session.kind]
      : undefined;
  return (
    <li className={kind ? `session ${session.kind}` : "session quiet"}>
      <time dateTime={`${DATE}T${session.start.padStart(5, "0")}+02:00`}>
        {formatTime(session.start, lang)}
      </time>
      {kind && (
        <p className="kind">
          {kind}
          {session.talks && <span>{t.talkLength}</span>}
        </p>
      )}
      {session.talks ? (
        <ul className="talk-list">
          {session.talks.map((talk) => (
            <li key={talk.de}>{talk[lang]}</li>
          ))}
          {session.openSlots && (
            <li className="open">
              {t.openSlots[session.openSlots]}{" "}
              <a href={mailto(t.topicSubject)}>{t.proposeTopic}</a>
            </li>
          )}
        </ul>
      ) : (
        <h4>{session.title[lang]}</h4>
      )}
    </li>
  );
};

const AviationConference: React.FC = () => {
  const lang = usePageLang();
  const localizePath = useLocalizePath();
  const t = copy[lang];
  return (
    <div className="ev amc" lang={lang}>
      <Helmet>
        <link rel="stylesheet" href={WORDMARK_FONT_URL} />
      </Helmet>
      <EventSchema ids={["aviation-management-conference-2027"]} lang={lang} />
      <section className="hero">
        <LanguageNotice kind="conference" />
        <div className="wrap">
          <AircraftPlan className="plan" />
          <p className="theme">Frontier Civil Aviation</p>
          <h1 className="wordmark" aria-label="Aviation Management Conference">
            {/* The space keeps the words apart for anything that reads the
                heading as text; each span is its own line on screen. */}
            <span className="wm-bold">Aviation</span>{" "}
            <span className="wm-light">Management Conference</span>
          </h1>
          <p className="when">
            {t.when.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
          <p className="lede">{t.lede}</p>
          <div className="actions">
            <a className="btn primary" href="#programm">
              {t.viewProgramme}
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a className="btn ghost" href={mailto(t.partnerSubject)}>
              {t.becomePartner}
            </a>
          </div>
        </div>
      </section>

      <section className="band flush" id="eckdaten" aria-label={t.glance}>
        <div className="wrap">
          <dl className="facts">
            {t.facts.map(([figure, label]) => (
              <div key={figure}>
                <dt>{figure}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band flush" id="thema">
        <div className="wrap">
          <div className="split">
            <h2 className="h2">{t.aboutHeading}</h2>
            <div className="about-text">
              <p className="lead-text">{t.aboutLead}</p>
              <p>{t.aboutText}</p>
            </div>
          </div>
          <p className="questions">
            <span className="questions-intro">{t.questionsIntro}</span>{" "}
            {t.questions.map((question) => (
              <React.Fragment key={question}>
                <span>{question}</span>{" "}
              </React.Fragment>
            ))}
          </p>
        </div>
      </section>

      <section className="band flush" id="fokus">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">{t.focusHeading}</h2>
          </div>
          <div className="topics">
            {t.focus.map((topic) => (
              <div className="topic" key={topic.title}>
                <h3>{topic.title}</h3>
                <ul>
                  {topic.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band flush tint" id="programm">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">{t.programmeHeading}</h2>
            <p className="intro">{t.programmeNote}</p>
          </div>
          {programme.map((block) => (
            <div className="block" key={block.title.de}>
              <div className="block-head">
                <h3>{block.title[lang]}</h3>
                <p>
                  {t.span(
                    formatTime(block.from, lang),
                    formatTime(block.to, lang),
                  )}
                </p>
              </div>
              <ol className="sessions">
                {block.sessions.map((session) => (
                  <SessionRow
                    key={session.start}
                    session={session}
                    lang={lang}
                    t={t}
                  />
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="band flush" id="teilnahme">
        <div className="wrap split">
          <h2 className="h2">{t.joinHeading}</h2>
          <dl className="terms">
            {t.terms.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band flush" id="mitwirken">
        <div className="wrap split">
          <h2 className="h2">{t.involveHeading}</h2>
          <div className="involve">
            <div>
              <h3>{t.involveSpeakers.title}</h3>
              {t.involveSpeakers.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div>
              <h3>{t.involvePartners.title}</h3>
              <ul>
                {t.involvePartners.points.map(([label, text]) => (
                  <li key={label}>
                    <b>{label}</b> {text}
                  </li>
                ))}
              </ul>
            </div>
            <p className="involve-closing">
              {t.involveClosing[0]}
              <a href="#kontakt">{t.involveClosing[1]}</a>
              {t.involveClosing[2]}
            </p>
          </div>
        </div>
      </section>

      <section className="band flush" id="kontakt">
        <div className="wrap org">
          <div className="org-text">
            <h2 className="h2">{t.contactHeading}</h2>
            <p>{t.contactText}</p>
          </div>
          <div className="contacts">
            {contacts.map((person) => (
              <ContactCard
                key={person.name}
                person={{ ...person, role: t.contactRole }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="band flush tint" id="bisher">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">{t.pastHeading}</h2>
            <p className="intro">
              <Link to={localizePath("/events")}>{t.pastLink}</Link>
            </p>
          </div>
          <div className="past">
            <article className="conf">
              <div className="photos mark">
                <img src={supplyChain.wordmark} alt="" loading="lazy" />
              </div>
              <span className="year">{supplyChain.meta[lang]}</span>
              <h3>
                <Link to={localizePath(supplyChain.page)}>
                  {supplyChain.title}
                </Link>
              </h3>
              <p>{supplyChain.note[lang]}</p>
            </article>
            {pastConferences.map((conf) => (
              <article className="conf" key={conf.id}>
                <div className="photos">
                  <img
                    src={conf.photos[0].src}
                    alt={localize(conf.photos[0].alt, lang)}
                    loading="lazy"
                  />
                </div>
                <span className="year">
                  {localize(conf.date, lang)}, {localize(conf.location, lang)}
                </span>
                <h3>{localize(conf.title, lang)}</h3>
                <p>{localize(conf.note, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band flush" id="ueber">
        <div className="wrap">
          <TegFounders />
        </div>
      </section>
    </div>
  );
};

export default AviationConference;
