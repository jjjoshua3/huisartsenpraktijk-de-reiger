export const practice = {
  name: "Huisartsenpraktijk De Reiger",
  short: "De Reiger",
  place: "Utrecht Oost, bij het Wilhelminapark",
  street: "Bloemstraat 65",
  postalCode: "3581 WD",
  city: "Utrecht",
  phoneDisplay: "030 251 61 41",
  phoneTel: "0302516141",
  email: "info@huisartsdereiger.nl",
  portal: "https://dereiger.uwzorgonline.nl",
  digitalHelp: "085 130 4575",
  digitalHelpTel: "0851304575",
  digitalHelpUrl: "https://helpdeskdigitalezorg.nl/zorginstelling/huisartsen-utrecht-stad/",
  hapName: "Huisartsenpost Stad Utrecht",
  hapPhoneDisplay: "088 130 9670",
  hapPhoneTel: "0881309670",
  hapAddress: "Burgemeester Fockema Andrealaan 60",
  hapUrl: "https://www.spoedpostutrechtstad.nl",
  maps: "https://maps.google.com/?q=Bloemstraat+65+3581+WD+Utrecht",
  postcodes: ["3581", "3582", "3583", "3584", "3508 (UC)"],
  formUrl: "https://huisartsdereiger.nl/wp-content/uploads/Inschrijfformulier-2.1.pdf",
  complaintForm: "https://huisartsdereiger.nl/wp-content/uploads/2020/05/110.pdf",
};

export const navItems = [
  { to: "/", label: "Home", exact: true },
  { to: "/praktijk", label: "Praktijk", exact: false },
  { to: "/team", label: "Ons team", exact: false },
  { to: "/kwaliteit", label: "Kwaliteit", exact: false },
  { to: "/nieuws", label: "Nieuws", exact: false },
  { to: "/contact", label: "Contact", exact: false },
] as const;

export const patientActions = [
  {
    id: "afspraak",
    title: "Afspraak maken",
    text: "Bekijk de lege plekken in de agenda van uw arts en boek een moment dat u uitkomt. Lukt dat niet, bel dan tijdens de telefonische spreekuren.",
    href: practice.portal,
  },
  {
    id: "recept",
    title: "Herhaalrecept",
    text: "Vraag medicijnen aan die u in overleg met uw huisarts chronisch gebruikt. Voor 10.30 uur besteld is de volgende dag na 11.00 uur bij de apotheek.",
    href: practice.portal,
  },
  {
    id: "econsult",
    title: "e-Consult",
    text: "Stel een medische vraag direct aan uw arts in een beveiligde omgeving. U krijgt bericht zodra het consult beantwoord is.",
    href: practice.portal,
  },
  {
    id: "uitslagen",
    title: "Uitslagen",
    text: "Bloeduitslagen van Saltro ziet u in het portaal. Uitslagen van Star-shl / SHL staan op mijn.star-shl.nl. Bellen kan tussen 8.00–10.30 en 13.00–16.00.",
    href: "https://saltro.nl/uitslagenportaal",
  },
] as const;

export type Person = {
  name: string;
  formal: string;
  role: string;
  group: "Huisartsen" | "Assistentes" | "Praktijkondersteuners";
  days: string;
  photo: string;
  bio: string[];
};

