/**
 * The content of the site. Edit this file to change it; nothing else needs to move.
 * The facts come from the Flutter portfolio in ../lib (about, experience, projects, contact).
 */

export const BRAND = "Nitha Parveen";
export const ROLE = "Mobile application developer — Dubai";
/** The same on a phone, where the bar is narrow. */
export const ROLE_SHORT = "Flutter developer";
export const CITY = "Dubai";
export const TIMEZONE = "Asia/Dubai";
/** Where the site is published: link previews need the full address. */
export const SITE = "https://nithaparveen.github.io";
export const EMAIL = "parveennitha@gmail.com";
/** The one accent, for the page and the plates: the rose of the first portfolio (#C7A2A2), turned up until it reads on bone and on black. */
export const ACCENT = "#D0574A";

export const META = {
  title: `${BRAND} — Mobile Application Developer, Dubai`,
  description: `${BRAND}, mobile application developer in Dubai: an atlas of ten Flutter projects, from CRMs and online stores to banking and internal tools.`,
};

/** A phrase between *asterisks* is set in italics; \n starts a new line. */
export const COPY = {
  loader: ["Laying out", "plates"],
  lede: "Cross-platform mobile apps in Flutter and Dart: clean code, effective API integration and user-centric design.",
  counts: ["(10) projects", "(3) teams", "2024 — Present"],
  drag: "Drag the atlas",
  scroll: "Scroll",
  approach: {
    label: "01 — Approach",
    statement: "I write one clean codebase in Flutter and Dart, and ship apps that feel *at home on every phone.*",
  },
  work: {
    label: "02 — Selected work",
    hint: "Drag in any direction · click a plate",
    hintTouch: "Swipe sideways · tap a plate",
    open: "Open project",
    flatTitle: "Ten projects, laid *flat.*",
  },
  index: { label: "03 — Index", title: "Ten projects, *four plates* each." },
  skills: {
    label: "04 — Skills",
    title: "Four kinds of app, *one toolkit.*",
    lede: "I work closely with clients and designers, from the first screen to the last bug: the interface, the API behind it, and the debugging that keeps it smooth.",
    listLabel: "Toolkit",
  },
  experience: { label: "05 — Experience", title: "Three teams, *two countries.*" },
  about: {
    label: "About",
    quote: "A collaborative team player, committed to clean code and *real-time communication.*",
    text: "I specialise in Flutter and Dart development, with a proven ability to enhance user experiences through effective API integration.",
  },
  contact: {
    label: "06 — Contact",
    title: "Have an app in mind?\n*Get in touch.*",
    lede: "I’m currently open to new opportunities and collaborations. Feel free to reach out!",
    copied: "Copied to the clipboard",
  },
  footer: {
    place: "Dubai, United Arab Emirates",
    colophon: "Set in Instrument Serif and Geist",
    top: "Back to the top ↑",
  },
  project: { back: "Back to the atlas", next: "Next project", note: "Plates are illustrations drawn in code, not screenshots." },
};

export const LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nithaparveenk/" },
  { label: "GitHub", href: "https://github.com/nithaparveen" },
  { label: "Email", href: `mailto:${EMAIL}` },
];

/* ------------------------------------------------------------------ plates */

export type Screen = "shop" | "product" | "attendance" | "leads" | "tasks" | "reports" | "scan" | "balance" | "jobs" | "feed";
export type Template =
  | "phone" | "cmyk" | "receipt" | "halftone" | "upright" | "rings" | "box" | "badge" | "calendar" | "clock"
  | "trio" | "funnel" | "alerts" | "kanban" | "letter" | "timeline" | "arches" | "chat" | "bars" | "barcode"
  | "shelf" | "stripes" | "cards" | "line" | "wordmark" | "venn" | "pass" | "heart" | "posts"
  | "code" | "api" | "branches" | "frames" | "portrait" | "glasses" | "tag";
export type Plate = { t: Template; name: string; screen?: Screen; stage?: "front" | "close" | "tilt" };
/** ground, ink, pop, second; "A" is the accent */
export type Colours = { g: string; k: string; p: string; s: string };

type Base = { title: string; short: string; kind: string; years: string; colours: Colours; plates: [Plate, Plate, Plate, Plate] };
export type Project = Base & {
  type: "project";
  discipline: "Commerce" | "CRM" | "Workplace" | "Consumer";
  team: string; place: string; role: string;
  scope: string[];
  lede: string;
};
/** Plates that are not projects: they lead to a section of the page. */
export type Signpost = Base & { type: "signpost"; label: string; href: string; action: string };
export type Entry = Project | Signpost;

const UPC = { team: "UPC Group", place: "Dubai, United Arab Emirates", role: "Mobile Application Developer" };
const SPIDER = { team: "Spiderworks Technologies", place: "Ernakulam, Kerala, India", role: "Mobile Application Developer", years: "2024–25" };
const LUMINAR = { team: "Luminar TechnoHub", place: "Ernakulam, Kerala, India", role: "Flutter Developer Intern", years: "2024" };

