export type StackGroup = {
  category: string;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    category: "Languages & frontend",
    items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL", "React", "Next.js", "Vite"],
  },
  {
    category: "Backend",
    items: ["Node.js", "FastAPI", "Laravel", "REST APIs", "Socket.IO", "JWT", "Pydantic", "Sanctum"],
  },
  {
    category: "Data & cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "AWS EC2", "Oracle Cloud", "Docker", "Caddy", "Nginx", "CI/CD", "Linux"],
  },
  {
    category: "AI & quality",
    items: ["Gemini API", "Agent workflows", "Claude Code", "Cursor", "GitHub Copilot", "pytest", "Prometheus", "Grafana"],
  },
];