export const team: Person[] = [
  {
    name: "Marieke van Rijnsoever",
    formal: "Mw. M.H.B. van Rijnsoever",
    role: "Huisarts, praktijkhouder",
    group: "Huisartsen",
    days: "Maandag, woensdag en donderdag",
    photo: "/media/team/marieke.jpg",
    bio: [
      "Per 2009 is zij in de praktijk komen werken. In 2010 is zij praktijkhouder geworden.",
      "Zij heeft ervaring opgedaan in de orthopedie, chirurgie en op de eerste hulp. In het ziekenhuis vond zij het contact met de patiënt te vluchtig. Zij wilde dichter bij de patiënt staan en koos daarom voor het huisartsenvak.",
      "Zij is geboren in 1974 in Brabant, getrouwd en moeder van drie zoons.",
    ],
  },
  {
    name: "Hester ten Dam",
    formal: "Mw. V.H. ten Dam",
    role: "Huisarts, praktijkhouder",
    group: "Huisartsen",
    days: "Dinsdag, donderdag en vrijdag",
    photo: "/media/team/hester.jpg",
    bio: [
      "Hester ten Dam werkt sinds 2014 in de praktijk als vaste huisarts. Sinds 2022 is zij samen met Marieke van Rijnsoever praktijkhouder.",
      "Hester heeft langdurig voor de interne geneeskunde en ouderengeneeskunde gewerkt voordat zij huisarts werd.",
    ],
  },
  {
    name: "Arja Kleijkamp",
    formal: "Mw. A.W. Kleijkamp",
    role: "Huisarts",
    group: "Huisartsen",
    days: "Eens per maand dinsdagmiddag, en kraamvisites",
    photo: "/media/team/arja.jpg",
    bio: [
      "Zij heeft in 1984 de praktijk samen met partner D. Das (Dick) overgenomen van huisarts M. Dorrestein. Per 1 juli 2010 heeft zij de praktijk overgedragen aan Marieke van Rijnsoever.",
      "Voor de verhuizing naar het gezondheidscentrum was de praktijk gevestigd op Burgemeester Reigerstraat 82, waar vanaf de bouw rond 1920 een huisarts heeft gewoond en gepraktiseerd.",
      "Zij is nu met pensioen. Eens per maand op de dinsdagmiddag doet zij rijbewijskeuringen. En als er een wolk van een baby geboren is, doet zij de kraamvisites.",
    ],
  },
  {
    name: "Sanne van den Berg",
    formal: "Mw. S. van den Berg",
    role: "Waarnemend huisarts",
    group: "Huisartsen",
    days: "Waarneming",
    photo: "/media/team/sanne.jpg",
    bio: [
      "Na de studie Voeding en Gezondheid in Wageningen studeerde Sanne geneeskunde in Maastricht. Zij deed werkervaring op binnen de interne geneeskunde en maag-, darm- en leverziekten.",
      "In 2020 is zij in Utrecht komen wonen en begonnen aan de opleiding tot huisarts. Haar laatste jaar van de huisartsenopleiding heeft zij met veel plezier bij De Reiger doorlopen.",
      "In haar vrije tijd doet zij graag volleybal, hardlopen en bordspelletjes.",
    ],
  },
  {
    name: "Esthel Swart-Jansen",
    formal: "Mw. E. Swart-Jansen",
    role: "Doktersassistente",
    group: "Assistentes",
    days: "Maandag, dinsdagochtend en donderdagochtend",
    photo: "/media/team/esthel.jpg",
    bio: ["Al sinds februari 1999 onze steun en toeverlaat."],
  },
  {
    name: "Sasja de Kok",
    formal: "Mw. S. de Kok",
    role: "Doktersassistente",
    group: "Assistentes",
    days: "Maandagmiddag, woensdagochtend, donderdag en vrijdagochtend",
    photo: "/media/team/sasja.jpg",
    bio: [
      "Per 1 maart 2021 is Sasja de Kok bij de praktijk gekomen. Zij is ook een bekend gezicht bij praktijk Aletta, waar zij op maandagmiddag werkt.",
      "De Reiger heeft nu iedere ochtend twee assistentes, zodat wij klantvriendelijk kunnen werken.",
    ],
  },
  {
    name: "Ashley Heisen de Froe",
    formal: "Mw. Heisen de Froe",
    role: "Doktersassistente",
    group: "Assistentes",
    days: "Maandag en woensdag",
    photo: "/media/team/ashley.jpg",
    bio: [
      "Sinds november 2025 hebben wij versterking van Ashley. Zij heeft eerder gewerkt op de trauma- en verpleegafdeling in het Antoniusziekenhuis.",
    ],
  },
  {
    name: "Nataliia Shchepanska",
    formal: "Mw. N. Shchepanska",
    role: "Doktersassistente",
    group: "Assistentes",
    days: "Dinsdag, woensdag en vrijdag",
    photo: "/media/team/nataliia.jpg",
    bio: [
      "Nataliia versterkt het team sinds 2024. Zij werkt als doktersassistente, mede om goed Nederlands te leren.",
      "Zij is arts en komt oorspronkelijk uit Oekraïne. Op termijn hoopt zij als arts in Nederland te kunnen werken.",
    ],
  },
  {
    name: "Anique ten Brinke",
    formal: "Mw. A. ten Brinke",
    role: "Praktijkondersteuner GGZ jeugd",
    group: "Praktijkondersteuners",
    days: "Dinsdagmiddag",
    photo: "/media/team/anique.jpg",
    bio: [
      "Als POH GGZ kind en jeugd ondersteunt zij de huisartsen bij hulpvragen rond psychische en psychosociale klachten van kinderen en jongeren tot en met 18 jaar.",
      "Zij biedt kortdurende begeleiding bij angst, stemming, zelfbeeld en emotieregulatie, en denkt mee in opvoedvragen van ouders. Zij werkt onder meer met cognitieve gedragstherapie, oplossingsgerichte therapie en krachtgericht coachen.",
      "Zo nodig helpt zij bij een verwijzing naar het buurtteam, psychologisch onderzoek of een intensievere behandeling. Daarnaast werkt zij als psycholoog bij ComeniusGGZ in de basis GGZ.",
    ],
  },
  {
    name: "Michèle Hamel",
    formal: "Mw. M. Hamel",
    role: "Praktijkondersteuner GGZ",
    group: "Praktijkondersteuners",
    days: "Maandag om de week, dinsdag en donderdag",
    photo: "/media/team/michele.png",
    bio: [
      "Sinds juli 2022 werkzaam bij De Reiger. Als POH-GGZ biedt zij kortdurende begeleiding bij angst, stemming, burn-out, rouw en levensfaseproblematiek.",
      "Zij gebruikt onder meer ACT, cognitieve gedragstherapie en systeemtherapie. Zo nodig kan in overleg met de huisarts worden verwezen naar de GGZ.",
      "Zij heeft jarenlang in verschillende organisaties in de GGZ gewerkt en vindt menselijkheid, laagdrempeligheid en een band van vertrouwen belangrijk.",
    ],
  },
  {
    name: "Margreet Kuijs",
    formal: "Mw. M. Kuijs",
    role: "Praktijkondersteuner",
    group: "Praktijkondersteuners",
    days: "Dinsdag en woensdag",
    photo: "/media/team/margreet.jpg",
    bio: [
      "Per november 2021 is Margreet komen werken bij De Reiger. Na tien jaar als gespecialiseerd verpleegkundige in de ziekenhuisverplaatste zorg ziet zij de chronische zorg bij de huisarts als een mooie uitdaging.",
    ],
  },
  {
    name: "Elsa van Milligen",
    formal: "Mw. E. van Milligen",
    role: "Praktijkondersteuner, longverpleegkundige",
    group: "Praktijkondersteuners",
    days: "Donderdag",
    photo: "/media/team/elsa.jpg",
    bio: [
      "Per februari 2023 is Elsa komen werken bij De Reiger, na tien jaar als doktersassistente. De longzorg in de huisartsenpraktijk ziet zij als een prachtige uitdaging.",
    ],
  },
];

