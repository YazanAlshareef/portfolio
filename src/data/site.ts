// Edit this file to update the site. Pages read everything from here.

export const profile = {
  name: "Yazan Alshareef",
  headline: "AI-native builder: data, automation, and AI apps",
  intro:
    "I turn messy data and manual work into clean, automated systems. I code by hand and with AI tools, and I can explain every line either way.",
  location: "Adelaide, Australia",
  github: "https://github.com/YazanAlshareef",
  linkedin: "https://www.linkedin.com/in/yazanalshareef",
  email: "yaznaustralia@gmail.com",
  resume: "", // not published on purpose
};

export const about: {
  summary: string[];
  facts: { label: string; value: string; value2?: string }[];
} = {
  summary: [
    "I'm a Computer Science student at Adelaide University, majoring in Artificial Intelligence and Machine Learning, on a scholarship. I write Python, SQL and TypeScript myself, and I use AI tools to review, test, merge and ship faster.",
    "I can do the whole job by hand: write the code, debug it, run the tests, open the pull request. I can also do it through AI, and then I read the result, run the same checks and fix what it got wrong. Either way, nothing reaches main until the tests and CI pass.",
    "I also run Honey and Health, a retail business in Saudi Arabia. Dealing with customers, stock and a point-of-sale system every day taught me what software has to get right when real people depend on it.",
  ],
  facts: [
    { label: "Studying", value: "B. Computer Science (AI and ML), Adelaide University" },
    { label: "Based in", value: "Adelaide, Australia", value2: "Riyadh, Saudi Arabia" },
    { label: "Hackathons", value: "FinWise and VentGuard, built around real problems" },
  ],
};

export type Project = {
  title: string;
  summary: string;
  stack: string[];
  status: "live" | "building" | "done" | "planned";
  repo?: string;
  demo?: string;
  /** Screenshot in public/work, shown in the gallery and on hover in the index. */
  image?: { src: string; alt: string; width: number; height: number };
  /** One short line for the gallery slide. */
  tagline?: string;
  /** What I built, as short factual points, shown on the gallery slide. */
  built?: string[];
  /** Libraries, services and systems used, shown as chips on the gallery slide. */
  tools?: string[];
};

