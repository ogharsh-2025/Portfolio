const keys = [
  ["python", "Python", "#2677bc", "From a notebook to a working API."],
  ["pytorch", "PyTorch", "#ee462d", "Neural networks, one tensor at a time."],
  ["scikitlearn", "Scikit-learn", "#f58c14", "Build a baseline and test it."],
  ["xgboost", "XGBoost", "#12a36e", "Small trees that learn from mistakes."],
  ["pandas", "Pandas", "#6845bc", "Clean, join and explore tables."],
  ["numpy", "NumPy", "#168bb2", "Array math without the loops."],
  ["llm", "LLMs", "#7c56e9", "Turn a prompt into a conversation."],
  ["rag", "RAG", "#00a5ac", "Look up the evidence before answering."],
  ["langchain", "LangChain", "#16785c", "Connect models, prompts and tools."],
  ["faiss", "FAISS", "#3373db", "Find nearby vectors in an index."],
  ["fastapi", "FastAPI", "#009786", "Give a Python model an endpoint."],
  ["sql", "SQL", "#ee7344", "Ask precise questions of a database."],
  ["html5", "HTML5", "#e54c26", "The structure behind every screen."],
  ["css", "CSS3", "#2773e6", "Make the layout fit the device."],
  ["js", "JavaScript", "#df9a0b", "Add behavior to the browser."],
  ["react", "React", "#00a9ca", "Build interfaces from components."],
  ["nextjs", "Next.js", "#333337", "Bring React to the server."],
  ["java", "Java", "#df5b36", "Objects, interfaces and algorithms."],
  ["c", "C", "#5b72be", "Get close to memory and pointers."],
  ["mysql", "MySQL", "#057da4", "Keep related data in sync."],
  ["postgres", "PostgreSQL", "#3466b2", "Relational data and spatial queries."],
  ["aws", "AWS", "#f79108", "Run applications in the cloud."],
  ["git", "Git", "#f04a2a", "A history of small decisions."],
  ["github", "GitHub", "#34303d", "Review changes and build together."],
] as const;
export type SkillNames = (typeof keys)[number][0];
export type Skill = {
  id: number;
  name: string;
  label: string;
  color: string;
  shortDescription: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};
export const SKILLS: Record<string, Skill> = Object.fromEntries(
  keys.map(([name, label, color, shortDescription], index) => [
    name,
    {
      id: index + 1,
      name,
      label,
      color,
      shortDescription,
      icon: "/assets/keyboard/logos/" + name + ".svg",
    },
  ]),
);
export const EXPERIENCE = [
  {
    id: 1,
    title: "Intern",
    company: "HCLTech",
    logo: "hcltech",
    periods: [{ start: "", end: "Present" }],
    description: [],
    skills: [],
  },
  {
    id: 4,
    title: "Tech Lead",
    company: "Abhikalp · BBDNIIT, Lucknow",
    logo: "abhikalp",
    periods: [{ start: "May 2026", end: "May 2027" }],
    description: [
      "I lead technical work at Abhikalp, building practical skills in both technology and management.",
    ],
    skills: ["Technical Leadership", "Management"],
  },
  {
    id: 2,
    title: "Summer Intern, AI & Data Science",
    company: "GRASTech · Lucknow",
    logo: "grastech",
    periods: [{ start: "May 2026", end: "Aug 2026" }],
    description: [
      "Applied machine learning and data analysis to practical projects using Python, Pandas, NumPy and Scikit-learn.",
    ],
    skills: ["python", "pandas", "numpy", "scikitlearn"],
  },
  {
    id: 5,
    title: "Event Head",
    company: "GeeksforGeeks Student Chapter · BBDNIIT, Lucknow",
    logo: "geeksforgeeks",
    periods: [{ start: "May 2025", end: "May 2026" }],
    description: [
      "I planned and ran chapter events, gaining hands-on experience managing both events and the team.",
    ],
    skills: ["Event Management", "Team Management"],
  },
  {
    id: 3,
    title: "Data Analytics Virtual Intern",
    company: "Deloitte · Remote",
    logo: "deloitte",
    periods: [{ start: "May 2025", end: "Sep 2025" }],
    description: [
      "Analysed business data for patterns and presented findings to support decisions as part of a virtual programme.",
    ],
    skills: ["Excel", "Tableau", "sql"],
  },
];
export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
