/**
 * The content of the site. Edit this file to change it; nothing else needs to move.
 * In order: who and where, the projects, the plates that lead to a section, the sections, and at the end the wording (COPY).
 */

export const BRAND = "Nitha Parveen";
export const ROLE = "Mobile & full-stack developer — Dubai";
/** The same on a phone, where the bar is narrow. */
export const ROLE_SHORT = "Mobile & web dev";
export const CITY = "Dubai";
export const TIMEZONE = "Asia/Dubai";
/** Where the site is published: link previews need the full address. */
export const SITE = "https://nithaparveen.github.io";
export const EMAIL = "parveennitha@gmail.com";
/** The red that the plates share. The colours of the page are in theme.ts. */
export const ACCENT = "#D0574A";

export const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nithaparveenk/" },
  { label: "GitHub", href: "https://github.com/nithaparveen" },
  { label: "Email", href: `mailto:${EMAIL}` },
];
/** The button beside the email address. */
export const COFFEE = { label: "Buy me a coffee", href: "https://buymeacoffee.com/nithaparveen" };

/* ------------------------------------------------------------------ plates */

/** What a phone shows. */
export type Screen = "cash" | "attendance" | "pipeline" | "shop" | "reports" | "scan" | "balance" | "feed";
/** What a browser window shows. */
export type Desk = "people" | "launcher" | "payables";
export type Template =
  | "phone" | "browser" | "coin" | "approvals" | "flow" | "badge" | "calendar" | "funnel" | "visits" | "cardscan"
  | "apps" | "cursor" | "dials" | "cmyk" | "finder" | "pin" | "arches" | "chat" | "bars" | "barcode"
  | "shelf" | "stripes" | "cards" | "line" | "wordmark" | "heart" | "posts" | "code" | "api" | "branches"
  | "frames" | "markup" | "hub" | "database" | "cloud" | "portrait" | "glasses" | "letter" | "tag";
/** `bg`: the ground of a browser plate, when it is not the colour of the project. */
export type Plate = { t: Template; name: string; screen?: Screen; desk?: Desk; stage?: "front" | "close" | "tilt"; bg?: string };
/** ground, ink, pop, second; "A" is the accent */
export type Colours = { g: string; k: string; p: string; s: string };

/** `status` is where a project stands ("Live", "Ongoing"), or its years once it is finished. */
type Base = { title: string; short: string; kind: string; status: string; colours: Colours; plates: [Plate, Plate, Plate, Plate] };
export type Kind = "Mobile" | "Web" | "Back end" | "Cloud";
export type Project = Base & {
  type: "project";
  discipline: "Workplace" | "Finance" | "CRM" | "Consumer";
  /** What was built: the skills section counts these. */
  made: Kind[];
  team: string; place: string; role: string;
  /** The first sentence, set large, and the rest of the description. */
  lede: string; text?: string;
  scope: string[];
  /** Only for the projects that have them: a line of tools per part, the size of the code, a public address, and the longer story. */
  tech?: string[]; scale?: string; link?: { label: string; href: string }; highlights?: [title: string, text: string][];
};
/** Plates that are not projects: they lead to a section of the page. */
export type Signpost = Base & { type: "signpost"; label: string; href: string; action: string };
export type Entry = Project | Signpost;

const DUBAI = { place: "Dubai, United Arab Emirates", role: "Mobile Application Developer" };
const UPC = { ...DUBAI, team: "UPC Group" };
const SPIDER = { team: "Spiderworks Technologies", place: "Ernakulam, Kerala, India", role: "Mobile Application Developer", status: "2024–25", made: ["Mobile"] as Kind[] };
const LUMINAR = { team: "Luminar TechnoHub", place: "Ernakulam, Kerala, India", role: "Flutter Developer Intern", status: "2024", made: ["Mobile"] as Kind[] };

