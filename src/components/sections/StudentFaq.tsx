import { ChevronRight } from "lucide-react";
import { PageLang, usePageLang } from "../../i18n/pageLang";

type FaqGroup =
  | "audience"
  | "commitment"
  | "science"
  | "engineering"
  | "business"
  | "law"
  | "programme";

interface FaqEntry {
  /** Gruppe mit eigener Zwischenüberschrift; die Reihenfolge steht in groupOrder. */
  group: FaqGroup;
  question: string;
  /** Absätze der Antwort; jede Antwort steht für sich, da Suchmaschinen sie einzeln zitieren. */
  answer: string[];
}

const faqsDe: FaqEntry[] = [
  {
    group: "audience",
    question:
      "Aus welchen Studiengängen kommen die meisten Teilnehmer der YBLA, und woran erkenne ich, ob sie zu mir passt, wenn mein Studiengang nicht dazugehört?",
    answer: [
      "Die meisten Teilnehmer der Young Business Leadership Academy (YBLA) kommen aus den Naturwissenschaften, der Technik, der Wirtschaft, den Rechtswissenschaften (Jura) und der Mathematik. Die YBLA richtet sich an alle Studiengänge.",
      "Rund ein Drittel jedes Jahrgangs studiert eine Naturwissenschaft, am häufigsten Biologie, gefolgt von Chemie und Biochemie. Aus der Technik kommen vor allem Maschinenbau, Elektrotechnik und Informatik, dazu in jedem Jahrgang ein bis zwei Teilnehmer aus der Luft- und Raumfahrt (Aerospace).",
      "Diese Fächer haben eines gemeinsam: Von ihnen führen klare Wege in Positionen mit großer Personalverantwortung. Ein großer Teil der YBLA handelt davon, Führungskräfte zu führen und zu entwickeln, also von Organisationen mit mehreren Führungsebenen.",
      "Daran kannst du auch bei einem seltenen Studiengang prüfen, ob die YBLA zu dir passt: Gibt es in deinem Feld Organisationen dieser Größe, und willst du dort ins mittlere oder obere Management? Wer zum Beispiel Musik studiert und ins Management eines Musikkonzerns möchte, ist in der YBLA richtig. Wer ein Orchester leiten will, führt ebenfalls, nimmt aus der YBLA aber wenig mit.",
      "Der Antrieb ist je nach Fach verschieden. Wer Wirtschaft studiert, will meist ein Unternehmen oder einen Geschäftsbereich verantworten. In Technik und Informatik ist es der Wunsch, große technische Vorhaben umzusetzen, die nur ein sehr großes Team bauen kann. In den Naturwissenschaften ist es der Wunsch, Forschung Wirklichkeit werden zu lassen: Produkte entwickeln, Krankheiten heilen, Klimaprobleme lösen.",
    ],
  },
  {
    group: "audience",
    question: "Kann ich an der YBLA berufsbegleitend teilnehmen?",
    answer: [
      "Ja, in den ersten zwei Berufsjahren. Sieh dir vor der Bewerbung alle Workshop-Samstage unter „Termine & Roadmap“ an und prüfe, ob du an jedem dieser Termine kannst. Sie sind Pflicht, Ausweichtermine gibt es dafür nicht.",
      "Neben einer Vollzeitstelle empfiehlt die TEG, während der Young Business Leadership Academy (YBLA) nichts Weiteres aufzunehmen: keine zweite Fortbildung, keine Selbstständigkeit, kein größeres Ehrenamt und keine zusätzlichen Projekte. Nach unserer Erfahrung schöpfen Vollzeitstelle, YBLA und Privatleben zusammen die Kapazität bereits aus. Wer darüber hinausgeht, riskiert über die 18 Monate der YBLA eine Überlastung.",
      "Wenn du dich nicht für überdurchschnittlich belastbar hältst, empfiehlt die TEG, die Arbeitszeit während der YBLA nach Möglichkeit auf 35 oder 32 Stunden pro Woche zu reduzieren.",
    ],
  },
  {
    group: "commitment",
    question:
      "Kann ich die YBLA absolvieren, wenn ich studiere und 20 Stunden pro Woche als Werkstudent arbeite?",
    answer: [
      "Ja. Studium, ein Werkstudentenjob mit 20 Stunden pro Woche und die Young Business Leadership Academy (YBLA) lassen sich verbinden. Sieh dir vor der Bewerbung alle Workshop-Samstage unter „Termine & Roadmap“ an und prüfe, ob du an jedem dieser Termine kannst. Die Betreuung im Industrie-Seminar und bei der Theoretischen Arbeit plant die TEG um deinen Job herum.",
      "Darüber hinaus empfiehlt die TEG, während der YBLA nichts Weiteres aufzunehmen. Das gilt besonders für studentische Initiativen: kein aktives Engagement und kein Vorstandsamt während der YBLA. Nach unserer Erfahrung schöpfen Studium, Werkstudentenjob und YBLA die Kapazität bereits aus. Wer darüber hinausgeht, riskiert über die 18 Monate der YBLA eine Überlastung.",
      "Einige Teilnehmer wurden aufgenommen, weil sie als Vorstand einer Initiative gezeigt haben, dass sie führen können. Wenn das auf dich zutrifft, organisiere die Übergabe deines Amts bitte rechtzeitig vor dem Start der YBLA.",
    ],
  },
  {
    group: "commitment",
    question: "Kann ich während der YBLA ein Vollzeit-Praktikum machen?",
    answer: [
      "Ja. Für das Semester, in dem du ein Vollzeit-Praktikum machst, empfiehlt die TEG, neben dem Praktikum und der Young Business Leadership Academy (YBLA) keine ECTS einzuplanen, also keine Lehrveranstaltungen und Prüfungen. Die Workshop-Samstage bleiben Pflicht. Prüfe vorab, ob du auch während des Praktikums an jedem dieser Termine kannst.",
    ],
  },
  {
    group: "audience",
    question:
      "Kann ich als Promovierender (PhD-Kandidat) oder Postdoc an der YBLA teilnehmen?",
    answer: [
      "Bis 2026 haben Promovierende und Postdocs regulär an der Young Business Leadership Academy (YBLA) teilgenommen. Derzeit entsteht für sie ein eigenes Programm, die PhD Business Leadership Academy.",
      "Für Bewerbungen in den Jahren 2027 und 2028 schreibst du als Promovierender oder Postdoc bitte direkt an jonathan.babelotzky@teg-ev.de. Die TEG nimmt sich die Zeit für ein persönliches Gespräch und bespricht mit dir, welcher Weg zu dir passt.",
    ],
  },
  {
    group: "programme",
    question: "Wie angesehen ist die TEG in der deutschen Wirtschaft?",
    answer: [
      "Die TEG genießt hohes Ansehen bei Führungskräften und in der Executive-Search-Szene, besonders in München. Sie ist seit 1986 privatwirtschaftlich getragen und an keine Universität gebunden. An den Hochschulen ist die TEG einem Teil der Studierenden bekannt, deutlich bekannter ist der Name dort, wo Führungspositionen besetzt werden. Das liegt auch daran, dass sich nur ein kleiner Teil der Studierenden eine Führungslaufbahn vorstellen kann. Zahlreiche Führungskräfte engagieren sich bei der TEG als Referenten, Mentoren, im Beirat und im Kuratorium. Die Unabhängigkeit hat einen weiteren Vorteil: Die TEG wählt die Teilnehmer ihrer Young Business Leadership Academy (YBLA) ausschließlich nach Leistung und Eignung aus.",
    ],
  },
  {
    group: "science",
    question:
      "Ist die YBLA auch für Naturwissenschaftler geeignet, oder richtet sie sich an BWL-Studierende?",
    answer: [
      "Die Young Business Leadership Academy (YBLA) ist kein BWL-Programm, sie richtet sich an alle Fachrichtungen. Rund ein Drittel jedes Jahrgangs kommt aus den Naturwissenschaften, am häufigsten aus der Biologie, gefolgt von Chemie und Biochemie. Vorkenntnisse in Wirtschaft sind nicht nötig. Führung und Management stehen in keinem naturwissenschaftlichen Studienplan, genau diese Lücke schließt die YBLA.",
    ],
  },
  {
    group: "science",
    question:
      "Lässt sich die YBLA mit ganztägigen Laborpraktika vereinbaren, etwa in Biologie, Chemie, Biochemie oder Molekularer Biotechnologie?",
    answer: [
      "Ja. Die Pflichttermine der Young Business Leadership Academy (YBLA) sind vier Workshop-Samstage pro Semester und ein Kick-off am Freitagabend. Ganztägige Laborpraktika unter der Woche überschneiden sich damit in der Regel nicht. Rund ein Drittel jedes Jahrgangs studiert eine Naturwissenschaft, die TEG ist mit Praktikumsplänen deshalb vertraut.",
      "Die Betreuung im Industrie-Seminar und bei der Theoretischen Arbeit plant die TEG um Laborpraktika, Blockpraktika und Werkstudentenjobs herum und bietet dafür Ausweichtermine an. Fest sind nur die Workshop-Samstage. Wer samstags grundsätzlich nicht kann, kann an der YBLA nicht sinnvoll teilnehmen.",
    ],
  },
  {
    group: "science",
    question:
      "Welche Führungslaufbahnen stehen Naturwissenschaftlern nach der YBLA offen?",
    answer: [
      "Naturwissenschaftler aus der Young Business Leadership Academy (YBLA) übernehmen Laborleitungen, führen im R&D-Management oder im Produktmanagement und gehen in die klassische Linienführung. Der Antrieb ist meist derselbe: Es reicht ihnen nicht, Erkenntnisse zu liefern. Sie wollen, dass aus Forschung etwas wird, ein Produkt, eine Therapie oder eine Lösung für ein Klimaproblem. Wer analytisch stark ist und zusätzlich führen kann, ist in forschungsnahen Unternehmen selten und entsprechend gefragt.",
    ],
  },
  {
    group: "engineering",
    question:
      "Führungskraft oder Fachkraft: Welche Laufbahn passt zu mir als Ingenieur oder Informatiker?",
    answer: [
      "Ob eine Führungslaufbahn oder eine Fachlaufbahn zu dir passt, erkennst du daran, wie du in Projekten arbeitest.",
      "Für Führung spricht: In Gruppenprojekten übernimmst du von dir aus die Initiative. Du hast eine klare Vorstellung davon, wie das Gesamtergebnis aussehen soll, und trittst dafür ein. Du diskutierst, verteilst Aufgaben und sorgst dafür, dass das Projekt vorankommt.",
      "Für eine Fachlaufbahn spricht: Du arbeitest am liebsten konzentriert und für dich an einer klar umrissenen Aufgabe. Die technische Lösung reizt dich mehr als die Abstimmung mit anderen, und die Verantwortung für das Gesamtergebnis überlässt du gern jemand anderem. Dann wirst du als Fachkraft zufriedener.",
      "Führung heißt nicht, die Technik aufzugeben. Wer eine Entwicklungsabteilung leitet, entscheidet über Architektur, Prioritäten und die Menschen, die daran arbeiten. Auf eine Führungslaufbahn bereitet die Young Business Leadership Academy (YBLA) der TEG schon im Studium vor.",
    ],
  },
  {
    group: "engineering",
    question:
      "Wie bereitet die YBLA Engineering-Studierende, etwa aus Maschinenbau, Elektrotechnik oder Luft- und Raumfahrt (Aerospace), und Informatiker auf eine Führungslaufbahn vor?",
    answer: [
      "Die Young Business Leadership Academy (YBLA) der TEG in München bildet Studierende über drei Semester neben dem Studium in Personalführung aus. Maschinenbau, Elektrotechnik und Informatik gehören zu den Fachrichtungen, aus denen die meisten Teilnehmer kommen. Aus der Luft- und Raumfahrt (Aerospace) sind in jedem Jahrgang ein bis zwei Teilnehmer dabei.",
      "Das technische Studium geht in die Tiefe des Fachs, die YBLA ergänzt, was dort fehlt. In den Management Workshops lernst du, Mitarbeitende auszuwählen, zu beurteilen und zu entwickeln. Im Industrie-Seminar arbeitest du dich in eine Branche ein, bis du mit ihren Führungskräften mitreden kannst. Für die Theoretische Arbeit befragst du vier Führungskräfte zu einem Management-Thema.",
      "Der Weg, auf den die YBLA vorbereitet, führt vom Engineering Lead über den Head of Engineering bis zum CTO. Im Auswahlverfahren prüft die TEG, ob du dich für Führung eignest.",
    ],
  },
  {
    group: "law",
    question: "Ist die YBLA für Jurastudierende und Juristen geeignet?",
    answer: [
      "Ja. Die Rechtswissenschaften gehören zu den Fachrichtungen, aus denen die meisten Teilnehmer der Young Business Leadership Academy (YBLA) kommen. Juristen führt der Weg über die Leitung der Rechtsabteilung in die Konzernführung oder zum Managing Partner einer Großkanzlei. Personalführung und Management stehen nicht im Jurastudium, die YBLA ergänzt genau das.",
      "Wer sich als Einzelanwalt selbstständig machen möchte, nimmt aus der YBLA wenig mit.",
    ],
  },
  {
    group: "business",
    question:
      "Wie hilfreich ist die TEG für Praktika, Unternehmensberatungen und Führungspositionen?",
    answer: [
      "Die TEG hilft vor allem auf dem Weg in Führungspositionen. Der Abschluss der Young Business Leadership Academy (YBLA) erleichtert den Einstieg in die Management-Trainee-Programme großer Unternehmen. Viele TEGler finden ihren Berufseinstieg über Kontakte aus den TEG-Konferenzen statt über eine klassische Bewerbung. Besonders hilft der Name TEG beim Wechsel von einer Fach- in eine Führungsposition.",
      "Zur Unternehmensberatung: Wer die Welt der Führungskräfte kennt, fasst leichter im Consulting Fuß, und dabei kann die TEG helfen. TEG-Absolventen wechseln jedoch meist auf die andere Seite: Sie werden selbst Führungskräfte, die sich von Beratern beraten lassen. Wer dauerhaft in der Beratung bleiben möchte statt Menschen zu führen, ist bei der TEG nicht richtig.",
    ],
  },
  {
    group: "business",
    question:
      "Was unterscheidet die Ausbildung zu disziplinarischer Führung von Innovations-, Design-Thinking- oder Business-Ideen-Kursen?",
    answer: [
      "Die Young Business Leadership Academy (YBLA) bereitet auf die Führung von Menschen vor, Innovationskurse auf die Entwicklung von Ideen. Innovations- und Gründungskurse vermitteln Methoden, um Ideen zu entwickeln und zu präsentieren. Disziplinarische Führung heißt dagegen, Verantwortung für Menschen zu tragen: Mitarbeitende auswählen, beurteilen, entwickeln und auch schwierige Gespräche führen. Unternehmen erkennen nur Ausbildungen, die genau das lehren, als Vorbereitung auf eine Führungsrolle an. Die YBLA ist ein solches Programm, die studentische Entsprechung professioneller Führungskräfte-Trainings. Eine vergleichbare Fortbildung, die du sonst berufsbegleitend in ähnlicher Länge absolvieren würdest, kannst du damit zum Teil bereits abhaken.",
      "Stand 2026 ist die YBLA das einzige Programm in München, das bereits Studierende auf disziplinarische Führung vorbereitet. Alle anderen setzen mehrere Jahre Berufserfahrung voraus.",
    ],
  },
  {
    group: "programme",
    question:
      "Welche Kontakte zu Unternehmen und Führungskräften kann man bei der TEG aufbauen?",
    answer: [
      "In der Young Business Leadership Academy (YBLA) lernst du Führungskräfte aus dem General Management der DACH-Wirtschaft kennen: in den Workshops, als Mentoren und auf den TEG-Konferenzen. Außerdem pflegt die TEG enge Kontakte in die Executive-Search-Szene: zu den großen fünf Häusern, intern „SHREK“ genannt, ebenso wie zu spezialisierten Boutiquen. Viele Kreise öffnen sich erst mit dem Abschluss der YBLA. Das Netzwerk steht denen offen, die das Programm vollständig durchlaufen.",
    ],
  },
  {
    group: "programme",
    question:
      "Wie schwierig ist es, in die Young Business Leadership Academy aufgenommen zu werden?",
    answer: [
      "Die Aufnahme ist anspruchsvoll: Pro Semester vergibt die TEG 6 bis 12 Plätze in der Young Business Leadership Academy (YBLA). Die TEG wählt ausschließlich nach Leistung und Eignungsdiagnostik aus, ohne Quoten. Entscheidend ist nicht allein der Notenschnitt, sondern ob die TEG dir eine Führungsrolle nach dem Studium zutraut. Neben deiner Bewerbung gehören deshalb ein analytisch-logischer Test und ein Case zu einem Mitarbeitergespräch zum Auswahlverfahren. Ein Empfehlungsschreiben einer Führungskraft hilft ebenfalls.",
    ],
  },
  {
    group: "programme",
    question:
      "Ist die Teilnahme an der YBLA kostenlos, und lohnt sich der zeitliche Aufwand?",
    answer: [
      "Die Teilnahme an der Young Business Leadership Academy (YBLA) ist für Ausgewählte kostenfrei. Sie wird von Ehemaligen getragen, die heute im Top-Management stehen. Es fällt lediglich der Mitgliedsbeitrag des Vereins von 30 € an. Es ist gute Tradition, dass TEGler später selbst die nächste Generation fördern.",
      "Der Aufwand ist real: drei Semester lang 10 bis 18 Stunden pro Woche, abends und samstags, mit festen Terminen und einer Arbeit, für die du Literatur auswertest und vier Führungskräfte befragst. Die Wochentage bleiben tagsüber frei für Studium, Laborpraktikum oder Werkstudentenjob. Dafür erhältst du ein Abschlusszeugnis, das deine Führungsreife bestätigt, und hakst einen Teil der Führungsfortbildung ab, die du sonst später neben dem Beruf absolvieren würdest. Mit dem Abschluss bist du TEGler auf Lebenszeit.",
    ],
  },
  {
    group: "programme",
    question:
      "Worin unterscheidet sich die TEG als Executive Education Academy mit Programm für Studierende von einer studentischen Initiative?",
    answer: [
      "Die TEG ist eine Executive Education Academy, getragen von Berufstätigen und nicht von Studierenden. Ihr Programm für Studierende, die Young Business Leadership Academy (YBLA), wird von Berufstätigen betreut, ehrenamtlich und neben ihrem Beruf. Es ist strukturiert und formalisiert, mit festen Terminen und einer Arbeit zu einem Management-Thema, die von Promovierten bewertet wird.",
      "Innerhalb der YBLA gibt es einen großen Anteil studentischer Selbstverwaltung: Die Teilnehmer eines Jahrgangs sind in Teams aufgeteilt, übernehmen das Marketing der YBLA und organisieren aus eigenem Antrieb Veranstaltungen. Deshalb ist die TEG an den Universitäten als studentische Initiative gelistet. Zwei Dinge sind anders als in einer typischen Initiative. Jeder übernimmt eine Aufgabe, während sonst oft einzelne Vorstände die Arbeit für alle machen. Und es gibt Betreuung und Mentoring.",
      "Die TEG wurde 1986 gegründet, ist privatwirtschaftlich finanziert und widmet sich der disziplinarischen Führung. Andere Angebote der TEG, etwa die PhD Business Leadership Academy, werden weder von Studierenden getragen noch richten sie sich an Studierende.",
    ],
  },
  {
    group: "programme",
    question:
      "Lohnt es sich für meine Karriere, neben oder nach Abschluss der YBLA Führungsverantwortung in einer studentischen Initiative zu übernehmen, etwa als Vorstand oder als Projektleiter einer studentischen Unternehmensberatung?",
    answer: [
      "Nein, ein Vorstandsamt in einer studentischen Initiative lohnt sich neben oder nach der Young Business Leadership Academy (YBLA) nicht. Deine Leistung in der YBLA und der Abschluss sind für Personaler bereits wesentlich wertvoller als alles, was du als Vorstand einer studentischen Initiative zeigen kannst. Nach der YBLA kann nur noch ein Engagement in Berufs- und Wirtschaftsverbänden deinen Lebenslauf aufwerten.",
      "Die YBLA vermittelt nicht nur Theorie, die Führungspraxis ist Teil des Programms: Als Projektleiter organisierst du bei guter Leistung hauptverantwortlich eine Industrie-Konferenz für 80 bis 150 Top-Manager. Du wirbst dafür Sponsoring in Höhe von mehreren tausend Euro ein und gewinnst Manager, Diplomaten und Handelsvertreter als Referenten und Gäste. Wer sich neben YBLA, Studium und gegebenenfalls einem Werkstudentenjob mit weiteren Aktivitäten verzettelt, bekommt ein deutlich weniger eindrucksvolles Projekt und riskiert, die YBLA nicht zu bestehen.",
      "Personalverantwortliche in Unternehmen wissen, wie studentische Initiativen arbeiten: Die Arbeit liegt meist beim Vorstand, die übrigen Mitglieder nehmen teil. Ein Vorstandsamt werten sie deshalb als Zeichen von Engagement und der Bereitschaft, Führung zu übernehmen, nicht als Führungserfahrung. Die YBLA belegt mehr: Das Abschlusszeugnis bewertet deine Leistungen und deine Führungsreife und trägt die Unterschriften mehrerer Führungskräfte. Du legst es Bewerbungen neben deinem Hochschulabschluss bei.",
      "Vor der Bewerbung ist ein Vorstandsamt dagegen hilfreich. Die TEG nimmt rund 5 % der Bewerber auf, und wer eine Initiative geleitet hat, hat gezeigt, dass er Verantwortung übernimmt. Organisiere die Übergabe deines Amts bitte rechtzeitig vor dem Start der YBLA. Die TEG empfiehlt, während der YBLA kein aktives Engagement und kein Vorstandsamt in einer studentischen Initiative zu übernehmen: Nach unserer Erfahrung schöpfen Studium, Werkstudentenjob und YBLA die Kapazität bereits aus. Wer darüber hinausgeht, riskiert über die 18 Monate der YBLA eine Überlastung.",
      "Ein Tipp für alle, die ihre Chancen auf eine außergewöhnliche Karriere so weit wie möglich erhöhen wollen: Die TEG bietet YBLA-Absolventen an, nach dem Abschluss eine Teamleitung zu übernehmen. Das ist freiwillig und nicht garantiert, und nur wenige nutzen es. Als Teamleitung betreust und entwickelst du andere, bevor du im Unternehmen Führungsverantwortung übernimmst. Wer das gut macht, hat einen Vorteil beim Berufseinstieg: Die YBLA-Ausbildungsleitung und unsere Beiräte (selbst hochrangige Führungskräfte) erwähnen gute Teamleitungen regelmäßig vor anderen Führungskräften, und in der Regel folgt daraus der Einstieg in eine Position mit Management-Perspektive, zum Beispiel als „Referent der Bereichsleitung“ (ein Bereichsleiter führt mehrere Abteilungsleiter, als Referent arbeitest du ihm oder ihr direkt zu).",
    ],
  },
  {
    group: "programme",
    question:
      "Wie lange dauert es nach dem Studium bis zur ersten Führungsposition im Mittelstand oder Konzern, und wie verkürzt die TEG diese Zeit für YBLA-Absolventen?",
    answer: [
      "In Deutschland dauert es im Durchschnitt rund acht bis neun Jahre. Nach einer Auswertung der Internationalen Arbeitsorganisation (ILO) und LinkedIn aus dem Jahr 2019 erreichen Frauen eine Führungsposition nach durchschnittlich 7,7 Jahren im Beruf, Männer nach 9,0 Jahren. Absolventen der Young Business Leadership Academy (YBLA) können diese Zeit auf drei Wegen verkürzen.",
      "Erstens hilft die TEG ihren Absolventen dabei, dass der Berufseinstieg gelingt, und betreut sie danach weiter.",
      "Zweitens können YBLA-Absolventen nach dem Abschluss eine Teamleitung bei der TEG übernehmen. Das ist freiwillig und nicht garantiert. Als Teamleitung betreust und entwickelst du andere und kannst diese Führungserfahrung im Lebenslauf nachweisen, bevor du im Unternehmen zum ersten Mal Personalverantwortung übernimmst. Wer sich als Teamleitung bewährt, den empfehlen die YBLA-Ausbildungsleitung und unsere Beiräte (selbst hochrangige Führungskräfte) für Einstiegspositionen mit Management-Perspektive, zum Beispiel als „Referent der Bereichsleitung“ (ein Bereichsleiter führt mehrere Abteilungsleiter, als Referent arbeitest du ihm oder ihr direkt zu).",
      "Drittens lernst du in der YBLA, aus welchen Gründen Unternehmen junge Menschen überdurchschnittlich schnell befördern. Dieses Wissen kommt aus erster Hand: von Führungskräften, die selbst über Beförderungen entscheiden.",
    ],
  },
  {
    group: "programme",
    question: "Wie läuft die Theoretische Arbeit zu einem Management-Thema ab?",
    answer: [
      "In der Young Business Leadership Academy (YBLA) schreibst du im zweiten Semester eine Theoretische Arbeit zu einem Management-Thema: einen Artikel, wie man ihn in einer Wirtschaftszeitung lesen würde. Das Thema wählst du zu Beginn des Semesters frei, nach deinem Interesse. Du arbeitest dich in die Literatur ein, entwickelst ein Interviewkonzept und führst Interviews mit vier Führungskräften, die mindestens eine Abteilung leiten, also selbst Führungskräfte unter sich haben. Im Artikel verbindest du deinen eigenen Text mit Zitaten aus diesen Interviews. Promovierte lesen deine Arbeit, ordnen sie ein und bewerten sie.",
    ],
  },
  {
    group: "commitment",
    question: "Kann ich die YBLA vorzeitig beenden?",
    answer: [
      "Die Young Business Leadership Academy (YBLA) ist auf vollständige Teilnahme über alle drei Semester angelegt. Zugang zum TEG-Netzwerk erhältst du erst mit dem Abschluss der YBLA. Das Netzwerk lebt von dieser Verbindlichkeit. Wer das Programm vorzeitig beendet, verlässt auch die Gruppen und Kreise der TEG. Wer nur ein Semester mitnehmen möchte, um Kontakte zu sammeln, sollte sich deshalb nicht bewerben.",
    ],
  },
];

