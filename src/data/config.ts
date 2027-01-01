export const config = {
  author: "Harsh Awasthi",
  title: "Harsh Awasthi | AI/ML Engineer",
  tagline: "AI/ML Engineer",
  email: "awasthiharsh737@gmail.com",
  site: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
      : "")
  ).replace(/\/$/, ""),
  description: {
    long: "Harsh Awasthi is an AI/ML engineer and final-year computer science student in Lucknow, India. Explore his work in crop health, language technology, career guidance and finance.",
    short:
      "AI and machine learning projects by Harsh Awasthi, from multilingual translation to crop health.",
  },
  keywords: [
    "Harsh Awasthi",
    "AI/ML engineer",
    "Lucknow",
    "Python",
    "Generative AI",
    "RAG",
    "Krishi Drishti",
    "FastAPI",
  ],
  githubUsername: "ogharsh-2025",
  githubRepo: "",
  social: {
    github: "https://github.com/ogharsh-2025",
    linkedin: "https://www.linkedin.com/in/harsh-awasthi-117411297/",
    twitter: "https://x.com/AverageboyHarsh",
    instagram: "https://www.instagram.com/averageboyharsh/",
    leetcode: "https://leetcode.com/u/itz_harsh2005/",
  },
};
