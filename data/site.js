// ============================================================
//  Personal details. Edit this file and the whole site updates.
//  Projects live in data/projects.js
// ============================================================

export const site = {
  name: "Hasnain Maqsood",
  title: "Software Engineering Student | Full-Stack Developer | AI Enthusiast",
  url: "https://www.hasnainmaqsood.online",
  metaTitle: "Hasnain Maqsood | Software Engineer & Full-Stack Developer",
  metaDescription:
    "Portfolio of Hasnain Maqsood, a Software Engineering student and Full-Stack Developer passionate about AI, machine learning, modern web development, and building digital products.",

  email: "khanhussnain532@gmail.com",
  github: "https://github.com/hasnainmaqsood11",
  githubHandle: "hasnainmaqsood11",
  instagram: "https://instagram.com/harr.y_x11",
  whatsapp: "923350157649", // country code, no plus sign. Set to "" to hide WhatsApp everywhere.
  location: "Nowshera, KPK, Pakistan",

  // Put a file such as "/hasnain-maqsood-cv.pdf" in public/ and write its path here.
  // The Download CV button appears by itself once this is filled in.
  cv: "",

  availability: "Open to Opportunities",
  roles: [
    "Software Engineering Student",
    "Full-Stack Developer",
    "AI & ML Enthusiast",
    "Creative Software Developer",
  ],
  intro:
    "I build intelligent, scalable, and user-focused digital experiences using modern web technologies and artificial intelligence.",

  university: "Abasyn University, Peshawar",
  degree: "BS Software Engineering",
  semester: "5th",
  cgpa: 3.86,
  cgpaMax: 4,
  projectsShipped: 15, // shown as "15+"
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const about = [
  "I'm a BS Software Engineering student at Abasyn University, Peshawar, with a passion for software development and practical digital products.",
  "Most of my work is full-stack: the interface, the API behind it, the database and the deployment. I care about how a product feels as much as how it runs, so clear layouts and modern UI/UX get the same attention as the code.",
  "Artificial intelligence and machine learning are where I'm heading. I already put AI to work in practical products, and I keep studying natural language processing, computer vision and human-computer interaction alongside a 3.86 CGPA.",
];

export const interests = [
  "Machine Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Human-Computer Interaction",
  "Full-Stack Development",
  "Artificial Intelligence",
];

// `icon` is a file in public/icons, or a name from components/Icon.jsx for `line`.
// `invert` turns a black logo white on the dark background, `light` lifts a dark blue one.
export const skillGroups = [
  {
    id: "frontend",
    name: "Frontend",
    note: "Interfaces that stay fast and clear on any screen.",
    skills: [
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs", invert: true },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    note: "APIs, accounts and the logic behind the screen.",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Flask", icon: "flask", invert: true },
    ],
  },
  {
    id: "mobile",
    name: "Mobile Development",
    note: "One codebase for phones.",
    skills: [{ name: "Flutter", icon: "flutter" }],
  },
  {
    id: "databases",
    name: "Databases",
    note: "Relational data, plus Redis for fast lookups.",
    skills: [
      { name: "MySQL", icon: "mysql", light: true },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    id: "ai",
    name: "AI & Research Interests",
    note: "The areas I'm reading about and experimenting in.",
    skills: [
      { name: "Machine Learning", line: "network" },
      { name: "NLP", line: "language" },
      { name: "Computer Vision", line: "vision" },
      { name: "HCI", line: "pointer" },
    ],
  },
];

export const education = [
  {
    title: "BS Software Engineering",
    place: "Abasyn University, Peshawar",
    when: "2024–2028 (Expected)",
    detail: "Currently in 5th Semester",
    score: { label: "CGPA", value: 3.86, max: 4, text: "3.86/4.00" },
    current: true,
  },
  {
    title: "FSc Computer Science",
    place: "Concordia College, Nowshera",
    score: { label: "Marks", value: 815, max: 1100, text: "815/1100" },
  },
  {
    title: "Matric Computer Science",
    place: "Quaid-e-Azam Public School, Nowshera",
    score: { label: "Marks", value: 980, max: 1100, text: "980/1100" },
  },
];

export const languages = [
  { name: "Pashto", native: "پښتو", lang: "ps" },
  { name: "Urdu", native: "اردو", lang: "ur" },
  { name: "English", native: "Aa", lang: "en" },
];
