// Scripted answers for the "Ask about my work" assistant.
// `keys` are matched against the question, `projects` are shown as buttons.
import { liveProjects, projects } from "./projects";
import { site } from "./site";

export const suggestions = [
  "Show me your projects",
  "What AI have you built?",
  "What's your tech stack?",
  "How can I hire you?",
];

export const greeting =
  "Assalam o Alaikum! I can answer questions about Hasnain's projects, skills and studies. These are prepared answers, not a live AI.";

const answers = [
  {
    keys: ["who", "about", "yourself", "introduce", "kon", "kaun"],
    text: `Hasnain Maqsood is a BS Software Engineering student at ${site.university}, in his ${site.semester} semester. He builds full-stack products and is focused on AI and machine learning.`,
  },
  {
    keys: ["project", "built", "build", "portfolio", "made", "banaya", "kaam ", "live"],
    text: `He has shipped ${site.projectsShipped}+ projects, and ${liveProjects.length} of them are live right now.`,
    projects: ["kaamai", "slotify", "maktab", "toolbox"],
  },
  {
    keys: ["kaamai", "workspace", "chatgpt"],
    text: "KaamAI is an AI workspace with chat, a writer, a PDF assistant and business tools. It works in English, Urdu and Roman Urdu. Built with Python and Flask.",
    projects: ["kaamai"],
  },
  {
    keys: ["slotify", "schedul", "calendar", "booking", "meeting"],
    text: "Slotify is a meeting scheduler. Hosts share one link and guests book in their own time zone. Built with Next.js, TypeScript and PostgreSQL.",
    projects: ["slotify"],
  },
  {
    keys: ["maktab", "school"],
    text: "Maktab runs a whole school from one place: admissions, fees, attendance, marks and result cards. Built with Python, FastAPI and PostgreSQL.",
    projects: ["maktab"],
  },
  {
    keys: ["skill", "stack", "tech", "language", "know", "aata"],
    text: "Python, JavaScript, React, Next.js, Node.js, Flask and Flutter, with MySQL, PostgreSQL and Redis for data. The chart in the Skills section counts them from real projects.",
  },
  {
    keys: [" ai ", " ai?", "what ai", "ai have", "your ai", "llm", "machine learning", "neural", "intelligence", " ml "],
    text: "KaamAI runs on LLM APIs, RepoMind reviews GitHub repositories with AI, and NeuroCore AI is a neural network written from scratch.",
    projects: ["kaamai", "repomind", "neurocore"],
  },
  {
    keys: ["hire", "contact", "freelance", "price", "rate", "available", "job", "intern", "rabta", "email"],
    text: `He's open to opportunities. Email ${site.email}, or use the form in the Contact section.`,
    contact: true,
  },
  {
    keys: ["game", "flappy", "piano", "play"],
    text: "Two games you can play in the browser: Flappy Sky and Piano Tiles. Both also have Android builds.",
    projects: ["flappy", "piano"],
  },
  {
    keys: ["bot", "automation", "lms", "agent"],
    text: "The HARRY agent watches the university LMS and answers on WhatsApp about what's due.",
    projects: ["harry"],
  },
  {
    keys: ["where", "from", "location", "city", "pakistan", "nowshera"],
    text: `He's based in ${site.location}, and speaks Pashto, Urdu and English.`,
  },
  {
    keys: ["study", "university", "semester", "student", "degree", "education", "cgpa", "gpa"],
    text: `${site.degree} at ${site.university}, currently in the ${site.semester} semester with a CGPA of 3.86/4.00.`,
  },
  {
    keys: ["github", "code", "repo", "source"],
    text: `The code he has made public is at github.com/${site.githubHandle}.`,
    projects: ["flappy", "piano", "neurocore"],
  },
  { keys: ["hi ", "hello", "salam", "hey", "aoa"], text: "Wa Alaikum Assalam! Ask about projects, skills or how to get in touch." },
];

const fallback = {
  text: "I only know about Hasnain's work. Try asking about his projects, skills, studies or how to contact him.",
};

export function answer(question) {
  const q = ` ${question.toLowerCase()} `;
  let best = fallback;
  let score = 0;
  for (const entry of answers) {
    const s = entry.keys.reduce((sum, k) => sum + (q.includes(k) ? k.length : 0), 0);
    if (s > score) {
      score = s;
      best = entry;
    }
  }
  return { ...best, projects: (best.projects || []).map((id) => projects.find((p) => p.id === id)) };
}