/** Most recent first. */
export const PROJECTS: Project[] = [
  {
    type: "project", ...UPC, role: "Full-Stack & Mobile Application Developer", title: "Arizone CMS", short: "Arizone CMS", discipline: "Finance", kind: "Cash flow management", status: "Live", made: ["Mobile", "Web", "Back end", "Cloud"],
    lede: "A multi-company cash flow and payables system for a retail group’s shops and service teams: a web dashboard and a mobile app on one shared backend.",
    text: "It tracks the money going out and coming in. Staff record collections, deposits, petty cash and payment requests from their phones, and accountants and admins verify, approve and track every dirham in real time. The app is live on Google Play and the App Store, and the system is still being improved.",
    scope: ["Web dashboard", "Mobile app for shops and service teams", "Shared API and back end"],
    tech: ["Web dashboard: React, TypeScript", "Mobile app: Flutter, Provider, WebRTC, CallKit & PushKit, OneSignal push, Google Play in-app updates", "Shared API: Node.js, Express, PostgreSQL, Prisma", "Hosting: AWS"],
    highlights: [
      ["Money in", "Daily collections, deposits and handovers, with cheque tracking."],
      ["Money out", "Supplier management and payables, salary, advances and loans, petty cash, and payment requests with multi-step approvals."],
      ["Cheques", "Cheque scheduling and post-dated payment tracking."],
      ["Bank", "Bank loans and short-term borrowing (STL)."],
      ["Chat & calls", "Real-time chat and voice calls inside the app."],
      ["Reports", "An admin dashboard and financial reports."],
      ["Access", "Role-based access, with an owner portal."],
    ],
    colours: { g: "#0F4F52", k: "#072A2C", p: "#F2994A", s: "#CFE5DF" },
    plates: [{ t: "browser", desk: "payables", screen: "cash", stage: "close", bg: "#A9DCC6", name: "Web and mobile" }, { t: "coin", name: "Every dirham" }, { t: "approvals", name: "Three approvals" }, { t: "flow", name: "Money in, money out" }],
  },
  {
    type: "project", ...UPC, title: "HRM", short: "HRM", discipline: "Workplace", kind: "HR management", status: "Ongoing", made: ["Mobile", "Web", "Back end", "Cloud"],
    lede: "An in-house Human Resource Management platform used across several brands and countries: an employee mobile app, an admin web portal and a shared API.",
    text: "It covers the full employee lifecycle: onboarding, daily attendance, leave, payroll and document renewals. Access is controlled by role, branch, region, brand and department. The platform is live in production and still being extended.",
    scope: ["Employee mobile app", "Admin web portal", "Shared API and back end"],
    tech: ["Employee app: Flutter", "Admin portal: React, Redux Toolkit, Tailwind", "Shared API: Node.js, Express, MongoDB, Redis, Socket.io", "Hosting: AWS (Elastic Beanstalk, S3, CloudFront), with CI/CD on GitHub Actions"],
    highlights: [
      ["Attendance", "GPS check-in and check-out, breaks, location history, and correction requests with approval."],
      ["Leave & vacation", "Requests, approvals, a leave calendar, and follow-ups on staff returning from vacation."],
      ["Payroll", "Monthly and yearly payslip PDFs with a letterhead per country, and multi-currency salaries."],
      ["Employee records", "Profiles and documents, with renewal tracking for visas, labour cards and vehicle registrations."],
      ["Fleet & assets", "Vehicle assignment, handovers and maintenance requests, and the company’s asset inventory."],
      ["Other modules", "Tasks and targets, warnings and rewards, announcements, events and holidays."],
      ["Security", "New-device sign-in approval, role-based permissions and audit logs."],
      ["Reporting", "Timesheets, daily attendance reports, payroll and attendance reports with Excel and PDF export, and dashboard charts."],
    ],
    colours: { g: "#A9B8A0", k: "#1C2A1E", p: "#F3EFE6", s: "#1E4D3A" },
    plates: [{ t: "phone", screen: "attendance", stage: "front", name: "Employee app" }, { t: "browser", desk: "people", stage: "close", bg: "#E5BC55", name: "Admin portal" }, { t: "badge", name: "Staff badge" }, { t: "calendar", name: "Leave calendar" }],
  },
  {
    type: "project", ...UPC, title: "UPC CRM", short: "UPC CRM", discipline: "Workplace", kind: "Sales CRM", status: "Ongoing", made: ["Mobile"],
    lede: "A mobile CRM app for the sales team.",
    text: "It covers the whole sales process from lead to customer, opportunity, quotation, order, invoice and receipt, along with field sales visits, purchasing and reports. It’s built in Flutter, runs on the company’s live backend, and is still being developed.",
    scope: ["Sales pipeline", "Field sales & visits", "Purchase & invoicing", "Dashboard & reports"],
    tech: ["Flutter, Riverpod, GoRouter, Dio (REST API), Secure Storage, fl_chart, flutter_map, Google ML Kit, PDF/Printing"],
    highlights: [
      ["Sales process", "From lead to receipt, with links between related records: a quotation opens its customer, an order opens its invoice."],
      ["Field sales", "GPS check-ins for visits, a live sales map, and a search for nearby customers."],
      ["New leads", "Created by scanning a business card, with on-device text recognition, or by importing phone contacts."],
      ["Documents", "PDF quotations, invoices, receipts and customer statements, shared straight from the app."],
      ["Dashboard", "Win rate, open pipeline and priority deals, plus analytics and custom reports."],
      ["AI assistant", "With a simple rule-based mode as a fallback."],
      ["Admin tools", "Roles and permissions, teams, sales targets, device management and automation rules."],
      ["Currency", "Prices in UAE dirham (AED), using the new dirham symbol."],
    ],
    colours: { g: "A", k: "#11100E", p: "#F3EFE6", s: "#5C1420" },
    plates: [{ t: "phone", screen: "pipeline", stage: "tilt", name: "Key screen" }, { t: "funnel", name: "Lead to receipt" }, { t: "visits", name: "Field visits" }, { t: "cardscan", name: "Card scan" }],
  },
  {
    type: "project", ...UPC, role: "Frontend Developer", title: "UPC Workspace Portal", short: "UPC Workspace", discipline: "Workplace", kind: "Internal platform", status: "Ongoing", made: ["Web", "Back end", "Cloud"],
    lede: "A unified web launcher for UPC Group’s internal software suite: one branded entry point into HRM, Cashflow Management, Profit Tracker, QuoteFlow and MPS.",
    text: "Live dashboard widgets surface the key figures of each app at a glance: cash position, headcount, profit against target, quotes and the printer fleet. It is deployed continuously to AWS.",
    scope: ["Launcher UI", "Live widgets for each app", "Responsive design system", "CI/CD deployment"],
    tech: ["React, AWS, CI/CD"],
    link: { label: "www.upcworkspace.com", href: "https://www.upcworkspace.com" },
    colours: { g: "#1B2A8F", k: "#0D1240", p: "#F7D23E", s: "#E8EAFB" },
    plates: [{ t: "browser", desk: "launcher", stage: "front", name: "Key screen" }, { t: "apps", name: "Five apps" }, { t: "cursor", name: "One way in" }, { t: "dials", name: "Live widgets" }],
  },
  {
    type: "project", ...DUBAI, team: "Arizone", title: "Arizone", short: "Arizone", discipline: "Workplace", kind: "E-commerce & on-demand services", status: "Ongoing", made: ["Mobile"],
    lede: "A Flutter app for the UAE market that combines an online store for printers, toners and IT supplies with booking for on-demand technician services.",
    text: "Users can shop, use a compatibility finder to get the right toner for their printer, find nearby stores and technicians, book services and pay in the app. Work in progress.",
    scope: ["Product catalogue and shop", "Cart and checkout", "Payments", "Service booking", "Store and technician locator", "Push notifications"],
    tech: ["Flutter (Dart), Provider, REST API integration across about 20 backend modules, Stripe (cards and Apple Pay), OneSignal, Geolocator, ScreenUtil for responsive layouts"],
    scale: "Over 25 feature modules and about 36k lines of Dart, built for both iOS and Android",
    highlights: [
      ["Shopping", "Product catalogue with categories, brands, collections, flash sales, search, favourites and recently viewed items, plus a compatibility finder that matches printer models to the right toner."],
      ["Checkout", "Cart, saved addresses, a choice of delivery method, card and Apple Pay payments through Stripe, order tracking and shareable order receipts."],
      ["Services", "Service categories, technician profiles with ratings and reviews, service booking, and a “Near Me” screen that uses device location to show nearby stores and technicians."],
      ["Accounts", "Sign-up and login with OTP verification, password reset, profile, language and region settings, and in-app rating."],
      ["Engagement", "Home-screen banners managed by admins from the backend, push notifications through OneSignal, an animated splash video, shimmer loading states and small UI animations."],
    ],
    colours: { g: "#F2C230", k: "#11100E", p: "#D93A72", s: "#2A9FD0" },
    plates: [{ t: "phone", screen: "shop", stage: "close", name: "Key screen" }, { t: "cmyk", name: "Four inks" }, { t: "finder", name: "Toner finder" }, { t: "pin", name: "Technician nearby" }],
  },
  {
    type: "project", ...SPIDER, title: "Desaihomes CRM", short: "Desaihomes CRM", discipline: "CRM", kind: "Advanced CRM",
    scope: ["Lead assignment", "Follow-up automation", "WhatsApp integration", "Detailed reports"],
    lede: "An advanced CRM with lead assignment, follow-up automation, WhatsApp integration and detailed reports.",
    colours: { g: "#E4D6C2", k: "#2A1B0A", p: "#B5541D", s: "#D9A21B" },
    plates: [{ t: "phone", screen: "reports", stage: "front", name: "Key screen" }, { t: "arches", name: "Doorways" }, { t: "chat", name: "Follow-up" }, { t: "bars", name: "Reports" }],
  },
  {
    type: "project", ...SPIDER, title: "Pittappillil", short: "Pittappillil", discipline: "Workplace", kind: "Barcode & stock app",
    scope: ["Barcode tracking", "Stock tracking", "Product data"],
    lede: "An internal barcode and stock tracking app for managing product data within the company ecosystem.",
    colours: { g: "#C9D3D6", k: "#1A2226", p: "A", s: "#5A7A8A" },
    plates: [{ t: "phone", screen: "scan", stage: "close", name: "Key screen" }, { t: "barcode", name: "Barcode" }, { t: "shelf", name: "Stock shelf" }, { t: "stripes", name: "Pattern" }],
  },
  {
    type: "project", ...LUMINAR, title: "Digibank", short: "Digibank", discipline: "Consumer", kind: "Banking app",
    scope: ["Balance overview", "Transaction tracking", "REST API integration", "Provider state management"],
    lede: "A modern banking application clone offering balance overview, transaction tracking and REST API integration, using Provider for state management.",
    colours: { g: "#1E4D3A", k: "#0B1F17", p: "#F2C230", s: "#F3EFE6" },
    plates: [{ t: "phone", screen: "balance", stage: "tilt", name: "Key screen" }, { t: "cards", name: "Bank cards" }, { t: "line", name: "Balance" }, { t: "wordmark", name: "Wordmark" }],
  },
  {
    type: "project", ...LUMINAR, title: "Social Media Application", short: "Social App", discipline: "Consumer", kind: "Flutter & Firebase",
    scope: ["Post sharing", "Likes", "Comments", "Firebase"],
    lede: "A full-featured social app with post sharing, likes and comment functionalities, built with Flutter and Firebase.",
    colours: { g: "#F2B8B0", k: "#3B1F1A", p: "A", s: "#F3EFE6" },
    plates: [{ t: "phone", screen: "feed", stage: "close", name: "Key screen" }, { t: "heart", name: "Likes" }, { t: "posts", name: "Shared posts" }, { t: "chat", name: "Comments" }],
  },
];

