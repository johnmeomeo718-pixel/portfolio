// Add a project by copying one object below. Give it a new unique id.
// Leave repo or live as "" to hide that button.
export const categories = ["All", "Mobile UI", "Web", "Low-code"];

export const projects = [
  {
    id: "gradeguard",
    title: "GradeGuard",
    category: "Mobile UI",
    summary: "A mobile-first student app for tracking tasks, goals, and grades in one place.",
    details: [
      "Log in, then add and complete tasks.",
      "Filter and search tasks live.",
      "Set goals and view progress analytics by subject.",
      "Built with reusable components, props, .map(), and useState.",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Figma"],
    icon: "🎓",
    repo: "https://github.com/johnmeomeo718-pixel/gradeguard",
    live: "",
  },
  {
    id: "lost-found",
    title: "Lost & Found Tracker",
    category: "Low-code",
    summary: "A school app where students can report and track their lost items.",
    details: [
      "Made for school, so students can quickly see when something they lost has been found.",
      "Students can report lost items and track them in one place.",
      "Built on OutSystems, a low-code platform.",
    ],
    tags: ["OutSystems", "Low-code"],
    icon: "🔎",
    repo: "",
    live: "",
  },
  {
    id: "portfolio",
    title: "Personal Developer Portfolio",
    category: "Web",
    summary: "This site: a single page app with dark mode, project filters, and live GitHub data.",
    details: [
      "Reusable React components with data stored in arrays and rendered with .map().",
      "Dark and light mode that remembers your choice using localStorage.",
      "Project search and category filter built with useMemo.",
      "Fetches my latest repositories from the GitHub API with loading and error states.",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "GitHub Pages"],
    icon: "💻",
    repo: "", // TODO: paste this repo's GitHub link
    live: "",
  },
];
