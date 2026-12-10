import type { ReactNode } from "react";
import { SKILLS, SkillNames } from "./constants";

export type Skill = { title: string; bg: string; fg: string; icon: ReactNode };
export type Project = {
  id: string; category: string; title: string; src: string;
  screenshots: string[]; skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode; github?: string; live: string;
  video?: string;
  videoCaptions?: string;
  background?: string;
};
const tech = (name: SkillNames): Skill => ({
  title: SKILLS[name].label, bg: "black", fg: "white",
  // eslint-disable-next-line @next/next/no-img-element
  icon: <img src={SKILLS[name].icon} alt={SKILLS[name].label} width={24} height={24} />,
});

const projects: Project[] = [
  {
    id: "nexus", title: "Nexus", category: "Team Collaboration",
    background: "/assets/backgrounds/Nexus.jpg",
    src: "/assets/projects/nexus/cover.png", screenshots: [],
    video: "/assets/projects/nexus/videos/demo.mp4",
    github: "https://github.com/AbdurRehman-eng/nexus", live: "https://nexus-zeta-drab.vercel.app",
    skills: { frontend: [tech(SkillNames.TS), tech(SkillNames.JS)], backend: [tech(SkillNames.POSTGRES)] },
    content: <p className="text-base leading-relaxed text-muted-foreground">A Slack-style team collaboration platform built with TypeScript, JavaScript, and PostgreSQL, bringing team communication into a shared workspace.</p>,
  },
  {
    id: "video-streaming-platform", title: "Video Streaming Platform", category: "Cloud & Microservices",
    background: "/assets/backgrounds/VideoStreaming.jpg",
    src: "/assets/projects/video-streaming-platform/cover.png", screenshots: [],
    video: "/assets/projects/video-streaming-platform/videos/demo.mp4",
    github: "https://github.com/ridazainab2401/SwiftStreamApp", live: "",
    skills: { frontend: [], backend: [tech(SkillNames.GCP), tech(SkillNames.KUBERNETES), tech(SkillNames.DOCKER), tech(SkillNames.FIREBASE)] },
    content: <p className="text-base leading-relaxed text-muted-foreground">SwiftStream is a cloud-native video streaming platform built with six microservices and deployed on Google Kubernetes Engine. It supports 100+ concurrent users, Firebase Authentication, role-based access control, and per-user storage and transfer quotas.</p>,
  },
  {
    id: "ai-interview-coach", title: "AI Interview Coach", category: "Full-Stack & AI",
    background: "/assets/backgrounds/aiInterviewCoach.jpg",
    src: "/assets/projects/ai-interview-coach/cover.png", screenshots: [],
    video: "/assets/projects/ai-interview-coach/videos/demo.mp4",
    github: "https://github.com/ridazainab2401/AI-Interview-Coach", live: "https://ai-interview-coach-opal-gamma.vercel.app/",
    skills: { frontend: [tech(SkillNames.NEXTJS), tech(SkillNames.REACT), tech(SkillNames.TAILWIND)], backend: [tech(SkillNames.SUPABASE), tech(SkillNames.REDIS)] },
    content: <p className="text-base leading-relaxed text-muted-foreground">An AI-powered mock interview platform that generates questions and follow-up interactions using Fireworks API (Kimi K2). Built with Next.js and React, with Supabase Google OAuth authentication and Upstash Redis session storage.</p>,
  },
  {
    id: "ai-navigator", title: "AI Navigator", category: "AI & Accessibility",
    background: "/assets/backgrounds/AI_navigator.jpg",
    src: "/assets/projects/ai-navigator/cover.png", screenshots: [],
    video: "/assets/projects/ai-navigator/videos/demo.mp4",
    github: "https://github.com/ridazainab2401/ai-navigator", live: "",
    skills: { frontend: [], backend: [] },
    content: <p className="text-base leading-relaxed text-muted-foreground">Hands-free web navigation combining speech recognition and gesture controls. Placed 3rd out of 39 teams at the International AI, Drone Swarm & Cybersecurity Hackathon.</p>,
  },
  {
    id: "bill-reader", title: "Bill Reader", category: "Local OCR & AI",
    background: "/assets/backgrounds/billReader.jpg",
    src: "/assets/projects/bill-reader/cover.png", screenshots: [],
    video: "/assets/projects/bill-reader/videos/demo.mp4",
    live: "",
    skills: { frontend: [tech(SkillNames.REACT)], backend: [tech(SkillNames.PYTHON)] },
    content: (
      <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
        <p>Zero-Reading Bill decodes Pakistani electricity bills into readable summaries, historical charts, and answers to common billing questions, with an English and Roman Urdu interface.</p>
        <p>Built with React and Python, it uses RapidOCR and ONNX Runtime for local text recognition, validates 18 bill fields, and generates batch CSV exports. Deterministic parsing and calculations power common answers, with optional Gemini assistance for unfamiliar questions and bounded explanations. Bill images and raw OCR text stay local.</p>
        <p>Missing values remain empty and extraction warnings are shown for review. Unseen layouts and Urdu-only bills have not been validated.</p>
      </div>
    ),
  },
];
export default projects;