/** The last one holds the portrait: the globe starts there. */
export const SIGNPOSTS: Signpost[] = [
  {
    type: "signpost", label: "Toolkit", title: "Flutter & Dart", short: "Toolkit", kind: "Mobile apps", status: "Skills", href: "#skills", action: "See my skills",
    colours: { g: "#15171C", k: "#F3EFE6", p: "#8CC5EE", s: "#D9A7A0" },
    plates: [{ t: "code", name: "Flutter & Dart" }, { t: "api", name: "REST API" }, { t: "branches", name: "Git" }, { t: "frames", name: "Figma" }],
  },
  {
    type: "signpost", label: "Full stack", title: "React & Node.js", short: "Full stack", kind: "Web & back end", status: "Skills", href: "#skills", action: "See my skills",
    colours: { g: "#C9D2EA", k: "#14182B", p: "#E9B949", s: "#F3EFE6" },
    plates: [{ t: "markup", name: "React & TypeScript" }, { t: "hub", name: "One API" }, { t: "database", name: "PostgreSQL & MongoDB" }, { t: "cloud", name: "AWS & CI/CD" }],
  },
  {
    type: "signpost", label: "About", title: BRAND, short: "About", kind: "Mobile & web developer", status: CITY, href: "#about", action: "Read about me",
    colours: { g: "#C7A2A2", k: "#11100E", p: "#F3EFE6", s: "#7E3F3A" },
    plates: [{ t: "portrait", name: "Portrait" }, { t: "glasses", name: "The mark" }, { t: "letter", name: "Initial" }, { t: "tag", name: "Tag" }],
  },
];

