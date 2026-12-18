export type Lang = "de" | "en";

export const htmlLang: Record<Lang, string> = { de: "de", en: "en" };
export const ogLocale: Record<Lang, string> = { de: "de_DE", en: "en_US" };

/** Localized URL segments. Legal pages exist in German only. */
export const routeSegments = {
  work: { de: "arbeiten", en: "work" },
  client: { de: "kunden", en: "clients" },
  category: { de: "kategorien", en: "categories" },
} as const;

export type Alternates = Partial<Record<Lang, string>>;

/** Root-relative path, prefixed with `/en/` for English. */
export const localizePath = (lang: Lang, path = "") => {
  const clean = path.replace(/^\/+/, "");
  return `/${lang === "en" ? "en/" : ""}${clean}`;
};

export const workPath = (lang: Lang) => localizePath(lang, `${routeSegments.work[lang]}/`);

export const clientPath = (lang: Lang, slug: string) =>
  localizePath(lang, `${routeSegments.client[lang]}/${slug}/`);

export const categoryPath = (lang: Lang, category: string) =>
  localizePath(lang, `${routeSegments.category[lang]}/${category}/`);

export const legalPath = (page: "impressum" | "datenschutz") => `/${page}/`;

/** Picks the English value when available, otherwise falls back to German. */
export const pick = (lang: Lang, de: string, en?: string) => (lang === "en" && en ? en : de);

