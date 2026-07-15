/**
 * Route metadata (used by tooling / documentation).
 * Main routing lives in App.jsx.
 */
export const PAGES = [
  { name: "Home", path: "/", module: () => import("@/pages/Home.jsx") },
  {
    name: "Analyze",
    path: "/analyze",
    module: () => import("@/pages/Analyze.jsx"),
  },
  {
    name: "Results",
    path: "/results",
    module: () => import("@/pages/Results.jsx"),
  },
  {
    name: "My analyses",
    path: "/my-analyses",
    module: () => import("@/pages/MyAnalyses.jsx"),
  },
  { name: "About", path: "/about", module: () => import("@/pages/About.jsx") },
];