/** The order of the atlas: four plates per entry. */
export const ENTRIES: Entry[] = [...PROJECTS, ...SIGNPOSTS];
export const PER = 4;
export const PLATES = ENTRIES.length * PER;

export const no = (n: number) => String(n + 1).padStart(2, "0");
/** How many projects there are, written like their numbers: "09". */
export const TOTAL = no(PROJECTS.length - 1);
/** "No. 03" for a project, "Toolkit" or "About" for a signpost. */
export const entryLabel = (i: number) => (ENTRIES[i].type === "project" ? `No. ${no(i)}` : (ENTRIES[i] as Signpost).label);
export const entryMeta = (e: Entry) => (e.type === "project" ? `${e.discipline} · ${e.status}` : e.kind);
/** The place of an entry in the atlas, by its title. */
export const entryOf = (title: string) => Math.max(0, ENTRIES.findIndex((e) => e.title === title));

/* ---------------------------------------------------------------- sections */

/** `plates`: the three that stand for each kind of work, as [title of the entry, number of the plate from 0]. */
export const KINDS: { name: Kind; text: string; services: string[]; plates: [title: string, n: number][] }[] = [
  {
    name: "Mobile", text: "Cross-platform apps in Flutter and Dart for Android and iOS, from the first screen to Google Play and the App Store.",
    services: ["Flutter & Dart", "Provider & Riverpod", "Push notifications", "WebRTC calls", "Maps & GPS"],
    plates: [["HRM", 0], ["UPC CRM", 0], ["Arizone", 0]],
  },
  {
    name: "Web", text: "Admin portals and live dashboards: the HRM portal, the Arizone CMS dashboard and the UPC Workspace launcher.",
    services: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Design systems"],
    plates: [["HRM", 1], ["UPC Workspace Portal", 0], ["Arizone CMS", 0]],
  },
  {
    name: "Back end", text: "One API and one database behind each app and its portal, with role-based access and audit logs.",
    services: ["Node.js & Express", "PostgreSQL & Prisma", "MongoDB", "Redis", "Socket.io"],
    plates: [["React & Node.js", 1], ["React & Node.js", 2], ["Arizone CMS", 3]],
  },
  {
    name: "Cloud", text: "Hosted on AWS and deployed continuously, with CI/CD on GitHub Actions.",
    services: ["Elastic Beanstalk", "S3 & CloudFront", "CI/CD", "GitHub Actions"],
    plates: [["React & Node.js", 3], ["UPC Workspace Portal", 3], ["Flutter & Dart", 2]],
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "Mobile",
    items: [
      "Flutter & Dart development",
      "Mobile app development (Android/iOS)",
      "Cross-platform development",
      "State management: Provider & Riverpod",
      "Push notification implementation",
      "Voice calls: WebRTC, CallKit & PushKit",
      "Payments: Stripe & Apple Pay",
      "Maps, GPS & location",
      "On-device text recognition (ML Kit)",
      "Google Play & App Store releases",
    ],
  },
  {
    group: "Web",
    items: ["React & TypeScript", "Redux Toolkit", "Tailwind CSS", "Admin portals & live dashboards", "Responsive design systems"],
  },
  {
    group: "Back end & cloud",
    items: [
      "Node.js & Express APIs",
      "PostgreSQL & Prisma",
      "MongoDB & Redis",
      "Real-time communication setup (Socket.io)",
      "Role-based access & audit logs",
      "AWS: Elastic Beanstalk, S3, CloudFront",
      "CI/CD with GitHub Actions",
      "Knowledge of Firebase",
    ],
  },
  {
    group: "Every project",
    items: ["REST API integration", "Clean code practices", "CRM app development", "UI/UX design principles", "Figma for design collaboration", "Version control with Git & GitHub"],
  },
];

