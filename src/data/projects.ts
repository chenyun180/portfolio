export interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration.",
    image: "https://placehold.co/600x400/1a1a2e/ffffff?text=E-Commerce",
    techStack: ["React", "Node.js", "PostgreSQL", "Stripe"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management tool with real-time updates, drag-and-drop interface, and team workspace features.",
    image: "https://placehold.co/600x400/16213e/ffffff?text=Task+App",
    techStack: ["Next.js", "TypeScript", "MongoDB", "Socket.io"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Weather Dashboard",
    description:
      "A weather dashboard that displays real-time weather data with interactive charts and location-based forecasts.",
    image: "https://placehold.co/600x400/0f3460/ffffff?text=Weather",
    techStack: ["Vue.js", "Python", "REST API", "Chart.js"],
    liveUrl: "#",
    repoUrl: "#",
  },
];