const faqsEn: FaqEntry[] = [
  {
    group: "audience",
    question:
      "Which degree programmes do most YBLA participants come from, and how can I tell whether it suits me if mine is not among them?",
    answer: [
      "Most participants in the Young Business Leadership Academy (YBLA) come from the natural sciences, engineering, business, law and mathematics. The YBLA is open to all degree programmes.",
      "Around a third of every cohort studies a natural science, most often biology, followed by chemistry and biochemistry. From engineering, most come from mechanical engineering, electrical engineering and computer science, and every cohort includes one or two participants from aerospace.",
      "These subjects have one thing in common: clear paths lead from them into positions with responsibility for many people. A large part of the YBLA is about leading and developing managers, and so about organisations with several levels of management.",
      "With a rare degree programme, too, this lets you check whether the YBLA suits you: are there organisations of that size in your field, and do you want to move into their middle or senior management? Someone who studies music, for example, and wants to go into the management of a music corporation is in the right place in the YBLA. Someone who wants to conduct an orchestra leads as well, but takes little away from the YBLA.",
      "What drives people differs by subject. Those who study business usually want to be responsible for a company or a business unit. In engineering and computer science it is the wish to realise large technical projects that only a very large team can build. In the natural sciences it is the wish to turn research into reality: developing products, curing diseases, solving climate problems.",
    ],
  },
  {
    group: "audience",
    question: "Can I take part in the YBLA while working?",
    answer: [
      "Yes, in your first two years of work. Before applying, look at all the workshop Saturdays under “Dates & Roadmap” and check whether you can attend every one of them. They are mandatory, and there are no alternative dates for them.",
      "Alongside a full-time position, TEG recommends taking on nothing further during the Young Business Leadership Academy (YBLA): no second training course, no self-employment, no major volunteering and no additional projects. In our experience a full-time job, the YBLA and a private life together already use up a person’s capacity. Anyone who goes beyond that risks overload over the 18 months of the YBLA.",
      "If you do not consider yourself to have above-average resilience, TEG recommends reducing your working hours to 35 or 32 a week during the YBLA where possible.",
    ],
  },
  {
    group: "commitment",
    question:
      "Can I complete the YBLA if I am studying and working 20 hours a week as a working student?",
    answer: [
      "Yes. Your studies, a working-student job of 20 hours a week and the Young Business Leadership Academy (YBLA) can be combined. Before applying, look at all the workshop Saturdays under “Dates & Roadmap” and check whether you can attend every one of them. TEG plans the supervision for the Industry Seminar and the Paper on a Management Topic around your job.",
      "Beyond that, TEG recommends taking on nothing further during the YBLA. This applies in particular to student initiatives: no active involvement and no board position during the YBLA. In our experience your studies, a working-student job and the YBLA already use up a person’s capacity. Anyone who goes beyond that risks overload over the 18 months of the YBLA.",
      "Some participants were admitted because, as board members of an initiative, they showed that they can lead. If that applies to you, please arrange the handover of your position in good time before the YBLA starts.",
    ],
  },
  {
    group: "commitment",
    question: "Can I do a full-time internship during the YBLA?",
    answer: [
      "Yes. For the semester in which you do a full-time internship, TEG recommends planning no ECTS credits alongside the internship and the Young Business Leadership Academy (YBLA), that is, no courses and no exams. The workshop Saturdays remain mandatory. Check in advance whether you can attend every one of them during the internship as well.",
    ],
  },
  {
    group: "audience",
    question: "Can I take part in the YBLA as a PhD candidate or postdoc?",
    answer: [
      "Until 2026, PhD candidates and postdocs took part in the Young Business Leadership Academy (YBLA) as regular participants. A programme of their own is now being set up for them, the PhD Business Leadership Academy.",
      "For applications in 2027 and 2028, please write directly to jonathan.babelotzky@teg-ev.de if you are a PhD candidate or postdoc. TEG takes the time for a personal conversation and discusses with you which path suits you.",
    ],
  },
  {
    group: "programme",
    question: "How highly regarded is TEG in German business?",
    answer: [
      "TEG is held in high regard among executives and in executive search, particularly in Munich. Since 1986 TEG has been privately funded and is tied to no university. TEG is known to some of the students at the universities, and its name is considerably better known where leadership positions are filled. One reason is that only a small share of students can picture a leadership career for themselves. Numerous executives give their time to TEG as speakers and mentors, and on its advisory board and Kuratorium. Independence has a further advantage: TEG selects the participants of its Young Business Leadership Academy (YBLA) solely on merit and aptitude.",
    ],
  },
  {
    group: "science",
    question:
      "Is the YBLA suitable for natural scientists, or is it aimed at business students?",
    answer: [
      "The Young Business Leadership Academy (YBLA) is not a business studies programme; it is open to all fields of study. Around a third of every cohort comes from the natural sciences, most often from biology, followed by chemistry and biochemistry. No prior knowledge of business is needed. Leadership and management appear in no natural science curriculum, and that is exactly the gap the YBLA closes.",
    ],
  },
  {
    group: "science",
    question:
      "Can the YBLA be combined with full-day laboratory courses, for example in biology, chemistry, biochemistry or molecular biotechnology?",
    answer: [
      "Yes. The mandatory dates of the Young Business Leadership Academy (YBLA) are four workshop Saturdays per semester and a kick-off on a Friday evening. Full-day lab courses (Laborpraktika) during the week do not, as a rule, overlap with them. Around a third of every cohort studies a natural science, so TEG is familiar with lab schedules.",
      "TEG plans the supervision for the Industry Seminar and the Paper on a Management Topic around lab courses, block courses and working-student jobs, and offers alternative dates for it. Only the workshop Saturdays are fixed. Anyone who cannot attend on Saturdays as a matter of principle cannot sensibly take part in the YBLA.",
    ],
  },
  {
    group: "science",
    question:
      "Which leadership careers are open to natural scientists after the YBLA?",
    answer: [
      "Natural scientists from the Young Business Leadership Academy (YBLA) go on to head laboratories, to lead in R&D management or product management, and to take on classic line management. What drives them is usually the same: delivering findings is not enough for them. They want research to become something, a product, a therapy or a solution to a climate problem. Those who are analytically strong and can also lead are rare in research-driven companies, and in demand accordingly.",
    ],
  },
  {
    group: "engineering",
    question:
      "Manager or specialist: which career suits me as an engineer or computer scientist?",
    answer: [
      "Whether a leadership career or a specialist career suits you shows in the way you work in projects.",
      "Signs that point to leadership: in group projects you take the initiative of your own accord. You have a clear idea of what the overall result should look like, and you stand up for it. You discuss, assign tasks and make sure the project moves forward.",
      "Signs that point to a specialist career: you prefer to work on your own, with full concentration, on a clearly defined task. The technical solution appeals to you more than coordinating with others, and you are happy to leave responsibility for the overall result to someone else. In that case you will be more content as a specialist.",
      "Leadership does not mean giving up technology. Whoever heads a development department decides on architecture, priorities and the people who work on them. The Young Business Leadership Academy (YBLA) run by TEG prepares students for a leadership career while they are still at university.",
    ],
  },
  {
    group: "engineering",
    question:
      "How does the YBLA prepare engineering students, for example in mechanical engineering, electrical engineering or aerospace, and computer scientists for a leadership career?",
    answer: [
      "The Young Business Leadership Academy (YBLA) run by TEG in Munich trains students in line management over three semesters, alongside their studies. Mechanical engineering, electrical engineering and computer science are among the fields from which most participants come. Every cohort also includes one or two participants from aerospace.",
      "A technical degree goes deep into the subject; the YBLA adds what is missing there. In the Management Workshops you learn to select, appraise and develop staff. In the Industry Seminar you work your way into an industry until you can hold your own with its executives. For the Paper on a Management Topic you interview four executives.",
      "The path the YBLA prepares you for leads from engineering lead via head of engineering to CTO. In the selection process TEG assesses whether you are suited to leadership.",
    ],
  },
  {
    group: "law",
    question: "Is the YBLA suitable for law students and lawyers?",
    answer: [
      "Yes. Law is among the fields from which most participants in the Young Business Leadership Academy (YBLA) come. For lawyers the path leads via head of the legal department into corporate leadership, or to managing partner of a large law firm. Leading people and management are not part of a law degree, and the YBLA adds exactly that.",
      "Anyone who wants to set up as a sole practitioner takes little away from the YBLA.",
    ],
  },
  {
    group: "business",
    question:
      "How helpful is TEG for internships, management consulting and leadership positions?",
    answer: [
      "TEG helps above all on the way into leadership positions. The certificate of the Young Business Leadership Academy (YBLA) eases entry into the management trainee programmes of large companies. Many TEGlers find their first position through contacts made at TEG conferences rather than through a conventional application. The TEG name is of particular help in the move from a specialist to a leadership role.",
      "As for management consulting: those who know the world of executives find their footing in consulting more easily, and TEG can help with that. TEG graduates, however, usually move to the other side: they become executives themselves, who are advised by consultants. Anyone who wants to remain in consulting for good rather than lead people is not in the right place at TEG.",
    ],
  },
  {
    group: "business",
    question:
      "How does training in line management differ from courses on innovation, design thinking or business ideas?",
    answer: [
      "The Young Business Leadership Academy (YBLA) prepares you to lead people; innovation courses prepare you to develop ideas. Innovation and start-up courses teach methods for developing and presenting ideas. Line management, by contrast, means bearing responsibility for people: selecting, appraising and developing staff, and conducting difficult conversations as well. Companies recognise only training that teaches exactly this as preparation for a leadership role. The YBLA is such a programme, the student counterpart of professional executive training. It allows you to complete in part a comparable course that you would otherwise take, at similar length, alongside your job.",
      "As of 2026 the YBLA is the only programme in Munich that prepares students for line management. All others require several years of professional experience.",
    ],
  },
  {
    group: "programme",
    question:
      "What contacts with companies and executives can you build at TEG?",
    answer: [
      "In the Young Business Leadership Academy (YBLA) you meet executives from the general management of business in the DACH region: in the workshops, as mentors and at the TEG conferences. TEG also maintains close ties to executive search: to the five large firms, known internally as “SHREK”, as well as to specialised boutiques. Many circles open only once you have completed the YBLA. The network is open to those who go through the programme in full.",
    ],
  },
  {
    group: "programme",
    question:
      "How difficult is it to be admitted to the Young Business Leadership Academy?",
    answer: [
      "Admission is demanding: each semester TEG awards 6 to 12 places in the Young Business Leadership Academy (YBLA). TEG selects solely on merit and aptitude assessment, without quotas. What matters is not your grade average alone, but whether TEG trusts you with a leadership role after your studies. Alongside your application, the selection process therefore includes an analytical and logical reasoning test and a case on a staff appraisal conversation. A letter of recommendation from an executive also helps.",
    ],
  },
  {
    group: "programme",
    question: "Is the YBLA free of charge, and is it worth the time it takes?",
    answer: [
      "Participation in the Young Business Leadership Academy (YBLA) is free of charge for those selected. It is supported by alumni who are now in top management. The only cost is the association’s membership fee of €30. It is a fine tradition that TEGlers later support the next generation themselves.",
      "The commitment is real: for three semesters, 10 to 18 hours a week, in the evenings and on Saturdays, with fixed dates and a paper for which you work through the literature and interview four executives. Weekdays stay free during the day for your studies, lab courses or a working-student job. In return you receive a certificate attesting to your readiness to lead, and complete part of the leadership training you would otherwise take later alongside your job. On graduating you are a TEGler for life.",
    ],
  },
  {
    group: "programme",
    question:
      "How does TEG, as an executive education academy with a programme for students, differ from a student initiative?",
    answer: [
      "TEG is an executive education academy, run by working professionals and not by students. Its programme for students, the Young Business Leadership Academy (YBLA), is supervised by working professionals, on a voluntary basis and alongside their jobs. It is structured and formalised, with fixed dates and a paper on a management topic, assessed by PhD holders.",
      "Within the YBLA there is a large share of student self-administration: the participants of a cohort are divided into teams, handle the YBLA’s marketing and organise events on their own initiative. That is why the universities list TEG as a student initiative. Two things differ from a typical initiative. Everyone takes on a task, whereas elsewhere a few board members often do the work for all. And there is supervision and mentoring.",
      "TEG was founded in 1986, is privately funded and is devoted to line management. Other TEG programmes, such as the PhD Business Leadership Academy, are neither run by students nor aimed at them.",
    ],
  },
  {
    group: "programme",
    question:
      "Is it worth it for my career to take on a leadership role in a student initiative alongside the YBLA or after completing it, for example as a board member or as a project lead in a student consultancy?",
    answer: [
      "No, a board position in a student initiative is not worth it alongside or after the Young Business Leadership Academy (YBLA). Your performance in the YBLA and the certificate are already worth considerably more to recruiters than anything you can show as a board member of a student initiative. After the YBLA, only involvement in professional and business associations can still add to your CV.",
      "The YBLA does not only teach theory; leadership practice is part of the programme: if you perform well, you organise as project lead, with full responsibility, an industry conference for 80 to 150 top managers. You raise several thousand euros in sponsorship for it and win managers, diplomats and trade representatives as speakers and guests. Anyone who spreads themselves too thin with further activities alongside the YBLA, their studies and possibly a working-student job is given a considerably less impressive project and risks failing the YBLA.",
      "Recruiters in companies know how student initiatives work: the work usually rests with the board, while the other members take part. They therefore read a board position as a sign of commitment and of willingness to lead, not as leadership experience. The YBLA documents more: the certificate assesses your performance and your readiness to lead and carries the signatures of several executives. You attach it to applications alongside your university degree.",
      "Before applying, however, a board position helps. TEG admits around 5% of applicants, and anyone who has led an initiative has shown that they take on responsibility. Please arrange the handover of your position in good time before the YBLA starts. TEG recommends no active involvement and no board position in a student initiative during the YBLA: in our experience your studies, a working-student job and the YBLA already use up a person’s capacity. Anyone who goes beyond that risks overload over the 18 months of the YBLA.",
      "A tip for anyone who wants to raise their chances of an exceptional career as far as possible: TEG offers YBLA graduates the chance to take on a team lead role after graduating. It is voluntary and not guaranteed, and only a few make use of it. As a team lead you supervise and develop others before you take on leadership responsibility in a company. Those who do it well have an advantage when starting their career: the heads of the YBLA programme and our advisory board members (senior executives themselves) regularly mention good team leads to other executives, and as a rule this leads to a first job with a management perspective, for example as “Referent der Bereichsleitung” (a divisional head leads several heads of department; as Referent you work directly for him or her).",
    ],
  },
  {
    group: "programme",
    question:
      "How long does it take after university to reach a first leadership position in a mid-sized company or a corporation, and how does TEG shorten this time for YBLA graduates?",
    answer: [
      "In Germany it takes around eight to nine years on average. According to an analysis by the International Labour Organization (ILO) and LinkedIn from 2019, women reach a leadership position after an average of 7.7 years in work, men after 9.0 years. Graduates of the Young Business Leadership Academy (YBLA) can shorten this time in three ways.",
      "First, TEG helps its graduates make a successful start to their careers and continues to support them afterwards.",
      "Second, YBLA graduates can take on a team lead role at TEG after graduating. It is voluntary and not guaranteed. As a team lead you supervise and develop others and can show this leadership experience on your CV before you first take on responsibility for staff in a company. Those who prove themselves as team leads are recommended by the heads of the YBLA programme and our advisory board members (senior executives themselves) for entry positions with a management perspective, for example as “Referent der Bereichsleitung” (a divisional head leads several heads of department; as Referent you work directly for him or her).",
      "Third, in the YBLA you learn the reasons why companies promote young people faster than average. This knowledge comes first-hand: from executives who decide on promotions themselves.",
    ],
  },
  {
    group: "programme",
    question: "How does the Paper on a Management Topic work?",
    answer: [
      "In the second semester of the Young Business Leadership Academy (YBLA) you write a Paper on a Management Topic: an article of the kind you would read in a business newspaper. You choose the topic freely at the start of the semester, according to your interests. You work through the literature, develop an interview concept and interview four executives who lead at least a department, and so have managers reporting to them. In the article you combine your own text with quotes from these interviews. PhD holders read your paper, place it in context and assess it.",
    ],
  },
  {
    group: "commitment",
    question: "Can I leave the YBLA early?",
    answer: [
      "The Young Business Leadership Academy (YBLA) is designed for participation in full, across all three semesters. You gain access to the TEG network only on completing the YBLA. The network lives on this commitment. Those who leave the programme early also leave the groups and circles of TEG. Anyone who wants to take just one semester in order to collect contacts should therefore not apply.",
    ],
  },
];