/** Most recent first. */
export const PROJECTS: Project[] = [
  {
    type: "project", ...UPC, title: "UPCtoner", short: "UPCtoner", discipline: "Commerce", kind: "Shopify store app", years: "2025–now",
    scope: ["Shopify backend", "Smooth checkout", "Responsive design"],
    lede: "An e-commerce application integrated with a Shopify backend, optimised for smooth checkout and responsive design.",
    colours: { g: "#F3EFE6", k: "#11100E", p: "#D93A72", s: "#2A9FD0" },
    plates: [{ t: "phone", screen: "shop", stage: "close", name: "Key screen" }, { t: "cmyk", name: "Four inks" }, { t: "receipt", name: "Checkout" }, { t: "halftone", name: "Toner study" }],
  },
  {
    type: "project", ...UPC, title: "Arizone", short: "Arizone", discipline: "Commerce", kind: "E-commerce platform", years: "2025–now",
    scope: ["Custom-built in Flutter", "Scalability", "High performance"],
    lede: "A custom-built Flutter e-commerce platform designed for scalability and high performance.",
    colours: { g: "#F2C230", k: "#11100E", p: "A", s: "#F3EFE6" },
    plates: [{ t: "phone", screen: "product", stage: "tilt", name: "Key screen" }, { t: "upright", name: "Wordmark" }, { t: "rings", name: "Scale" }, { t: "box", name: "Parcel" }],
  },
  {
    type: "project", ...UPC, title: "HRM", short: "HRM", discipline: "Workplace", kind: "HR management", years: "Ongoing",
    scope: ["Attendance tracking", "Leave management", "Task modules"],
    lede: "An in-house Human Resource Management system with attendance tracking, leave management and task modules. Work in progress.",
    colours: { g: "#A9B8A0", k: "#1C2A1E", p: "#F3EFE6", s: "#1E4D3A" },
    plates: [{ t: "phone", screen: "attendance", stage: "front", name: "Key screen" }, { t: "badge", name: "Staff badge" }, { t: "calendar", name: "Leave calendar" }, { t: "clock", name: "Clock-in" }],
  },
  {
    type: "project", ...SPIDER, title: "CRM Suite", short: "CRM Suite", discipline: "CRM", kind: "Omnisell, M&G, Fasttrack",
    scope: ["Lead management", "Notifications", "Team tracking"],
    lede: "Omnisell CRM, M&G CRM and Fasttrack CRM: lead management, notifications and team tracking, enhancing client engagement and sales productivity.",
    colours: { g: "A", k: "#11100E", p: "#F3EFE6", s: "#5C1420" },
    plates: [{ t: "phone", screen: "leads", stage: "close", name: "Key screen" }, { t: "trio", name: "Three names" }, { t: "funnel", name: "Pipeline" }, { t: "alerts", name: "Notifications" }],
  },
  {
    type: "project", ...SPIDER, title: "Project Portal", short: "Project Portal", discipline: "Workplace", kind: "Employee & project tracking",
    scope: ["Task listings", "Attendance", "Dashboards"],
    lede: "A complete employee management and project tracking system with task listings, attendance and dashboards.",
    colours: { g: "#B9A8E0", k: "#1D1338", p: "#F2C230", s: "#F3EFE6" },
    plates: [{ t: "phone", screen: "tasks", stage: "tilt", name: "Key screen" }, { t: "kanban", name: "Task board" }, { t: "letter", name: "Initial" }, { t: "timeline", name: "Timeline" }],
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
    type: "project", ...LUMINAR, title: "Placement Assistance App", short: "Placement App", discipline: "Consumer", kind: "Role-based platform",
    scope: ["Job postings", "Student applications", "Admin dashboards"],
    lede: "A role-based platform connecting companies, students and admins, enabling job postings, student applications and admin dashboards.",
    colours: { g: "#1F3FD8", k: "#0A1550", p: "#F3EFE6", s: "#9CC4E4" },
    plates: [{ t: "phone", screen: "jobs", stage: "front", name: "Key screen" }, { t: "venn", name: "Three roles" }, { t: "pass", name: "Student pass" }, { t: "letter", name: "Initial" }],
  },
  {
    type: "project", ...LUMINAR, title: "Social Media Application", short: "Social App", discipline: "Consumer", kind: "Flutter & Firebase",
    scope: ["Post sharing", "Likes", "Comments", "Firebase"],
    lede: "A full-featured social app with post sharing, likes and comment functionalities, built with Flutter and Firebase.",
    colours: { g: "#F2B8B0", k: "#3B1F1A", p: "A", s: "#F3EFE6" },
    plates: [{ t: "phone", screen: "feed", stage: "close", name: "Key screen" }, { t: "heart", name: "Likes" }, { t: "posts", name: "Shared posts" }, { t: "chat", name: "Comments" }],
  },
];

