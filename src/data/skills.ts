export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js", "HTML/CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST API", "GraphQL"],
  },
  {
    name: "Tools",
    skills: ["Git", "Docker", "AWS", "Figma", "VS Code", "Linux"],
  },
];