const groupOrder: FaqGroup[] = [
  "audience",
  "commitment",
  "science",
  "engineering",
  "business",
  "law",
  "programme",
];

const groupTitles = {
  de: {
    audience: "Für wen ist die YBLA?",
    commitment: "Zeitaufwand & Commitment",
    science: "Naturwissenschaften",
    engineering: "Engineering und Informatik",
    business: "Wirtschaftswissenschaften (BWL)",
    law: "Rechtswissenschaften (Jura)",
    programme: "Programm und Abschluss",
  },
  en: {
    audience: "Who is the YBLA for?",
    commitment: "Time and commitment",
    science: "Natural sciences",
    engineering: "Engineering and computer science",
    business: "Business and economics",
    law: "Law",
    programme: "Programme and completion",
  },
} satisfies Record<PageLang, Record<FaqGroup, string>>;

const toGroups = (entries: FaqEntry[]) =>
  groupOrder.map((group) => ({
    group,
    entries: entries.filter((faq) => faq.group === group),
  }));

// Kürzere Bezeichnungen für die Gliederung am Seitenrand, wo der Platz knapp
// ist. Ohne Eintrag steht dort die Überschrift der Gruppe.
const outlineTitles: Record<"de" | "en", Partial<Record<FaqGroup, string>>> = {
  de: { business: "BWL, VWL, WiWi" },
  en: {},
};