export const news = [
  {
    slug: "informatie-over-bacterie-in-drinkwater",
    date: "2025-11-02",
    title: "Informatie over bacterie in drinkwater",
    paragraphs: [
      "Er is een bacterie (enterokokken) in het drinkwater in sommige delen van Utrecht en omgeving gevonden. Niet iedereen wordt ziek van deze bacterie. U kunt er klachten van krijgen die lijken op buikgriep. Deze klachten gaan meestal vanzelf over.",
      "U hoeft niet uit voorzorg de huisarts te bellen. Ook niet als u mogelijk besmet water heeft gedronken. Kijk op thuisarts.nl wat u kunt doen bij buikgriepklachten, en wanneer u wél de huisarts moet bellen.",
    ],
    links: [
      { label: "Ik heb buikgriep", href: "https://www.thuisarts.nl/buikgriep/ik-heb-buikgriep" },
      { label: "Mijn kind heeft buikgriep", href: "https://www.thuisarts.nl/buikgriep/mijn-kind-heeft-buikgriep" },
    ],
  },
  {
    slug: "mitz-in-plaats-van-lsp",
    date: "2025-10-19",
    title: "MITZ in plaats van LSP",
    paragraphs: [
      "Een zorgaanbieder heeft voor behandeling soms medische gegevens nodig van een andere zorgaanbieder. Voor het delen van die gegevens is toestemming nodig. Het kan gaan om de huisarts, huisartsenpost, apotheek of een specialist in het ziekenhuis.",
      "Heeft u toestemming gegeven, dan kan een zorgaanbieder uw medische gegevens elektronisch opvragen als dat nodig is voor uw behandeling. Uw keuze legt u vast via MijnMitz.nl, een gezamenlijk initiatief van zorgaanbieders, ondersteund door het ministerie van VWS.",
      "In MijnMitz staan geen medische gegevens. Er staat alleen aan welke zorgaanbieders u wel of geen toestemming heeft gegeven. Het kan zijn dat er al een keuze staat, omdat een eerdere toestemming via het LSP is overgezet.",
    ],
    links: [
      { label: "MijnMitz.nl", href: "https://www.mijnmitz.nl" },
      { label: "info@mijnmitz.nl", href: "mailto:info@mijnmitz.nl" },
    ],
  },
  {
    slug: "hulp-met-inloggen-digitale-zorg",
    date: "2025-10-19",
    title: "Hulp met inloggen of digitale zorg",
    paragraphs: [
      "Hulp nodig met inloggen of met andere digitale zorg? Helpdesk Digitale Zorg biedt patiënten van de Utrechtse huisartsen gratis ondersteuning via telefoon, e-mail of chat. Ze nemen de tijd voor u.",
      "Bel 085 130 4575.",
    ],
    links: [
      { label: "Helpdesk Digitale Zorg", href: practice.digitalHelpUrl },
    ],
  },
  {
    slug: "griepvaccinaties",
    date: "2025-10-12",
    title: "Griep- en pneumokokkenvaccinaties 2026/2027",
    paragraphs: [
      "Dit jaar worden de griepvaccinaties en pneumokokkenvaccinaties gegeven op donderdag 5 november en maandag 9 november. Patiënten die hiervoor in aanmerking komen, krijgen medio oktober per post de oproep in huis.",
      "Alleen met deze oproep, die moet worden ingeleverd, kan de vaccinatie worden gehaald. Vragen stelt u het liefst via een e-consult. Wilt u geen vaccinatie, geef dat dan door: eenmalig, of voor altijd.",
    ],
    links: [],
  },
  {
    slug: "weet-u-wat-u-wilt",
    date: "2025-10-01",
    title: "Weet u wat u wilt?",
    paragraphs: [
      "Steeds meer mensen willen praten over de zorg in de laatste fase van het leven. Het is fijn om dat op een rustig moment te doen, al vóórdat er sprake is van een ernstige ziekte.",
      "In de laatste levensfase wordt de lichamelijke kracht minder. Pijn en andere ongemakken worden misschien erger. Er komt een moment dat beter worden niet meer mogelijk is.",
      "Wat is belangrijk voor u als uw gezondheid achteruitgaat? Weten uw naasten wat u wel of niet wilt? Heeft u uw wensen besproken en op papier vastgelegd?",
      "U kunt hierover een afspraak maken bij een van de huisartsen. Ter voorbereiding vragen wij u het formulier vast in te vullen en de website weetuwatuwilt.nl te bekijken.",
    ],
    links: [{ label: "weetuwatuwilt.nl", href: "https://www.weetuwatuwilt.nl/" }],
  },
  {
    slug: "bloedprikken-op-de-bloemstraat",
    date: "2024-12-04",
    title: "Bloedprikken op de Bloemstraat",
    paragraphs: [
      "Vanaf december 2024 is er in het centrum, op de eerste etage naast de fysiotherapiepraktijk, een prikpunt. Iedere ochtend tussen 8.00 en 11.30 uur kunt u hier zonder afspraak terecht met een verwijzing van ons.",
      "Het laboratorium Star-shl verzorgt deze dienst. De uitslag is meestal binnen 1 tot 3 dagen beschikbaar.",
    ],
    links: [{ label: "Uitslagen Star-shl", href: "https://mijn.star-shl.nl" }],
  },
  {
    slug: "vallen-voorkomen",
    date: "2024-07-24",
    title: "Vallen voorkomen",
    paragraphs: [
      "Vallen blijft een veelvoorkomend probleem. Elke vijf minuten komt er een oudere op de spoedeisende hulp na een val. Dagelijks overlijden gemiddeld elf 65-plussers aan de gevolgen van een val.",
      "Met de vergrijzing neemt dit toe. Ouderen in de wijk gaan soms minder naar buiten, met gevolgen voor gezondheid en eenzaamheid. Op vallen-voorkomen.nl staan adviezen.",
    ],
    links: [{ label: "vallen-voorkomen.nl", href: "https://www.vallen-voorkomen.nl/" }],
  },
  {
    slug: "hart-en-vaatziekten",
    date: "2024-07-24",
    title: "Hart en vaatziekten",
    paragraphs: [
      "Hart- en vaatziekten zijn al jaren een van de belangrijkste doodsoorzaken in Nederland. Vanuit het zorgprogramma CVRM helpt De Reiger risico’s te verkleinen: leefstijl, beweging en zo nodig medicijnen.",
      "In dit programma begeleiden we u, ook op het spreekuur.",
    ],
    links: [],
  },
  {
    slug: "gli-aanbod-utrecht-stad",
    date: "2023-04-28",
    title: "GLI-aanbod Utrecht Stad",
    paragraphs: [
      "De gecombineerde leefstijlinterventie (GLI) helpt mensen met overgewicht meer te bewegen en gezond te eten. Wie in aanmerking komt, krijgt dit vergoed door de zorgverzekeraar. Het doel is een gezonde verandering van gedrag op de lange termijn.",
    ],
    links: [{ label: "Thuisarts over overgewicht", href: "https://www.thuisarts.nl" }],
  },
  {
    slug: "welzijn-op-recept",
    date: "2023-04-19",
    title: "Welzijn op recept in Utrecht Oost",
    paragraphs: [
      "Welzijn op Recept is een alternatief bij psychosociale klachten. In plaats van alleen een medicijn verwijst de huisarts door naar een welzijnscoach.",
      "Klachten als vermoeidheid, nekpijn, stress, angst en somberheid hebben lang niet altijd een medische oorzaak. Vaak spelen verlies, werk of eenzaamheid mee.",
      "De welzijnscoach belt voor een intakegesprek en zoekt samen naar een activiteit die past: welkom, klik met anderen, plek en tijdstip. Blijven meedoen bepaalt of het lukt.",
    ],
    links: [],
  },
  {
    slug: "slaapstraat",
    date: "2021-07-08",
    title: "Slaapstraat",
    paragraphs: [
      "De praktijk werkt met Slaapstraat, een zorgprogramma voor slaapproblemen. Signaleert uw huisarts slaapproblemen, dan kunt u samen besluiten mee te doen. De assistente geeft u de informatie.",
      "U houdt één week uw slaap bij. Daarna bespreekt u dat met de huisarts en maakt u zo nodig een behandelplan. De digitale vragenlijst vult u alleen in met een slaapcode van de huisarts of assistente.",
    ],
    links: [{ label: "Uitleg Slaapstraat", href: "https://youtu.be/eOQwubZwXDk" }],
  },
] as const;

