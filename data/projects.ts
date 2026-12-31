// ———————————————————————————————————————————————
// PLACEHOLDER DATA — replace with real info.
// Each entry here renders as a card; edit freely.
// ———————————————————————————————————————————————

export type Project = {
  date: string;
  title: string;
  description: string;
  tags?: string[];
  /** Your role on the project (work projects); rendered as a peach pill. */
  role?: string;
  link?: { label: string; href: string };
  /** Optional illustration shown at the top of the card.
   *  Put SVGs in public/art/ and reference them as "/art/<name>.svg". */
  art?: string;
};

/** Open-source projects shown on /projects */
export const openSourceProjects: Project[] = [
  {
    date: "2025",
    title: "Open Source Project One",
    description:
      "Placeholder — a short description of what this project does and why it exists.",
    tags: ["TypeScript", "React"],
    link: { label: "GitHub", href: "https://github.com/JasonLi-9933" },
    art: "/art/terminal.svg",
  },
  {
    date: "2024",
    title: "Open Source Project Two",
    description:
      "Placeholder — a library, tool, or contribution worth showing off.",
    tags: ["Node.js"],
    link: { label: "GitHub", href: "https://github.com/JasonLi-9933" },
    art: "/art/blocks.svg",
  },
  {
    date: "2024",
    title: "Open Source Project Three",
    description:
      "Placeholder — swap this card out with a real project when ready.",
    tags: ["CLI", "Go"],
  },
];

/** Skills shown on /projects, grouped by category */
export const skills: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Python", "Go"],
  "Frameworks & Libraries": ["React", "Next.js", "Node.js", "Express"],
  "Tools & Infra": ["Git", "Docker", "AWS", "PostgreSQL"],
};

/** Work projects shown on /work */
export const workProjects: Project[] = [
  {
    date: "2024 —",
    title: "Work Project One",
    description:
      "Placeholder — a project you led or contributed to at work: the problem, your role, and the impact.",
    role: "Role placeholder",
    art: "/art/sunrise.svg",
  },
  {
    date: "2023",
    title: "Work Project Two",
    description:
      "Placeholder — keep descriptions impact-focused: what shipped, what it improved, for whom.",
    role: "Role placeholder",
  },
];