/** The moving line: the names behind the skills and the projects. */
export const TOOLS = ["Flutter", "Dart", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "AWS", "Firebase", "Figma"];

/** `show`: the title of the project whose key screen stands for the job. */
export const EXPERIENCE = [
  {
    from: "Jun 2025", to: "Present", role: "Mobile Application Developer", team: "UPC Group", place: "Dubai, UAE", show: "Arizone CMS",
    points: [
      "Built the web side of the group’s tools as well as the apps: the HRM admin portal, the Arizone CMS dashboard and the UPC Workspace launcher.",
      "Developed the APIs behind them in Node.js and Express, on MongoDB and PostgreSQL.",
      "Deployed to AWS, with CI/CD on GitHub Actions.",
      "Created seamless application interfaces to improve user experience.",
      "Maintained open lines of communication with clients throughout the development process, securing customer satisfaction.",
      "Streamlined app functionality by debugging complex software issues.",
      "Developed cutting-edge mobile applications by utilising advanced coding skills.",
    ],
  },
  {
    from: "Jul 2024", to: "Jun 2025", role: "Mobile Application Developer", team: "Spiderworks Technologies Pvt Ltd", place: "Ernakulam, India", show: "Desaihomes CRM",
    points: [
      "Developed mobile applications with Flutter for diverse client projects.",
      "Collaborated with designers to create intuitive user interfaces.",
      "Assisted in troubleshooting and debugging existing applications.",
      "Participated in team meetings to evaluate project progress.",
    ],
  },
  {
    from: "Feb 2024", to: "Jul 2024", role: "Flutter Developer Intern", team: "Luminar TechnoHub", place: "Ernakulam, India", show: "Digibank",
    points: [
      "Designed, developed and implemented firmware to support embedded product concepts.",
      "Integrated RESTful APIs to enhance app functionality.",
      "Recommended improvements to facilitate team workflow.",
    ],
  },
];