export const usefulLinks = [
  { label: "Thuisarts.nl", href: "https://www.thuisarts.nl", text: "Betrouwbare adviezen van het Nederlands Huisartsen Genootschap." },
  { label: "Moet ik naar de dokter?", href: "https://www.moetiknaardedokter.nl/", text: "Korte vragen, een advies. Uw antwoorden komen niet vanzelf bij de praktijk binnen." },
  { label: "Patiëntenportaal", href: practice.portal, text: "Afspraak, herhaalrecept, e-consult en dossier. 24 uur per dag." },
  { label: "Account aanmaken", href: practice.portal, text: "Nog geen account? Maak die aan voordat u het portaal gebruikt." },
  { label: "Uitslag Saltro", href: "https://saltro.nl/uitslagenportaal", text: "Bloeduitslagen van Saltro." },
  { label: "Uitslag Star-shl", href: "https://mijn.star-shl.nl", text: "Uitslagen van het prikpunt op de Bloemstraat." },
  { label: "Voedingscentrum", href: "https://www.voedingscentrum.nl", text: "Eten en gezondheid." },
  { label: "Studentenzorgwijzer", href: "https://www.studentenzorgwijzer.nl/", text: "Zorg en welzijn voor studenten." },
  { label: "Huidinfo", href: "http://www.huidinfo.nl/", text: "Informatie over de huid." },
  { label: "Vallen voorkomen", href: "https://www.vallen-voorkomen.nl/", text: "Adviezen om vallen bij ouderen te voorkomen." },
  { label: "Helpdesk Digitale Zorg", href: practice.digitalHelpUrl, text: "Gratis hulp bij inloggen, telefoon 085 130 4575." },
  { label: "NHG", href: "https://www.nhg.org/", text: "Wetenschappelijke vereniging van huisartsen." },
  { label: "SKGE", href: "https://www.skge.nl", text: "Klachten en geschillen in de eerstelijnszorg." },
  { label: "Zorgkaart Nederland", href: "https://www.zorgkaartnederland.nl/", text: "Ervaringen van patiënten." },
  { label: "Patiëntenfederatie", href: "https://www.patientenfederatie.nl", text: "Rechten van patiënten, onder meer over het dossier." },
] as const;

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}
