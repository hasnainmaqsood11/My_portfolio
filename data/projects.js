// ============================================================
//  Every project on the site. To add one, copy a block, give it
//  a new id, and put its screenshots in public/images/projects
//  as  name.webp (1280px wide) and name-640.webp (640px wide).
//
//  selected : true  -> large card in "Selected Projects"
//             false -> row in the archive under it
//  accent   : the colour of the project, used for the light in its panel
//  live     : full URL, or "" when there is no public site
//  repo     : full URL, or "" when the repository is private
//  Skill counts, the chart and the live total are worked out from here.
// ============================================================

const GH = "https://github.com/hasnainmaqsood11/";

export const categories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI Projects" },
  { id: "web", label: "Web Applications" },
  { id: "games", label: "Games" },
  { id: "tools", label: "Tools" },
];

export const projects = [
  {
    id: "kaamai",
    accent: "#ff9a3d",
    name: "KaamAI",
    selected: true,
    featured: true,
    category: ["ai", "web", "tools"],
    summary:
      "An AI-powered productivity workspace that brings chat, writing, PDF and social media tools together, in English, Urdu and Roman Urdu.",
    images: [
      { file: "kaamai", alt: "KaamAI dashboard with plan, wallet and quick actions" },
      { file: "kaamai-chat", alt: "KaamAI chat explaining compound interest with a table" },
      { file: "kaamai-biz", alt: "KaamAI invoice maker with items and totals" },
    ],
    live: "https://kaamai.hasnainmaqsood.online",
    repo: "",
    stack: ["Python", "Flask", "JavaScript", "LLM APIs", "Docker", "PWA"],
    points: [
      "AI chat with saved conversations and answers that stream in live",
      "Writer templates for proposals, emails, CVs and blog articles",
      "PDF Assistant that turns documents into summaries and study notes",
      "Business tools for invoices, customers, income and expenses",
      "Plans paid in rupees through Easypaisa, JazzCash or bank transfer",
      "Exports to PDF with proper Urdu text, and installs as an app",
    ],
  },
  {
    id: "slotify",
    accent: "#7468ff",
    name: "Slotify",
    selected: true,
    category: ["web"],
    summary:
      "A meeting scheduler with a clean booking page. Share one link and guests pick a free time in their own time zone.",
    images: [
      { file: "slotify-home", alt: "Slotify landing page above a booking calendar" },
      { file: "slotify", alt: "Slotify booking page with calendar and open times" },
      { file: "slotify-dash", alt: "Slotify dashboard listing three event types" },
    ],
    live: "https://slotify-sandy.vercel.app",
    repo: "",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    points: [
      "Hosts set weekly hours once and share a single booking link",
      "Google Calendar sync with a Meet link for every booking",
      "Double-booking protection checked again on the server",
      "Email confirmations, reminders, rescheduling and cancellation",
      "Custom questions on the booking form",
    ],
  },
  {
    id: "maktab",
    accent: "#4a7bff",
    name: "Maktab",
    selected: true,
    category: ["web"],
    summary:
      "A school management platform covering admissions, fees, attendance and result cards, with separate logins for the office, teachers and students.",
    images: [
      { file: "maktab", alt: "Maktab home page with the school office portal preview" },
      { file: "maktab-test", alt: "Maktab sample admission test for Class 9" },
    ],
    live: "https://maktab.hasnainmaqsood.online",
    repo: "",
    stack: ["Python", "FastAPI", "PostgreSQL", "JavaScript"],
    points: [
      "Three portals behind one login page, each with its own access",
      "Monthly fees, part payments, printed slips and a list of who owes",
      "Attendance by day, with a WhatsApp message ready for absent students",
      "Marks, grades and result cards that print or save as PDF",
      "Admission tests on a phone, with AI drafting questions from notes",
    ],
  },
  {
    id: "toolbox",
    accent: "#36b6ff",
    name: "Toolbox",
    selected: true,
    category: ["tools", "web"],
    summary:
      "Ten everyday tools for developers, documents and links in one free workspace. No account needed.",
    images: [
      { file: "toolbox", alt: "Toolbox landing page with the headline Ship faster" },
      { file: "toolbox-dev", alt: "Toolbox developer tools with the JSON formatter open" },
    ],
    live: "https://toolbox.hasnainmaqsood.online",
    repo: "",
    stack: ["Node.js", "JavaScript", "Redis"],
    points: [
      "JSON, Base64, JWT, hash, UUID and timestamp utilities",
      "PDF merge, split, compress and convert, all inside the browser",
      "SEO checker, invoice maker and social image generator",
      "Short links with custom aliases and QR codes",
      "Password generator, image compressor and calculators",
    ],
  },
  {
    id: "flappy",
    accent: "#ffc947",
    name: "Flappy Sky",
    selected: true,
    category: ["games"],
    summary:
      "An arcade browser game with rising levels, medals and a local leaderboard. It plays offline and has an Android build.",
    images: [
      { file: "flappy-home", alt: "Flappy Sky start screen with pipes and three birds" },
      { file: "flappy", alt: "Flappy Sky menu with personal best and pilot name" },
    ],
    live: "https://flappybird.hasnainmaqsood.online",
    repo: GH + "flappy_bird",
    stack: ["JavaScript", "HTML5 Canvas", "Web Audio", "PWA"],
    points: [
      "Physics that feel the same on 60 Hz and 144 Hz screens",
      "Pipes speed up, tighten and start to move every 10 points",
      "Bronze, silver, gold and platinum medals",
      "Keyboard, mouse and touch controls",
      "Sounds generated in the browser, with no audio files",
    ],
  },
  {
    id: "piano",
    accent: "#b26bff",
    name: "Piano Tiles",
    selected: true,
    category: ["games"],
    summary:
      "A neon rhythm game for the web and Android, built from one codebase with responsive controls and smooth animation.",
    images: [
      { file: "piano", alt: "Piano Tiles start screen with glowing piano keys" },
      { file: "piano-intro", alt: "Piano Tiles opening animation over a keyboard" },
    ],
    live: "https://piano-tiles-theta.vercel.app",
    repo: GH + "piano_tiles",
    stack: ["React", "TypeScript", "HTML5 Canvas", "Web Audio", "Capacitor"],
    points: [
      "Game drawn on an HTML5 canvas with sound from Web Audio",
      "Web and Android versions share the same React codebase",
      "Automated tests for the game rules, progress and audio",
      "Android releases built and signed through GitHub",
    ],
  },

  // ---------- Archive ----------
  {
    id: "repomind",
    name: "RepoMind",
    category: ["ai", "web"],
    summary: "AI-assisted maintenance and pull request reviews for GitHub repositories.",
    images: [
      { file: "repomind-land", alt: "RepoMind landing page" },
      { file: "repomind", alt: "RepoMind workspace overview" },
    ],
    live: "",
    repo: "",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Redis", "LLM APIs", "Docker"],
    points: [
      "Static analysis with AI triage of the findings",
      "Pull request reviews with test and patch suggestions",
      "Technical debt tracked over time for each repository",
      "Tests run in an isolated sandbox",
    ],
  },
  {
    id: "neurocore",
    name: "NeuroCore AI",
    category: ["ai"],
    summary: "Design, train and explain neural networks in the browser, written from scratch.",
    images: [
      { file: "neural", alt: "NeuroCore AI overview with a network diagram" },
      { file: "neural-train", alt: "NeuroCore AI training studio with loss and accuracy charts" },
    ],
    live: "",
    repo: GH + "Neural_network",
    stack: ["Python", "NumPy", "JavaScript", "Machine Learning"],
    points: [
      "A multi-layer perceptron written twice, in NumPy and in plain JavaScript",
      "No TensorFlow or PyTorch, and no server",
      "Dashboard to train, evaluate and explain models",
    ],
  },
  {
    id: "harry",
    name: "HARRY agent",
    category: ["ai"],
    summary: "A WhatsApp assistant that watches my university LMS and tells me what's due.",
    images: [],
    live: "",
    repo: GH + "Whatsapp_ai_agent",
    stack: ["Python", "Playwright"],
    points: [
      "Replies on WhatsApp about deadlines, quizzes and overdue work",
      "Sends the actual assignment files on request",
      "Understands English and Roman Urdu",
    ],
  },
  {
    id: "makelink",
    name: "MakeLink",
    category: ["tools", "web"],
    summary: "A free URL shortener with QR codes and click counts. No sign-up.",
    images: [{ file: "makelink", alt: "MakeLink home page with a shortened link" }],
    live: "",
    repo: GH + "URL_SHORTNER",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    points: [
      "Custom aliases and a QR code for every link",
      "Recent links with click counts",
      "Rate limiting and strict URL checks",
    ],
  },
  {
    id: "takeaudio",
    name: "TakeAudio",
    category: ["tools"],
    summary: "Converts a pasted video link to MP3 or MP4, with title and cover art.",
    images: [{ file: "takeaudio", alt: "TakeAudio home page with the link box" }],
    live: "",
    repo: GH + "yt_to_mp3",
    stack: ["Python", "FastAPI", "JavaScript", "Docker", "PWA"],
    points: ["Song title, artist and cover art saved inside the file", "Installs on a phone as an app"],
  },
  {
    id: "todo",
    name: "Todo App",
    category: ["web"],
    summary: "Todos with accounts, where every user only sees their own list.",
    images: [],
    live: "",
    repo: GH + "Todo_app",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    points: ["Sign up, log in and password reset", "Row-level security in the database", "Due dates and filters"],
  },
  {
    id: "natija",
    name: "Natija",
    category: ["web"],
    summary: "Fetches a student's board result and shows it as a clean, printable card.",
    images: [
      { file: "natija", alt: "Natija result card with sample data" },
      { file: "natija-home", alt: "Natija search form" },
    ],
    live: "",
    repo: "",
    stack: ["PHP", "JavaScript"],
    points: ["SSC and HSSC results", "Printable PDF result card", "A learning project, not affiliated with any board"],
  },
  {
    id: "synergy",
    name: "Synergy Portal",
    category: ["web"],
    summary: "A student portal prototype for attendance, exams, grades and timetable.",
    images: [{ file: "synergy", alt: "Synergy Portal sign-in page" }],
    live: "",
    repo: "",
    stack: ["Python", "Flask", "JavaScript"],
    points: ["Sign-in with a verification code", "Tokens stay on the server", "Unofficial prototype, with tests"],
  },
  {
    id: "musfirah",
    name: "Musfirah Academy",
    category: ["web"],
    summary: "A website for an online Quran academy teaching Tajweed from home.",
    images: [{ file: "musfirah", alt: "Musfirah Academy home page with an open book" }],
    live: "",
    repo: "",
    stack: ["JavaScript", "HTML & CSS"],
    points: ["Courses, fees and FAQ sections", "Free trial booking"],
  },
  {
    id: "vmsim",
    name: "Virtual Memory Simulator",
    category: ["tools"],
    summary: "Watch pages move between disk and RAM with FIFO, LRU and Optimal.",
    images: [{ file: "vmsim", alt: "Virtual Memory Simulator welcome page" }],
    live: "",
    repo: GH + "virtual_memory_simulator",
    stack: ["JavaScript", "HTML & CSS"],
    points: [
      "Step through every hit and page fault",
      "Compare which algorithm faults least on your input",
      "Built with my classmate Ahmad",
    ],
  },
  {
    id: "labs",
    name: "C++ lab work",
    category: [],
    summary: "University labs covering searching, sorting and programming fundamentals.",
    images: [],
    live: "",
    repo: "",
    stack: ["C++"],
    points: ["Linear search and bubble sort", "Student records and grade calculation", "String and number problems"],
  },
];

export const selectedProjects = projects.filter((p) => p.selected);
export const archivedProjects = projects.filter((p) => !p.selected);
export const liveProjects = projects.filter((p) => p.live);

/** Every technology used, most used first. */
export const allSkills = () => topSkills(Infinity).map((s) => s.skill);

export const countSkill = (skill) => projects.filter((p) => p.stack.includes(skill)).length;

/** The most-used technologies across all projects, largest first. */
export const topSkills = (n = 8) => {
  const counts = new Map();
  projects.forEach((p) => p.stack.forEach((s) => counts.set(s, (counts.get(s) || 0) + 1)));
  return [...counts]
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill))
    .slice(0, n);
};
