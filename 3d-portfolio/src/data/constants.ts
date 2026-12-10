export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  PYTHON = "python",
  FLUTTER = "flutter",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  FLASK = "flask",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  SUPABASE = "supabase",
  GIT = "git",
  FIREBASE = "firebase",
  DOCKER = "docker",
  KUBERNETES = "kubernetes",
  N8N = "n8n",
  REDIS = "redis",
  GCP = "gcp",
  AWS = "aws",
  JENKINS = "jenkins",
  LANGCHAIN = "langchain",
  TERRAFORM = "terraform",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: { id: 1, name: "js", label: "JavaScript", shortDescription: "Web applications and automation logic.", color: "#ff9408", keyboardColor: "#ff9408", icon: "/assets/keyboard/logos/js.svg", keyboardIcon: "/assets/skills/keyboard/js.png" },
  [SkillNames.TS]: { id: 2, name: "ts", label: "TypeScript", shortDescription: "Typed full-stack application development.", color: "#008fd5", keyboardColor: "#008fd5", icon: "/assets/keyboard/logos/ts.svg", keyboardIcon: "/assets/skills/keyboard/ts.png" },
  [SkillNames.REACT]: { id: 3, name: "react", label: "React", shortDescription: "Interactive interfaces and dashboards.", color: "#00cce8", keyboardColor: "#00cce8", icon: "/assets/keyboard/logos/react.svg", keyboardIcon: "/assets/skills/keyboard/react.png" },
  [SkillNames.NEXTJS]: { id: 4, name: "nextjs", label: "Next.js", shortDescription: "Full-stack applications and authenticated portals.", color: "#333537", keyboardColor: "#333537", icon: "/assets/keyboard/logos/nextjs.svg", keyboardIcon: "/assets/skills/keyboard/nextjs.png" },
  [SkillNames.PYTHON]: { id: 5, name: "python", label: "Python", shortDescription: "Programming, AI integration, and teaching.", color: "#3776ab", keyboardColor: "#3776ab", icon: "/assets/logos/python-mono.svg", keyboardIcon: "/assets/skills/keyboard/python.png" },
  [SkillNames.FLUTTER]: { id: 6, name: "flutter", label: "Flutter", shortDescription: "Cross-platform applications with Firebase.", color: "#0288d1", keyboardColor: "#0288d1", icon: "/assets/skills/flutter.svg", keyboardIcon: "/assets/skills/keyboard/flutter.png" },
  [SkillNames.TAILWIND]: { id: 7, name: "tailwind", label: "Tailwind CSS", shortDescription: "Responsive interfaces and component styling.", color: "#00bfd8", keyboardColor: "#00bfd8", icon: "/assets/keyboard/logos/tailwind.svg", keyboardIcon: "/assets/skills/keyboard/tailwind.png" },
  [SkillNames.NODEJS]: { id: 8, name: "nodejs", label: "Node.js", shortDescription: "Server-side JavaScript and APIs.", color: "#00952c", keyboardColor: "#00952c", icon: "/assets/keyboard/logos/nodejs.svg", keyboardIcon: "/assets/skills/keyboard/nodejs.png" },
  [SkillNames.EXPRESS]: { id: 9, name: "express", label: "Express.js", shortDescription: "REST APIs and backend services.", color: "#343638", keyboardColor: "#343638", icon: "/assets/keyboard/logos/express.svg", keyboardIcon: "/assets/skills/keyboard/express.png" },
  [SkillNames.FLASK]: { id: 10, name: "flask", label: "Flask", shortDescription: "Python REST microservices.", color: "#4b5563", keyboardColor: "#4b5563", icon: "/assets/skills/flask.svg", keyboardIcon: "/assets/skills/keyboard/flask.png" },
  [SkillNames.POSTGRES]: { id: 11, name: "postgres", label: "PostgreSQL", shortDescription: "Relational data and application persistence.", color: "#146888", keyboardColor: "#146888", icon: "/assets/keyboard/logos/postgres.svg", keyboardIcon: "/assets/skills/keyboard/postgres.png" },
  [SkillNames.MONGODB]: { id: 12, name: "mongodb", label: "MongoDB", shortDescription: "Document-oriented databases.", color: "#00c51b", keyboardColor: "#00c51b", icon: "/assets/keyboard/logos/mongodb.svg", keyboardIcon: "/assets/skills/keyboard/mongodb.png" },
  [SkillNames.SUPABASE]: { id: 13, name: "supabase", label: "Supabase", shortDescription: "Google OAuth, PostgreSQL, and application backends.", color: "#3ecf8e", keyboardColor: "#3ecf8e", icon: "/assets/logos/supabase-mono.svg", keyboardIcon: "/assets/skills/keyboard/supabase.png" },
  [SkillNames.GIT]: { id: 14, name: "git", label: "Git", shortDescription: "Version control and collaboration.", color: "#ff4622", keyboardColor: "#ff4622", icon: "/assets/keyboard/logos/git.svg", keyboardIcon: "/assets/skills/keyboard/git.png" },
  [SkillNames.FIREBASE]: { id: 15, name: "firebase", label: "Firebase", shortDescription: "Authentication and mobile app backends.", color: "#ffca28", keyboardColor: "#ffca28", icon: "/assets/logos/firebase-mono.svg", keyboardIcon: "/assets/skills/keyboard/firebase.png" },
  [SkillNames.DOCKER]: { id: 16, name: "docker", label: "Docker", shortDescription: "Containerized services and deployment.", color: "#009fe8", keyboardColor: "#009fe8", icon: "/assets/keyboard/logos/docker.svg", keyboardIcon: "/assets/skills/keyboard/docker.png" },
  [SkillNames.KUBERNETES]: { id: 17, name: "kubernetes", label: "Kubernetes", shortDescription: "Orchestrating cloud workloads with GKE.", color: "#326ce5", keyboardColor: "#326ce5", icon: "/assets/skills/kubernetes.svg", keyboardIcon: "/assets/skills/keyboard/kubernetes.png" },
  [SkillNames.N8N]: { id: 18, name: "n8n", label: "n8n", shortDescription: "Webhook-driven AI and workflow automation.", color: "#ea4b71", keyboardColor: "#ea4b71", icon: "/assets/skills/n8n.svg", keyboardIcon: "/assets/skills/keyboard/n8n.png" },
  [SkillNames.REDIS]: { id: 19, name: "redis", label: "Redis", shortDescription: "Interview session storage with Upstash.", color: "#dc382d", keyboardColor: "#dc382d", icon: "/assets/logos/redis-mono.svg", keyboardIcon: "/assets/skills/keyboard/redis.png" },
  [SkillNames.GCP]: { id: 20, name: "gcp", label: "Google Cloud", shortDescription: "Deploying microservices with Google Kubernetes Engine.", color: "#008fd5", keyboardColor: "#008fd5", icon: "/assets/keyboard/logos/gcp.svg", keyboardIcon: "/assets/skills/keyboard/gcp.png" },
  [SkillNames.AWS]: { id: 21, name: "aws", label: "AWS", shortDescription: "Cloud infrastructure and tools.", color: "#ff9208", keyboardColor: "#ff9208", icon: "/assets/keyboard/logos/aws.svg", keyboardIcon: "/assets/skills/keyboard/aws.png" },
  [SkillNames.JENKINS]: { id: 22, name: "jenkins", label: "Jenkins", shortDescription: "Continuous integration and deployment pipelines.", color: "#d24939", keyboardColor: "#d24939", icon: "/assets/skills/jenkins.svg", keyboardIcon: "/assets/skills/keyboard/jenkins.png" },
  [SkillNames.LANGCHAIN]: { id: 23, name: "langchain", label: "LangChain", shortDescription: "LLM integration and retrieval workflows.", color: "#1c7c7d", keyboardColor: "#1c7c7d", icon: "/assets/skills/langchain.svg", keyboardIcon: "/assets/skills/keyboard/langchain.png" },
  [SkillNames.TERRAFORM]: { id: 24, name: "terraform", label: "Terraform", shortDescription: "Infrastructure as code.", color: "#844fba", keyboardColor: "#844fba", icon: "/assets/skills/terraform.svg", keyboardIcon: "/assets/skills/keyboard/terraform.png" },
};
export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  { id: 1, title: "Section Leader", company: "Stanford University \u2014 Code in Place", periods: [{start: "Oct 2026", end: "Nov 2026"}], description: ["Taught Python to an international student section through live coding exercises and interactive problem-solving."], skills: [SkillNames.PYTHON] },
  { id: 2, title: "Summer Intern \u2014 AI/Full-Stack Rotation", company: "Tkxel", periods: [{start: "Jul 2026", end: "Aug 2026"}], description: ["Built The Interview Room, an AI mock interview platform with Next.js, Tailwind CSS, and adaptive questions generated through Fireworks API.", "Integrated Supabase Google OAuth and Upstash Redis for interview session storage."], skills: [SkillNames.NEXTJS, SkillNames.TAILWIND, SkillNames.SUPABASE, SkillNames.REDIS] },
  { id: 3, title: "DevOps Intern", company: "Software Productivity Strategists", periods: [{start: "Jul 2025", end: "Sep 2025"}], description: ["Configured Jenkins CI/CD pipelines, containerized applications with Docker, and deployed workloads on Kubernetes.", "Added Prometheus and Grafana monitoring dashboards for deployment visibility."], skills: [SkillNames.JENKINS, SkillNames.DOCKER, SkillNames.KUBERNETES] },
  { id: 4, title: "Flutter App Developer Intern", company: "Codiea.io", periods: [{start: "Jun 2024", end: "Sep 2024"}], description: ["Developed features for a Flutter/Firebase bakery management application, including REST API integration and state management."], skills: [SkillNames.FLUTTER, SkillNames.FIREBASE] },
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
