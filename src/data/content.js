export const profile = {
  name: "Shivraj Jeure",
  role: "Frontend Developer",
  location: "Pune, Maharashtra, India",
  email: "shivrajjeure12345@gmail.com",
  phone: "+91 8766750302",
  linkedin: "https://www.linkedin.com/in/shivraj-jeure-088278215/",
  github: "https://github.com/ShivraJeure/",
  resume: "/assets/Shivraj-Jeure-Resume.pdf"
};

export const skills = [
  { group: "Frontend", items: ["React.js 18/19", "JavaScript ES6+", "HTML5", "CSS3", "Tailwind CSS", "React Router", "Vite", "Responsive Design"] },
  { group: "State & data", items: ["Redux Toolkit", "createAsyncThunk", "Axios", "REST APIs", "JSON"] },
  { group: "Performance", items: ["React.memo", "useMemo", "useCallback", "Debouncing", "Feature-based architecture"] },
  { group: "Tools & workflow", items: ["Git", "GitHub", "ESLint", "VS Code", "Jest", "React Testing Library", "Agile / Scrum", "SQL", "MySQL"] }
];

export const projects = [
  {
    name: "TalentFlow",
    category: "Workforce intelligence platform",
    description: "An employee skill and project allocation platform for managing employee profiles, skills, availability and project assignments, with search, filtering and workforce insights.",
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "REST APIs"],
    image: "/assets/talentflow-analytics.png",
    live: "https://talentflow-delta-gray.vercel.app",
    code: "https://github.com/ShivraJeure/talentflow",
    featured: true,
    details: ["Employee directory with dynamic search and filters", "Project allocation and availability workflows", "Analytics for workforce utilization and skill distribution", "AI-assisted employee matching direction"]
  },
  {
    name: "Wealth Horizon",
    category: "Personal finance tracker",
    description: "A responsive finance application for tracking assets and transactions, built with a modern React stack and centralized application state.",
    stack: ["React 19", "Vite", "Redux Toolkit", "Tailwind CSS v4"],
    image: null,
    live: "https://wealth-horizon-b5tg.vercel.app",
    code: "https://github.com/ShivraJeure/WealthHorizon",
    featured: false,
    details: ["Asset and transaction tracking", "Centralized state management with Redux Toolkit", "Responsive interface", "Custom ESLint rules for Hooks and ES6+"]
  }
];

export const experience = [
  {
    company: "Tata Consultancy Services",
    role: "Systems Engineer — React.js / Frontend Developer",
    period: "July 2022 — Present",
    location: "Pune, India",
    points: [
      "Build and maintain frontend modules for a Core Banking System used in high-volume banking operations.",
      "Deliver user authentication, dashboards, transaction history and live transaction monitoring experiences.",
      "Integrate REST APIs with Axios and manage application state using Redux Toolkit.",
      "Refactored frequently used UI components and assets, reducing render times by approximately 40%.",
      "Delivered 15+ features and releases across 40+ two-week Agile sprints."
    ]
  }
];