/* ----------------------------------------------------------------- wording */

const NUMBERS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
/** How many projects, in words: it follows the list. */
const MANY = NUMBERS[PROJECTS.length] ?? String(PROJECTS.length);

export const META = {
  title: `${BRAND} — Mobile & Full-Stack Developer, Dubai`,
  description: `${BRAND}, mobile and full-stack developer in Dubai: an atlas of ${MANY.toLowerCase()} projects, from Flutter apps to web portals and the back ends behind them.`,
};

/** A phrase between *asterisks* is set in italics; \n starts a new line. */
export const COPY = {
  loader: ["Laying out", "plates"],
  lede: "Mobile apps in Flutter, web portals in React and the back ends behind them: clean code, effective API integration and user-centric design.",
  counts: [`(${PROJECTS.length}) projects`, `(${EXPERIENCE.length}) teams`, "2024 — Present"],
  drag: "Drag the atlas",
  scroll: "Scroll",
  approach: {
    label: "01 — Approach",
    statement: "I build mobile apps in Flutter, web portals in React, and the back ends *that keep them in step.*",
  },
  work: {
    label: "02 — Selected work",
    hint: "Drag in any direction · click a plate",
    hintTouch: "Swipe sideways · tap a plate",
    open: "Open project",
    flatTitle: `${MANY} projects, laid *flat.*`,
  },
  index: { label: "03 — Index", title: `${MANY} projects, *four plates* each.` },
  skills: {
    label: "04 — Skills",
    title: "From the first screen *to the server.*",
    lede: "I work closely with clients and designers on all of it: the interface, the API and the database behind it, and the debugging that keeps it smooth.",
    listLabel: "Toolkit",
  },
  experience: { label: "05 — Experience", title: "Three teams, *two countries.*" },
  about: {
    label: "About",
    quote: "A collaborative team player, committed to clean code and *real-time communication.*",
    text: "I specialise in Flutter and Dart, and work on the rest of the stack too: web portals in React, back ends in Node.js, hosting on AWS. I have a proven ability to enhance user experiences through effective API integration.",
  },
  contact: {
    label: "06 — Contact",
    title: "Have a project in mind?\n*Get in touch.*",
    lede: "I’m currently open to new opportunities and collaborations. Feel free to reach out!",
    copied: "Copied to the clipboard",
  },
  footer: {
    place: "Dubai, United Arab Emirates",
    colophon: "Set in Instrument Serif and Geist",
    top: "Back to the top ↑",
  },
  project: { back: "Back to the atlas", next: "Next project", highlights: "Highlights", note: "Plates are illustrations drawn in code, not screenshots." },
};
