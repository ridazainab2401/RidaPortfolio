const config = {
  title: "Rida Zainab | Full-Stack & AI Developer",
  description: {
    long: "Rida Zainab is a Software Engineering student at NUST building full-stack applications, AI integrations, and automated workflows. Explore Nexus, SwiftStream, AI Interview Coach, AI Navigator, and Bill Reader.",
    short: "Full-stack applications, AI experiences, and workflow automation by Rida Zainab.",
  },
  keywords: ["Rida Zainab", "portfolio", "full-stack developer", "AI application developer", "NUST", "React", "Next.js", "TypeScript", "Python", "n8n", "SwiftStream", "AI Navigator", "Nexus", "AI Interview Coach"],
  author: "Rida Zainab",
  tagline: "Full-Stack & AI Developer",
  bio: "I build web applications that solve everyday problems — from tools that explain electricity bills to platforms that help people prepare for interviews. My work brings together full-stack development, AI, and cloud infrastructure.",
  education: "BS Software Engineering · NUST · 2023–2027",
  location: "Islamabad, Pakistan",
  email: "rzainab.bese23seecs@seecs.edu.pk",
  site: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  githubUsername: "ridazainab2401",
  githubRepo: "",
  resume: "/Rida_Zainab_Resume.pdf",
  get ogImg() { return this.site + "/opengraph-image"; },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/rida-zainab-642134291/",
    github: "https://github.com/ridazainab2401",
  },
};
export { config };