export const projects: Project[] = [
  {
    title: "BridgeKnowledge",
    summary:
      "Full-stack web app I built from scratch for my uncle's business: school listings and comparison, application tracking, an admin area, and an AI assistant that falls back to a second model if the first fails.",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "Python", "LLM APIs"],
    status: "building",
  },
  {
    title: "FinWise",
    built: [
      "Takes income, expenses, debts and goals, plus an optional CSV, PDF or image statement, and returns a written financial plan",
      "Express API behind the page, so the Gemini key stays on the server; requests are rate-limited per IP and recent plans are cached",
      "English and Arabic (right-to-left) interface, with an investment simulator",
    ],
    tools: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Express", "Recharts", "Gemini API", "Vercel"],
    tagline: "Budgeting tool built to be embedded by banks",
    image: { src: "/work/finwise.webp", alt: "FinWise landing page in dark mode, with a currency switcher and the call to action to open the advisor portal.", width: 1440, height: 900 },
    summary:
      "A smart budgeting tool that banks and finance platforms could embed for their own customers. It started as a hackathon idea and I'm developing it further.",
    stack: ["React", "TypeScript", "Express", "Gemini API"],
    status: "building",
    repo: "https://github.com/YazanAlshareef/FinWise",
    demo: "https://fin-wise-2q8c.vercel.app",
  },
  {
    title: "Quran Memorization Tracker",
    built: [
      "Teacher and student dashboards: teachers grade each surah, students track all 114 on a colour-coded grid",
      "Built-in chat between teacher and student, dark mode and notifications",
      "Runs on a Node server, or fully in the browser with localStorage as a demo",
    ],
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "Node.js", "JSON storage", "Vercel"],
    tagline: "Teachers grade, students track all 114 surahs",
    image: { src: "/work/quran-tracker.webp", alt: "Student dashboard of the Quran tracker in Arabic, showing pages left to memorise and the teacher's notes on each surah.", width: 1440, height: 900 },
    summary:
      "A bilingual web app for Quran teachers and students: teachers grade each surah and chat with students; students track all 114 surahs on a colour-coded grid. Includes dark mode and notifications.",
    stack: ["TypeScript", "Vite", "Node server"],
    status: "done",
    demo: "https://quran-henna-psi.vercel.app",
    repo: "https://github.com/YazanAlshareef/Hafiz_alquran",
  },
  {
    title: "Keys of Dunya",
    built: [
      "Categorised adhkar with an interactive counter on every card, and a full Quran browser",
      "Nine languages switchable without a reload, with right-to-left and left-to-right layouts",
      "Python scripts that fixed Arabic encoding and translation errors across the data",
    ],
    tools: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Python", "Vercel"],
    tagline: "Arabic texts with translations and notes",
    image: { src: "/work/keys-of-dunya.webp", alt: "Keys of Dunya page in Arabic with category filters and cards of hadith text with explanations.", width: 1440, height: 900 },
    summary:
      "A website of Arabic content with translations, tooltips and explanations. I wrote Python scripts to fix Arabic encoding and translations across the data.",
    stack: ["TypeScript", "Vite", "Python"],
    status: "done",
    demo: "https://keys-of-dunya.vercel.app",
    repo: "https://github.com/YazanAlshareef/keys-of-dunya",
  },
  {
    title: "Pokemon Game in C++",
    summary: "A game I built for a university programming course, using object-oriented C++.",
    stack: ["C++"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/CPP-pokimone-game",
  },
  {
    title: "Excel Sales Dashboard",
    built: [
      "Cleaned a public retail dataset sample of 8,495 rows with nine logged rules, so each dashboard number traces back to raw rows",
      "One-page dashboard with dropdown filters feeding SUMIFS formulas and charts",
      "Python builds the workbook, then desktop Excel is driven to finish the dynamic formulas",
    ],
    tools: ["Excel", "Python", "pandas", "openpyxl", "SUMIFS", "pywin32"],
    tagline: "Messy sales data cleaned into a one-page dashboard",
    image: { src: "/work/excel-dashboard.webp", alt: "One-page Excel sales dashboard with KPI tiles, monthly revenue bars, top products and orders by month.", width: 1600, height: 1236 },
    summary:
      "A messy sales dataset cleaned step by step in a workbook with a cleaning log, summary tables and an interactive one-page dashboard. Built with an AI coding assistant and checked in Excel 365 only; not tested in LibreOffice or on Mac.",
    stack: ["Excel","Python","openpyxl"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/excel-sales-dashboard",
  },
  {
    title: "SQL Bookstore Analytics",
    summary:
      "A relational schema for an independent bookstore plus 20 business questions answered with joins, CTEs and window functions, each with real output. Runs on synthetic data.",
    stack: ["SQL","SQLite","Python"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/sql-bookstore-analytics",
  },
  {
    title: "AI Invoice Extractor",
    summary:
      "Reads synthetic invoices, extracts fields with an LLM, validates totals and dates, and sends doubtful rows to a review file. Tests run offline; not yet run with a live key.",
    stack: ["Python","Gemini API","pytest"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/ai-invoice-extractor",
  },
  {
    title: "Handbook RAG Chatbot",
    built: [
      "Answers questions about handbook pages and shows the exact passages it used",
      "Refuses with \"I can't find that in the documents\" when the pages do not cover the question",
      "Runs offline in demo mode; the Gemini path is written but not yet run with a live key",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API", "RAG", "Vercel"],
    tagline: "Answers with citations, refuses when it cannot",
    image: { src: "/work/handbook-rag.webp", alt: "Ask the Handbook page answering a password question with numbered citations to the handbook passages.", width: 900, height: 760 },
    summary:
      "Answers questions over openly licensed handbook pages, cites the source for each answer, and refuses when the documents do not cover the question.",
    stack: ["Next.js","TypeScript","Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/handbook-rag-chatbot",
    demo: "https://handbook-rag-chatbot.vercel.app",
  },
  {
    title: "RAG Eval Harness",
    built: [
      "Scores the chatbot on 40 test questions: retrieval, answers, citations and refusals",
      "Compares two retrieval settings side by side and writes the table, the misses and the caveats",
      "Offline replay works and 11 tests cover the scoring and retry code; results shown are fixtures, not a live run",
    ],
    tools: ["TypeScript", "Node.js", "LLM evaluation", "Gemini API", "sharp"],
    tagline: "Scores a RAG chatbot across two configurations",
    image: { src: "/work/rag-eval.webp", alt: "Bar chart comparing two retrieval settings on retrieval hit, rubric, citation and refusal accuracy, labelled as fixture data.", width: 900, height: 500 },
    summary:
      "Scores the RAG chatbot on retrieval, answers, citations and refusals across two configurations. Offline replay works; results shown are fixtures, not a live run.",
    stack: ["TypeScript","Node","LLM evaluation"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/rag-eval-harness",
  },
  {
    title: "SQL MCP Server",
    summary:
      "A read-only MCP server over the bookstore database. Security tests check that writes and injection attempts are rejected.",
    stack: ["Python","MCP","SQLite"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/sql-mcp-server",
  },
  {
    title: "Job Alert Automation",
    summary:
      "A daily job digest: fetches postings, scores fit against my profile with an LLM, and prints the best matches. Includes an n8n workflow and a scheduled script. Dry run works on made-up postings; not run with a live key.",
    stack: ["Python","n8n","Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/job-alert-automation",
  },
  {
    title: "csv-doctor",
    summary:
      "A command-line tool that profiles a messy CSV, writes a report and saves a cleaned copy without touching the original.",
    stack: ["Python","pandas","pytest"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/csv-doctor",
  },
  {
    title: "Job Fit Extension",
    built: [
      "Press Alt+Shift+F on a job page for a 0-10 fit score against a saved profile, with matched skills and gaps",
      "Chrome Manifest V3 extension with an options page; runs offline in mock mode",
      "Tested offline in CI; the live Gemini call is untested",
    ],
    tools: ["JavaScript", "Chrome Manifest V3", "Gemini API", "GitHub Actions"],
    tagline: "Alt+Shift+F on a job page for a fit score",
    image: { src: "/work/job-fit.webp", alt: "Chrome extension panel over a fictional job post, showing a 5 out of 10 fit score with matched skills and gaps.", width: 1084, height: 705 },
    summary:
      "A Chrome extension: press Alt+Shift+F on a job page to get a 0-10 fit score, matched skills and gaps. Tested in mock mode; the live Gemini call is untested.",
    stack: ["JavaScript","Chrome extension","Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/job-fit-extension",
  },
  {
    title: "Keyboard Cheatsheet",
    built: [
      "Searchable shortcuts for Windows 11, VS Code, Excel and Chrome, usable entirely from the keyboard",
      "Every search word must match, so \"ctrl shift p\" finds the VS Code palette; Enter copies the shortcut",
      "Light and dark themes with a phone layout, and tests that run in CI",
    ],
    tools: ["JavaScript", "HTML", "CSS", "GitHub Actions", "Vercel"],
    tagline: "Searchable shortcuts, usable without a mouse",
    image: { src: "/work/keyboard-cheatsheet.webp", alt: "Keyboard cheatsheet page with a search box, app filters and a list of shortcuts.", width: 1568, height: 749 },
    summary:
      "A searchable page of Windows, VS Code, Excel and Chrome shortcuts you can use without a mouse.",
    stack: ["JavaScript","HTML","CSS"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/keyboard-cheatsheet",
    demo: "https://keyboard-cheatsheet.vercel.app",
  },
  {
    title: "Excel Automation Scripts",
    summary:
      "Small scripts to merge workbooks, remove duplicates, check required columns, build pivot summaries and flag anomalies. Each has sample files and tests.",
    stack: ["Python","openpyxl","pandas"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/excel-automation-scripts",
  },
  {
    title: "Prompt Library",
    summary:
      "Five prompt templates for data tasks such as cleaning a column and writing SQL, with a small script to fill them. Example outputs are marked as not run with a live key.",
    stack: ["Prompt engineering","Python","Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/prompt-library",
  },
];

export const alsoBuilt = [
  { title: "BlindSpot", note: "Machine learning study of solar glare and intersection crash severity (uni ML project)." },
  { title: "VentGuard", note: "Hackathon smart ventilation device for warehouse workers facing heat stress in Saudi Arabia." },
];

export const next: Project[] = [
  {
    title: "Internship Tracker",
    summary: "A full-stack app to track internship applications, with per-user data protection and an AI pitch tailoring button.",
    stack: ["Next.js", "Supabase", "Gemini API"],
    status: "planned",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "AI", items: ["AI coding tools", "Prompt engineering", "RAG", "MCP", "LLM evaluation", "scikit-learn"] },
  { group: "Data", items: ["Python", "pandas", "SQL", "Excel", "Data cleaning", "Jupyter"] },
  { group: "Web", items: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Git and GitHub", "C++"] },
];