export const SIGNPOSTS: Signpost[] = [
  {
    type: "signpost", label: "Toolkit", title: "Flutter & Dart", short: "Toolkit", kind: "14 skills", years: "Skills", href: "#skills", action: "See my skills",
    colours: { g: "#15171C", k: "#F3EFE6", p: "#8CC5EE", s: "#D9A7A0" },
    plates: [{ t: "code", name: "Flutter & Dart" }, { t: "api", name: "REST API" }, { t: "branches", name: "Git" }, { t: "frames", name: "Figma" }],
  },
  {
    type: "signpost", label: "About", title: BRAND, short: "About", kind: "Flutter developer", years: CITY, href: "#about", action: "Read about me",
    colours: { g: "#C7A2A2", k: "#11100E", p: "#F3EFE6", s: "#7E3F3A" },
    plates: [{ t: "portrait", name: "Portrait" }, { t: "glasses", name: "The mark" }, { t: "letter", name: "Initial" }, { t: "tag", name: "Tag" }],
  },
];

/** The order of the atlas: four plates per entry, 48 plates in all. */
export const ENTRIES: Entry[] = [...PROJECTS, ...SIGNPOSTS];
export const PER = 4;
export const PLATES = ENTRIES.length * PER;

export const no = (n: number) => String(n + 1).padStart(2, "0");
/** "No. 03" for a project, "Toolkit" or "About" for a signpost. */
export const entryLabel = (i: number) => (ENTRIES[i].type === "project" ? `No. ${no(i)}` : (ENTRIES[i] as Signpost).label);
export const entryMeta = (e: Entry) => (e.type === "project" ? `${e.discipline} · ${e.years}` : e.kind);

/* ---------------------------------------------------------------- sections */

export const DISCIPLINES: { name: Project["discipline"]; show: number; text: string; services: string[] }[] = [
  { name: "Commerce", show: 0, text: "Stores built for a smooth checkout: one on a Shopify backend, one custom-built to scale.", services: ["Shopify backend", "Checkout", "Responsive design", "Performance"] },
  { name: "CRM", show: 3, text: "Lead management for sales teams, with the follow-ups, notifications and reports built in.", services: ["Lead assignment", "Follow-up automation", "WhatsApp integration", "Push notifications", "Reports"] },
  { name: "Workplace", show: 2, text: "In-house tools for attendance, leave, tasks and stock.", services: ["Attendance", "Leave management", "Task modules", "Dashboards", "Barcode tracking"] },
  { name: "Consumer", show: 7, text: "Banking, placement and social apps, built during my Flutter internship.", services: ["REST API", "Provider", "Role-based access", "Firebase"] },
];

export const SKILLS = [
  "Flutter & Dart development",
  "Mobile app development (Android/iOS)",
  "Cross-platform development",
  "REST API integration",
  "State management strategies",
  "Clean code practices",
  "Real-time communication setup",
  "Push notification implementation",
  "Knowledge of Firebase",
  "CRM app development",
  "UI/UX design principles",
  "Figma for design collaboration",
  "Version control with Git",
  "GitHub",
];

/** The moving line: the names behind the skills and the projects. */
export const TOOLS = ["Flutter", "Dart", "Android", "iOS", "REST API", "Firebase", "Provider", "Shopify", "Git", "Figma"];

/** `show`: the project whose key screen stands for the job. */
export const EXPERIENCE = [
  {
    from: "Jun 2025", to: "Present", role: "Mobile Application Developer", team: "UPC Group", place: "Dubai, UAE", show: 0,
    points: [
      "Created seamless application interfaces to improve user experience.",
      "Maintained open lines of communication with clients throughout the development process, securing customer satisfaction.",
      "Streamlined app functionality by debugging complex software issues.",
      "Developed cutting-edge mobile applications by utilising advanced coding skills.",
    ],
  },
  {
    from: "Jul 2024", to: "Jun 2025", role: "Mobile Application Developer", team: "Spiderworks Technologies Pvt Ltd", place: "Ernakulam, India", show: 3,
    points: [
      "Developed mobile applications with Flutter for diverse client projects.",
      "Collaborated with designers to create intuitive user interfaces.",
      "Assisted in troubleshooting and debugging existing applications.",
      "Participated in team meetings to evaluate project progress.",
    ],
  },
  {
    from: "Feb 2024", to: "Jul 2024", role: "Flutter Developer Intern", team: "Luminar TechnoHub", place: "Ernakulam, India", show: 7,
    points: [
      "Designed, developed and implemented firmware to support embedded product concepts.",
      "Integrated RESTful APIs to enhance app functionality.",
      "Recommended improvements to facilitate team workflow.",
    ],
  },
];
