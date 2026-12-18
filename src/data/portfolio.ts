export type WorkspaceId = "overview" | "commercial" | "rpg-lab";
export type ThemeMode = "catppuccin" | "tokyo";

export interface WorkspaceTab {
  id: WorkspaceId;
  number: number;
  label: string;
}

export const WORKSPACES: WorkspaceTab[] = [
  { id: "overview", number: 1, label: "overview" },
  { id: "commercial", number: 2, label: "commercial" },
  { id: "rpg-lab", number: 3, label: "rpg-lab" },
];

export const PROFILE_DATA = {
  hostname: "gleb@arch",
  title: "Frontend Developer",
  subtitle: "Building for the web. Learning what's behind it.",
  status: "Open to work",
  specs: [
    { key: "User", value: "Gleb" },
    { key: "Role", value: "Frontend Developer" },
    { key: "Stack", value: "TypeScript, React, Tailwind" },
    { key: "Roadmap", value: "Node.js & Backend" },
  ],
  roadmapProgress: 40,
  links: {
    github: "https://github.com/GlebKokoulin-web",
    email: "glebkokoulin.worker@gmail.com",
  },
};

export const TECH_STACK = [
  {
    category: "Frontend",
    items: [
      { name: "TypeScript", color: "var(--accent-blue)" },
      { name: "React", color: "var(--accent-lavender)" },
      { name: "Tailwind", color: "var(--accent-blue)" },
    ],
  },
  {
    category: "UI / Animation",
    items: [
      { name: "Motion", color: "var(--accent-mauve)" },
      { name: "GSAP", color: "var(--accent-green)" },
    ],
  },
  {
    category: "Exploring",
    items: [
      { name: "Node.js", color: "var(--accent-green)" },
      { name: "PostgreSQL", color: "var(--accent-peach)" },
    ],
  },
];