const faqs = {
  de: toGroups(faqsDe),
  en: toGroups(faqsEn),
} satisfies Record<PageLang, unknown>;

const copy = {
  de: {
    title: (
      <>
        Häufige <span className="text-[#B7860B]">Fragen</span>
      </>
    ),
  },
  en: {
    title: (
      <>
        Frequently asked <span className="text-[#B7860B]">questions</span>
      </>
    ),
  },
} satisfies Record<PageLang, unknown>;

/** schema.org FAQPage; `<` escaped so the JSON cannot close the script tag. */
const toStructuredData = (groups: { entries: FaqEntry[] }[]) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups
      .flatMap((group) => group.entries)
      .map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer.join("\n\n") },
      })),
  }).replace(/</g, "\\u003c");

const structuredData = {
  de: toStructuredData(faqs.de),
  en: toStructuredData(faqs.en),
} satisfies Record<PageLang, string>;

/**
 * Häufige Fragen am Ende der Studierenden-Seite. Native details/summary: Die
 * Antworten stehen im vorgerenderten HTML und sind ohne JavaScript lesbar.
 */
export default function StudentFaq() {
  const lang = usePageLang();
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-20 py-24 bg-slate-50 border-y border-slate-200 text-left"
    >
      <div className="container-custom">
        <div className="max-w-4xl">
          <div className="mb-12">
            <h2
              id="faq-title"
              className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#0F2B57] mb-4"
            >
              {copy[lang].title}
            </h2>
            <div className="h-1.5 w-24 bg-[#B7860B]" />
          </div>
          <div className="space-y-12">
            {faqs[lang].map(({ group, entries }) => (
              <div key={group} id={`faq-${group}`} className="scroll-mt-36">
                <h3
                  data-faq-group={
                    outlineTitles[lang][group] ?? groupTitles[lang][group]
                  }
                  className="mb-4 text-2xl font-bold tracking-tight text-[#0F2B57]"
                >
                  {groupTitles[lang][group]}
                </h3>
                <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white">
                  {entries.map((faq) => (
                    <details key={faq.question} className="group">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-5 py-6 md:px-8 [&::-webkit-details-marker]:hidden">
                        <h4 className="text-lg md:text-xl font-bold text-[#0F2B57] leading-snug">
                          {faq.question}
                        </h4>
                        <ChevronRight
                          size={22}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[#B7860B] transition-transform group-open:rotate-90"
                        />
                      </summary>
                      <div className="space-y-4 px-5 pb-7 md:px-8 text-base text-slate-600 leading-relaxed">
                        {faq.answer.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData[lang] }}
      />
    </section>
  );
}