export const ui = {
  de: {
    // Navigation & chrome
    skip: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    navWork: "Arbeiten",
    navClients: "Kunden",
    navAbout: "Profil",
    navContact: "Kontakt",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    switchLanguage: "Switch to English",
    themeToLight: "Hellen Modus aktivieren",
    themeToDark: "Dunklen Modus aktivieren",
    home: "Startseite",
    breadcrumb: "Brotkrumen-Navigation",

    // Home
    heroCtaPrimary: "Projekt anfragen",
    heroCtaWork: "Alle Arbeiten",
    trustLabel: "Ausgewählte Kunden",
    selectedKicker: "Ausgewählte Arbeiten",
    selectedTitle: "Motive, die hängen bleiben.",
    discoverAll: "Alle Arbeiten ansehen",
    clientsKicker: "Kunden & Partner",
    clientsTitle: "Festivals, Bands und Vereine.",
    clientsText: "Vom Wacken Open Air bis zur Clubnacht im Dorf: Ein Klick aufs Logo zeigt die Arbeiten.",
    clientsListLabel: "Kunden und Partner",
    profileKicker: "Profil",
    profileTitle: "Grafikdesign für Bühne, Print und Screen.",
    profileText:
      "Im Mittelpunkt steht klassisches Grafikdesign: Ich gestalte Motive, Layouts und Prints, die sofort greifen. Vom Plakat am Ortseingang über Shirts im Moshpit bis zum Booklet oder Webshop. Wenn ein Projekt mal kein Bild, sondern ein kleines Bauteil braucht, konstruiere und drucke ich es als Ergänzung in 3D.",
    portraitAlt: "Gitarrist mit Festivalbändchen im Bühnenlicht",

    // Lightbox
    lightboxLabel: "Projektansicht",
    lightboxOpen: (title: string) => `${title} vergrößern`,
    lightboxClose: "Ansicht schließen",
    lightboxPrev: "Vorherige Arbeit",
    lightboxNext: "Nächste Arbeit",
    lightboxHashKey: "projekt",

    // Work & clients
    projectCount: (n: number) => (n === 1 ? "1 Arbeit" : `${n} Arbeiten`),
    clientCount: (n: number) => (n === 1 ? "1 Kunde" : `${n} Kunden`),
    viewWorkFor: (label: string) => `Arbeiten für ${label} ansehen`,
    workFor: (label: string) => `${label} Arbeiten`,
    workPageTitle: "Alle Arbeiten",
    workPageText: "Poster, Merch, Eventdesign und 3D-Druck, filterbar nach Kategorie oder Kunde.",
    field: "Kategorie",
    client: "Kunde",
    moreFields: "Weitere Kategorien",
    emptyClient: "Für diesen Kunden sind noch keine Arbeiten online.",
    filterLabel: "Nach Kategorie filtern",
    filterClientLabel: "Nach Kunde filtern",
    filterAll: "Alle",
    filterEmpty: "Für diese Kombination sind noch keine Arbeiten online.",
    filterReset: "Filter zurücksetzen",
    prevClient: "Vorheriger Kunde",
    nextClient: "Nächster Kunde",
    clientNav: "Weitere Kunden",

    // Contact
    contactKicker: "Kontakt",
    ctaTitle: "Du planst ein Festival, neues Merch oder ein Printprojekt?",
    ctaText: "Schreib mir kurz, worum es geht, bis wann du es brauchst und wo es eingesetzt wird, egal ob Plakat, Shirt-Motiv, Packaging oder digitales Design. Meist melde ich mich innerhalb von 1–2 Tagen mit einer ersten Einschätzung.",
    passTitle: "Backstage-Pass",
    passAccess: "All Access",
    formName: "Name / Band / Veranstaltung",
    formEmail: "E-Mail",
    formType: "Projektart",
    formTypeChoose: "Bitte wählen",
    formTypeOther: "Sonstiges",
    formMessage: "Worum geht’s?",
    formSend: "Anfrage senden",
    formSending: "Wird gesendet …",
    formOk: "Danke, deine Nachricht ist angekommen. Ich melde mich bald.",
    formBad: "Das hat leider nicht geklappt. Bitte versuch es noch einmal oder schreib mir direkt per E-Mail.",
    formInvalid: "Bitte die markierten Felder ausfüllen.",
    formRequired: "Pflichtfeld",
    formEmailInvalid: "Bitte eine gültige E-Mail-Adresse angeben.",
    formPrivacy: "Mit dem Absenden werden deine Angaben zur Bearbeitung der Anfrage übermittelt. Mehr in der",
    emailLabel: "E-Mail",
    phoneLabel: "Telefon",
    privacy: "Datenschutzerklärung",
    imprint: "Impressum",
    footerNav: "Fußzeile",
    social: "Social Media",
    backToTop: "Nach oben",

    // 404
    notFoundTitle: "Seite nicht gefunden",
    notFoundText: "Diese Seite gibt es nicht (mehr).",
    notFoundCta: "Zur Startseite",
  },
  en: {
    skip: "Skip to content",
    navLabel: "Main navigation",
    navWork: "Work",
    navClients: "Clients",
    navAbout: "About",
    navContact: "Contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    switchLanguage: "Auf Deutsch wechseln",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    home: "Home",
    breadcrumb: "Breadcrumb",

    heroCtaPrimary: "Start a project",
    heroCtaWork: "All work",
    trustLabel: "Selected clients",
    selectedKicker: "Selected work",
    selectedTitle: "Work that sticks.",
    discoverAll: "See all work",
    clientsKicker: "Clients & partners",
    clientsTitle: "Festivals, bands and clubs.",
    clientsText: "From Wacken Open Air to a village club night: click a logo to explore the work.",
    clientsListLabel: "Clients and partners",
    profileKicker: "About",
    profileTitle: "Graphic design for stage, print and screen.",
    profileText:
      "Graphic design is at the core of what I do: visuals, layouts and print pieces built to land fast. From posters at the edge of town to shirts in the pit, booklets and webshops. And on the rare occasion a project needs a physical part instead of a graphic, I design and 3D-print it on the side.",
    portraitAlt: "Guitarist with festival wristbands in stage light",

    lightboxLabel: "Project preview",
    lightboxOpen: (title: string) => `Zoom in on ${title}`,
    lightboxClose: "Close preview",
    lightboxPrev: "Previous project",
    lightboxNext: "Next project",
    lightboxHashKey: "project",

    projectCount: (n: number) => (n === 1 ? "1 project" : `${n} projects`),
    clientCount: (n: number) => (n === 1 ? "1 client" : `${n} clients`),
    viewWorkFor: (label: string) => `View work for ${label}`,
    workFor: (label: string) => `${label} work`,
    workPageTitle: "All work",
    workPageText: "Posters, merch, event design and 3D printing, filterable by category or client.",
    field: "Category",
    client: "Client",
    moreFields: "More categories",
    emptyClient: "No work is online for this client yet.",
    filterLabel: "Filter by category",
    filterClientLabel: "Filter by client",
    filterAll: "All",
    filterEmpty: "No work is online for this combination yet.",
    filterReset: "Reset filters",
    prevClient: "Previous client",
    nextClient: "Next client",
    clientNav: "More clients",

    contactKicker: "Contact",
    ctaTitle: "Planning a festival, new merch or a print project?",
    ctaText: "Tell me briefly what you need, your deadline and where it will be used: poster, shirt graphic, packaging or digital design. I usually reply within 1–2 days with a first take.",
    passTitle: "Backstage pass",
    passAccess: "All access",
    formName: "Name / band / event",
    formEmail: "Email",
    formType: "Project type",
    formTypeChoose: "Please choose",
    formTypeOther: "Other",
    formMessage: "What’s it about?",
    formSend: "Send inquiry",
    formSending: "Sending …",
    formOk: "Thanks, your message is in. I’ll get back to you soon.",
    formBad: "That didn’t work. Please try again or email me directly.",
    formInvalid: "Please fill in the highlighted fields.",
    formRequired: "Required",
    formEmailInvalid: "Please enter a valid email address.",
    formPrivacy: "Submitting sends your details to process your request. More in the",
    emailLabel: "Email",
    phoneLabel: "Phone",
    privacy: "privacy policy (German)",
    imprint: "Legal notice (German)",
    footerNav: "Footer",
    social: "Social media",
    backToTop: "Back to top",

    notFoundTitle: "Page not found",
    notFoundText: "This page doesn’t exist (anymore).",
    notFoundCta: "Back to home",
  },
} satisfies Record<Lang, Record<string, string | ((...args: never[]) => string)>>;

export const t = (lang: Lang) => ui[lang];
