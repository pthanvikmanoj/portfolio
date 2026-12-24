export const NAME = "Parsaboina Thanvik Manoj";
export const SHORT_NAME = "Thanvik Manoj";
export const EMAIL = "parsaboinathanvikmanoj24@gmail.com";
export const PHONE = "-";
export const LINKEDIN = "https://www.linkedin.com/in/thanvik-manoj-parsaboina";
export const GITHUB = "https://github.com/pthanvikmanoj";
export const LOCATION = "Jaggaram, Aswapuram";
export const PORTRAIT_URL = "/thanvik_portrait.jpg";
export const CERTIFICATE_URL =
  "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997971797";

export const roles = [
  "Java Backend Developer",
  "Spring Boot Engineer",
  "AI Explorer",
  "Overthinker",
] as const;

export const loaderPills = [
  { label: "Thanvik Manoj", tone: "bg-ink text-ink-foreground" },
  { label: "Java", tone: "bg-door-navy text-ink-foreground" },
  { label: "Spring Boot", tone: "bg-door-plum text-ink-foreground" },
  { label: "MySQL", tone: "bg-door-sage text-ink-foreground" },
  { label: "REST APIs", tone: "bg-door-rust text-ink-foreground" },
  { label: "Team Leadership", tone: "bg-door-blush text-ink" },
] as const;

export type Door = {
  id: string;
  plaque: [string, string];
  color: string;
  lightText: boolean;
  kicker: string;
  title: string;
  body: string;
  chips: string[];
  facts?: { label: string; value: string }[];
  link?: { href: string; label: string };
};

export const doors: Door[] = [
  {
    id: "java-ai-bot",
    plaque: ["Java", "AI Bot"],
    color: "var(--door-navy)",
    lightText: true,
    kicker: "Project · 2026 · Conversational AI",
    title: "Java AI Bot",
    body: "A Java chatbot that understands FAQ questions in natural language and replies instantly.",
    chips: ["Java", "Spring Boot", "MySQL", "HTML", "AI Tools"],
  },
  {
    id: "hotel-reservation",
    plaque: ["Hotel", "Reservation"],
    color: "var(--door-plum)",
    lightText: true,
    kicker: "Project · 2026 · Booking Platform",
    title: "Hotel Reservation System",
    body: "Book rooms in a few clicks while admins manage rooms and availability from one place.",
    chips: ["Java", "Spring Boot", "MySQL", "HTML", "AI Tools"],
  },
  {
    id: "skills",
    plaque: ["Skills", "& Tools"],
    color: "var(--door-sage)",
    lightText: true,
    kicker: "Expertise",
    title: "The tools I shape ideas with.",
    body: "Clean, dependable server code with Java, Spring Boot and MySQL.",
    chips: ["HTML", "XML", "C", "Electrical", "Computer Knowledge", "MS Office"],
    facts: [
      { label: "Core language", value: "Java" },
      { label: "Framework", value: "Spring" },
      { label: "REST services", value: "Spring Boot" },
      { label: "Relational data", value: "MySQL" },
    ],
  },
  {
    id:"personal-portfolio",
    plaque:["Personal", "Portfolio"],
    color:"var(--door-violet)",
    lightText:true,
    kicker:"Portfolio-2026-November",
    title:"Personal Portfolio",
    body:"A personal portfolio website to showcase my skills, projects, and achievements.These portfolio is Developed using the AI Tools.",
    chips:["HTML","CSS","JavaScript","TypeScript","React"],
    facts:[
      {label:"Frontend Framework",value:"React"},
      {label:"Styling",value:"CSS Modules"},
      {label:"Hosting",value:"Vercel"},
      {label:"Tools Used",value:"Lovable,Claude,GitHub,Git,CloudFlare,VSCode"}
    ],
    link:{href:"https://portfolio.pthanvikmanoj.workers.dev/#top",label:"View Portfolio"},
    
  },
  {
    id: "awards",
    plaque: ["Awards", "& Certs"],
    color: "var(--door-rust)",
    lightText: true,
    kicker: "Award · 2024",
    title: "1st Prize — Crowd Detection",
    body: "Mini project that detects crowd density.",
    chips: ["Team Leadership", "English", "Telugu", "Hindi"],
    facts: [
      { label: "Certification · 25 Jan 2026", value: "Be10X AI Tools" },
      { label: "What it covers", value: "Using AI tools effectively for real requirements" },
    ],
    link: { href: CERTIFICATE_URL, label: "View certificate" },
  },
];

export const story = [
  {
    year: "2026",
    when: "25 Jan 2026",
    title: "Be10X AI Tools",
    where: "Certification",
    points: ["Using AI tools effectively for real requirements."],
  },
  {
    year: "2024",
    when: "2024 — 2028",
    title: "B.Tech",
    where: "Abdul Kalam Institute of Technological & Science, Kothagudem",
    points: ["Affiliated to Jawaharlal Nehru Technological University Hyderabad (JNTUH).", "Currently pursuing."],
  },
  {
    year: "2024",
    when: "Award · 2024",
    title: "1st Prize — Crowd Detection",
    where: "Mini project",
    points: ["A mini project that detects crowd density."],
  },
  {
    year: "2022",
    when: "2022 — 2024",
    title: "Intermediate (12th)",
    where: "KLR Junior College, Palvancha",
    points: ["Telangana State Board of Intermediate Education (TSBIE)."],
  },
  {
    year: "2012",
    when: "2012 — 2022",
    title: "Matriculation (10th)",
    where: "Atomic Energy Central School, Manuguru",
    points: ["Central Board of Secondary Education (CBSE)."],
  },
] as const;