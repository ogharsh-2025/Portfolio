import SlideShow from "@/components/slide-show";
import { SKILLS } from "./constants";
import type { ReactNode } from "react";

const technologies: Record<string, string> = {
  html5: "HTML5",
  css: "CSS3",
  js: "JavaScript",
  react: "React",
  nextjs: "Next.js",
  fastapi: "FastAPI",
  python: "Python",
  postgres: "PostgreSQL",
  sqlite: "SQLite",
  docker: "Docker",
  typescript: "TypeScript",
  redis: "Redis",
  vite: "Vite",
  "tailwind-css": "Tailwind CSS",
  flask: "Flask",
  tensorflow: "TensorFlow",
};
function dock(items: string[]) {
  return items.map((key) => {
    const title = technologies[key];
    const url = SKILLS[key]?.icon ?? "/assets/logos/" + key + "-mono.svg";
    return {
      title,
      icon: (
        <span
          aria-label={title}
          role="img"
          className="block bg-current"
          style={{
            width: "1em",
            height: "1em",
            mask: "url(" + url + ") center / contain no-repeat",
          }}
        />
      ),
    };
  });
}
type Entry = {
  id: string;
  title: string;
  category: string;
  byline: string;
  description: string;
  features: string;
  tools: string;
  frontend: string[];
  backend: string[];
  github?: string;
  live?: string;
  gallery?: string[];
};
export type Project = Entry & {
  src: string;
  screenshots: string[];
  skills: {
    frontend: ReturnType<typeof dock>;
    backend: ReturnType<typeof dock>;
  };
  content: ReactNode;
};
const entries: Entry[] = [
  {
    id: "krishi",
    title: "Krishi Drishti",
    category: "AI / Agriculture",
    byline: "Final-year project · Team of five · In development",
    description:
      "A crop health assistant for farmers who need to decide what to do after spotting a problem in the field.",
    features:
      "We’re designing a workflow that starts with a crop photo and combines disease detection with soil and weather data. Planned features include fertiliser and pesticide guidance, multilingual voice support and an expense tracker.",
    tools:
      "Next.js, React, Tailwind CSS, Three.js, Leaflet, Python, FastAPI, PostgreSQL with PostGIS, TensorFlow, Scikit-learn, faster-whisper, gTTS, Redis and Docker.",
    frontend: ["nextjs", "react", "tailwind-css"],
    backend: ["python", "fastapi", "postgres", "tensorflow"],
  },
  {
    id: "transphere",
    github: "https://github.com/ogharsh-2025/Transphere-AI",
    live: "https://transphere-ai.vercel.app/",
    title: "Transphere AI",
    category: "AI / FinTech",
    byline: "2026 · Solo developer",
    description:
      "An expense tracker that brings personal transactions and shared costs into one view.",
    features:
      "I built a dashboard for recording expenses, reviewing spending patterns and tracking who owes what after a group event. AI-generated insights help users review their transaction history.",
    tools:
      "React, TypeScript, Vite, Tailwind CSS, Python, FastAPI, Celery, PostgreSQL with a SQLite fallback, Redis, JWT, ReportLab and Docker.",
    frontend: ["react", "typescript", "vite", "tailwind-css"],
    backend: ["python", "fastapi", "postgres", "redis"],
  },
  {
    id: "futurepath",
    github: "https://github.com/ogharsh-2025/FuturePath-AI",
    live: "https://future-path-ai-iota.vercel.app/#login",
    title: "Future Path AI",
    category: "AI / Career guidance",
    byline: "2025 · Solo developer",
    description:
      "A career guidance dashboard that compares a student’s résumé with a target role.",
    features:
      "I brought résumé analysis, skill evaluation and personalised learning guidance into a single workflow. Students can explore the skills a job calls for and decide what to learn next.",
    tools:
      "HTML, CSS, JavaScript, Python, FastAPI, SQLAlchemy, PostgreSQL, Sentence Transformers, JWT and Docker.",
    frontend: ["html5", "css", "js"],
    backend: ["python", "fastapi", "postgres", "docker"],
  },
  {
    id: "scriptify",
    github: "https://github.com/ogharsh-2025/Scriptify-AI",
    live: "https://scriptify-ai-one.vercel.app",
    title: "Scriptify AI",
    category: "AI / Language",
    byline: "2025 · Solo developer",
    description:
      "A multilingual translator for reading text written in an unfamiliar script.",
    features:
      "I added image upload, camera capture and voice input alongside typed text. Users can extract text with OCR, choose a language and listen to or export the result.",
    tools:
      "HTML, CSS, JavaScript, Chart.js, jsPDF, Python, Flask, SQLite, Google Translator via deep-translator, Tesseract OCR, OpenCV, SpeechRecognition and gTTS.",
    frontend: ["html5", "css", "js"],
    backend: ["python", "flask", "sqlite"],
  },
  {
    id: "tasks",
    github: "https://github.com/ogharsh-2025/Task-Manager",
    live: "https://task-manager-iota-rose-44.vercel.app",
    title: "Task Management System",
    category: "Productivity",
    byline: "2025 · Solo developer",
    description:
      "A task manager for organising daily work and tracking progress.",
    features:
      "I built a dashboard to prioritise tasks, check off finished work and review progress over time. The screenshot shows how the interface reports unavailable task data.",
    tools:
      "HTML, CSS, JavaScript, Chart.js, Python, FastAPI, SQLAlchemy, Alembic, Pydantic, Docker and PostgreSQL.",
    frontend: ["html5", "css", "js"],
    backend: ["python", "fastapi", "postgres", "docker"],
  },
];
const projects: Project[] = entries.map((item) => {
  const src = "/assets/projects-screenshots/" + item.id + ".png";
  const screenshots = [src, ...(item.gallery ?? [])];
  return {
    ...item,
    src,
    screenshots,
    skills: { frontend: dock(item.frontend), backend: dock(item.backend) },
    content: (
      <div className="space-y-5 pb-5">
        <p className="text-sm text-muted-foreground">{item.byline}</p>
        <p className="text-xl md:text-2xl">{item.description}</p>
        <p className="leading-relaxed">{item.features}</p>
        <SlideShow images={screenshots} />
        <h3 className="text-lg">Technology</h3>
        <p className="text-muted-foreground">{item.tools}</p>
      </div>
    ),
  };
});
export default projects;
