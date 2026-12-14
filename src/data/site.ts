// Edit this file to update the site. Pages read everything from here.
import { agencyPhotos, cafePhotos, type Photo } from "./life.ts";

export const profile = {
  name: "Yazan Alshareef",
  headline: "I build AI apps, data tools and automations that ship with tests.",
  intro:
    "Computer Science student (AI and ML) at Adelaide University. My projects are public on GitHub, and several have live demos you can open.",
  location: "Adelaide, Australia",
  github: "https://github.com/YazanAlshareef",
  linkedin: "https://www.linkedin.com/in/yazanalshareef",
  email: "yaznaustralia@gmail.com",
  resume: "/Yazan-Alshareef-Resume.pdf", // trimmed copy: no phone, address, visa, checks or referees
};

export const about: {
  summary: string[];
  facts: { label: string; value: string; value2?: string }[];
} = {
  summary: [
    "I'm a Computer Science student at Adelaide University, majoring in Artificial Intelligence and Machine Learning, on a scholarship. I write Python, SQL and TypeScript myself, and I use AI tools to review, test, merge and ship faster.",
    "Hand me a messy spreadsheet and I hand back a cleaned workbook with every change logged. Hand me a pile of documents and I hand back a chatbot that cites its sources, refuses when the pages do not cover the question, and is scored on 40 test questions. Hand me a repetitive task and I hand back a script or scheduled workflow that does it for you.",
    "Honey and Health is my family's retail business, and I have done a bit of everything there: customers, stock, packing and the point-of-sale system. That is the same kind of data my Excel and SQL projects clean and analyse, so I know why a wrong number matters to the person relying on it.",
  ],
  facts: [
    {
      label: "Studying",
      value: "B. Computer Science (AI and ML), Adelaide University",
    },
    {
      label: "Based in",
      value: "Adelaide, Australia",
      value2: "Riyadh, Saudi Arabia",
    },
    { label: "Interests", value: "AI, machine learning, finance, fintech" },
  ],
};

export type Theme =
  | "school"
  | "money"
  | "pixels"
  | "sun"
  | "docs"
  | "eval"
  | "invoice"
  | "shield"
  | "numbers"
  | "mosque"
  | "adhkar"
  | "bell"
  | "csv"
  | "score"
  | "keys"
  | "cells"
  | "database"
  | "prompt";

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
  /** Page background theme while this project is on screen in the projects strip. */
  theme?: Theme;
  /** One line on what this shows an employer. No numbers unless they are real. */
  proof?: string;
  /** Small animation shown on the card under the summary. */
  art?: "glare";
  /** Shown instead of links when there is no public repo or demo. */
  codeNote?: string;
};

const projectList: Project[] = [
  {
    title: "BridgeKnowledge",
    theme: "school",
    tools: [
      "Next.js",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "Python",
      "LLM APIs",
    ],
    repo: "https://github.com/YazanAlshareef/bridgeknowledge",
    demo: "https://bridgeknowledge-five.vercel.app",
    tagline: "School listings and applications, with an AI assistant",
    built: [
      "Full-stack web app, built from scratch",
      "School listings and comparison, application tracking and an admin area",
      "AI assistant that falls back to a second model if the first fails",
    ],
    image: {
      src: "/work/bridgeknowledge.webp",
      alt: "Bridge Knowledge home page: Study English abroad, without guessing your way through it, with a school search form over a photo of London at dusk.",
      width: 1568,
      height: 749,
    },
    summary:
      "Full-stack web app I built from scratch: school listings and comparison, application tracking, an admin area, and an AI assistant that falls back to a second model if the first fails.",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "Python", "LLM APIs"],
    status: "building",
  },
  {
    title: "FinWise",
    theme: "money",
    built: [
      "Takes income, expenses, debts and goals, plus an optional CSV, PDF or image statement, and returns a written financial plan",
      "Express API behind the page, so the Gemini key stays on the server; requests are rate-limited per IP and recent plans are cached",
      "English and Arabic (right-to-left) interface, with an investment simulator",
    ],
    tools: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Recharts",
      "Gemini API",
      "Vercel",
    ],
    tagline: "Budgeting tool built to be embedded by banks",
    image: {
      src: "/work/finwise.webp",
      alt: "FinWise landing page in dark mode, with a currency switcher and the call to action to open the advisor portal.",
      width: 1440,
      height: 900,
    },
    summary:
      "A smart budgeting tool that banks and finance platforms could embed for their own customers. It started as a hackathon idea and I'm developing it further.",
    stack: ["React", "TypeScript", "Express", "Gemini API"],
    status: "building",
    repo: "https://github.com/YazanAlshareef/FinWise",
    demo: "https://fin-wise-2q8c.vercel.app",
  },
  {
    title: "Quran Memorization Tracker",
    theme: "mosque",
    built: [
      "Teacher and student dashboards: teachers grade each surah, students track all 114 on a colour-coded grid",
      "Built-in chat between teacher and student, dark mode and notifications",
      "Runs on a Node server, or fully in the browser with localStorage as a demo",
    ],
    tools: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Node.js",
      "JSON storage",
      "Vercel",
    ],
    tagline: "Teachers grade, students track all 114 surahs",
    image: {
      src: "/work/quran-six-v2.webp",
      alt: "Six screens of the Quran memorization tracker with English captions: welcome, teacher class overview, one student's tasks and notes, the 114-surah grid, updating progress on a surah, and the student view. Demo data.",
      width: 1800,
      height: 994,
    },
    summary:
      "A bilingual web app for Quran teachers and students: teachers grade each surah and chat with students; students track all 114 surahs on a colour-coded grid. Includes dark mode and notifications.",
    stack: ["TypeScript", "Vite", "Node server"],
    status: "done",
    demo: "https://quran-henna-psi.vercel.app",
    repo: "https://github.com/YazanAlshareef/Hafiz_alquran",
  },
  {
    title: "Keys of Dunya",
    theme: "adhkar",
    built: [
      "Categorised adhkar with an interactive counter on every card, and a full Quran browser",
      "Nine languages switchable without a reload, with right-to-left and left-to-right layouts",
      "Python scripts that fixed Arabic encoding and translation errors across the data",
    ],
    tools: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Motion",
      "Python",
      "Vercel",
    ],
    tagline: "Arabic texts with translations and notes",
    image: {
      src: "/work/keys-of-dunya.webp",
      alt: "Keys of Dunya page in Arabic with category filters and cards of hadith text with explanations.",
      width: 1440,
      height: 900,
    },
    summary:
      "A website of Arabic content with translations, tooltips and explanations. I wrote Python scripts to fix Arabic encoding and translations across the data.",
    stack: ["TypeScript", "Vite", "Python"],
    status: "done",
    demo: "https://keys-of-dunya.vercel.app",
    repo: "https://github.com/YazanAlshareef/keys-of-dunya",
  },
  {
    title: "Pokemon Game in C++",
    theme: "pixels",
    tagline: "Object-oriented C++ game for a university course",
    image: {
      src: "/work/pokemon-battle-v2.webp",
      alt: "A Fire versus Fire battle in the C++ game: two original fire characters on a sunset lake, health bars, and Attack and Ultimate buttons. Real screenshot.",
      width: 1400,
      height: 1050,
    },
    built: [
      "Turn-based battle game with 12 elemental types built as C++ classes, including type effectiveness",
      "Trainer and nickname screens, creature selection and a battle screen, drawn with SFML",
      "Unit tests for the game rules and a check that every asset path exists, run in CI",
    ],
    tools: ["C++", "SFML", "Object-oriented design", "Make", "GitHub Actions"],
    summary:
      "A game I built for a university programming course, using object-oriented C++.",
    stack: ["C++"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/CPP-pokimone-game",
  },
  {
    title: "Excel Sales Dashboard",
    theme: "numbers",
    built: [
      "Cleaned a public retail dataset sample of 8,495 rows with nine logged rules, so each dashboard number traces back to raw rows",
      "One-page dashboard with dropdown filters feeding SUMIFS formulas and charts",
      "Python builds the workbook, then desktop Excel is driven to finish the dynamic formulas",
    ],
    tools: ["Excel", "Python", "pandas", "openpyxl", "SUMIFS", "pywin32"],
    tagline: "Messy sales data cleaned into a one-page dashboard",
    image: {
      src: "/work/excel-sales-v2.webp",
      alt: "Sales operations dashboard drawn from the cleaned workbook data: six KPI tiles, net revenue by month, top 10 products, top countries outside the UK and orders by month. UCI Online Retail sample, 400 invoices. Not a screenshot of Excel.",
      width: 1600,
      height: 900,
    },
    summary:
      "A messy sales dataset cleaned step by step in a workbook with a cleaning log, summary tables and an interactive one-page dashboard. Built with an AI coding assistant and checked in Excel 365 only; not tested in LibreOffice or on Mac.",
    stack: ["Excel", "Python", "openpyxl"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/excel-sales-dashboard",
  },
  {
    title: "SQL Bookstore Analytics",
    theme: "database",
    tagline: "20 business questions answered in SQL",
    built: [
      "Designed a relational schema for an independent bookstore",
      "Answered 20 business questions with joins, CTEs and window functions, each with real output",
      "Runs on synthetic data",
    ],
    tools: ["SQL", "SQLite", "Python", "CTEs", "Window functions"],
    image: {
      src: "/work/sql-bookstore-v2.webp",
      alt: "The 10 books that earn the most, from query 02 on the synthetic bookstore database. Random data that shows the query works.",
      width: 1600,
      height: 840,
    },
    summary:
      "A relational schema for an independent bookstore plus 20 business questions answered with joins, CTEs and window functions, each with real output. Runs on synthetic data.",
    stack: ["SQL", "SQLite", "Python"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/sql-bookstore-analytics",
  },
  {
    title: "AI Invoice Extractor",
    theme: "invoice",
    tagline: "LLM invoice fields, validated, doubtful rows flagged",
    built: [
      "Extracts fields from synthetic invoices with an LLM, then checks totals and dates in code",
      "Sends doubtful rows to a review file instead of trusting them",
      "76 tests pass offline; not yet run with a live key",
    ],
    tools: ["Python", "Gemini API", "pytest", "SQLite", "CSV"],
    image: {
      src: "/work/ai-invoice-v2.webp",
      alt: "Twelve synthetic invoices from a dry run: 6 written and 6 sent to review, with the reasons. Fixture answers, not Gemini.",
      width: 1600,
      height: 840,
    },
    summary:
      "Reads synthetic invoices, extracts fields with an LLM, validates totals and dates, and sends doubtful rows to a review file. Tests run offline; not yet run with a live key.",
    stack: ["Python", "Gemini API", "pytest"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/ai-invoice-extractor",
  },
  {
    title: "Handbook RAG Chatbot",
    theme: "docs",
    built: [
      "Answers questions about handbook pages and shows the exact passages it used",
      'Refuses with "I can\'t find that in the documents" when the pages do not cover the question',
      "Runs offline in demo mode; the Gemini path is written but not yet run with a live key",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Gemini API",
      "RAG",
      "Vercel",
    ],
    tagline: "Answers with citations, refuses when it cannot",
    image: {
      src: "/work/handbook-rag.webp",
      alt: "Ask the Handbook page answering a password question with numbered citations to the handbook passages.",
      width: 900,
      height: 760,
    },
    summary:
      "Answers questions over openly licensed handbook pages, cites the source for each answer, and refuses when the documents do not cover the question.",
    stack: ["Next.js", "TypeScript", "Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/handbook-rag-chatbot",
    demo: "https://handbook-rag-chatbot.vercel.app",
  },
  {
    title: "RAG Eval Harness",
    theme: "eval",
    built: [
      "Scores the chatbot on 40 test questions: retrieval, answers, citations and refusals",
      "Compares two retrieval settings side by side and writes the table, the misses and the caveats",
      "Offline replay works and 11 tests cover the scoring and retry code; results shown are fixtures, not a live run",
    ],
    tools: ["TypeScript", "Node.js", "LLM evaluation", "Gemini API", "sharp"],
    tagline: "Scores a RAG chatbot across two configurations",
    image: {
      src: "/work/rag-eval-v2.webp",
      alt: "Diagram of a RAG evaluation run: 40 questions, one runner, cached answers, scoring and reports. The live Gemini path is written but has never been run.",
      width: 1600,
      height: 840,
    },
    summary:
      "Scores the RAG chatbot on retrieval, answers, citations and refusals across two configurations. Offline replay works; results shown are fixtures, not a live run.",
    stack: ["TypeScript", "Node", "LLM evaluation"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/rag-eval-harness",
  },
  {
    title: "SQL MCP Server",
    theme: "shield",
    tagline: "Read-only database access for AI assistants",
    built: [
      "MCP server that lets an AI assistant query the bookstore database, read-only",
      "Security tests check that writes and injection attempts are rejected",
      "102 tests pass; includes a client session",
    ],
    tools: ["Python", "MCP", "SQLite", "pytest"],
    image: {
      src: "/work/sql-mcp-v2.webp",
      alt: "Diagram of how a call stays read-only in the SQL MCP server: three checks, and a DROP TABLE request being refused. Diagram from the README.",
      width: 1600,
      height: 840,
    },
    summary:
      "A read-only MCP server over the bookstore database. Security tests check that writes and injection attempts are rejected.",
    stack: ["Python", "MCP", "SQLite"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/sql-mcp-server",
  },
  {
    title: "Job Alert Automation",
    theme: "bell",
    tagline: "Daily job digest scored against my profile",
    built: [
      "Fetches postings and scores fit against a saved profile with an LLM",
      "Ships both an n8n workflow and a scheduled Python script",
      "Dry run works on made-up postings; not run with a live key",
    ],
    tools: ["Python", "n8n", "Gemini API", "GitHub Actions"],
    image: {
      src: "/work/job-alert-v2.webp",
      alt: "A job digest from a dry run: four made-up postings with hand-written scores. Synthetic postings, not from Gemini.",
      width: 1600,
      height: 840,
    },
    summary:
      "A daily job digest: fetches postings, scores fit against my profile with an LLM, and prints the best matches. Includes an n8n workflow and a scheduled script. Dry run works on made-up postings; not run with a live key.",
    stack: ["Python", "n8n", "Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/job-alert-automation",
  },
  {
    title: "csv-doctor",
    theme: "csv",
    tagline: "Profile a messy CSV, save a cleaned copy",
    built: [
      "Command-line tool that profiles a CSV and writes a report of what is wrong",
      "Saves a cleaned copy and never touches the original file",
      "Tested with pytest and type-checked in CI",
    ],
    tools: ["Python", "pandas", "pytest", "mypy", "GitHub Actions"],
    image: {
      src: "/work/csv-doctor-v2.webp",
      alt: "Before and after counts and 37 changes by step from csv-doctor on the synthetic messy sample. Numbers from the committed README run.",
      width: 1600,
      height: 840,
    },
    summary:
      "A command-line tool that profiles a messy CSV, writes a report and saves a cleaned copy without touching the original.",
    stack: ["Python", "pandas", "pytest"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/csv-doctor",
  },
  {
    title: "Job Fit Extension",
    theme: "score",
    built: [
      "Press Alt+Shift+F on a job page for a 0-10 fit score against a saved profile, with matched skills and gaps",
      "Chrome Manifest V3 extension with an options page; runs offline in mock mode",
      "Tested offline in CI; the live Gemini call is untested",
    ],
    tools: ["JavaScript", "Chrome Manifest V3", "Gemini API", "GitHub Actions"],
    tagline: "Alt+Shift+F on a job page for a fit score",
    image: {
      src: "/work/job-fit.webp",
      alt: "Chrome extension panel over a fictional job post, showing a 5 out of 10 fit score with matched skills and gaps.",
      width: 1084,
      height: 705,
    },
    summary:
      "A Chrome extension: press Alt+Shift+F on a job page to get a 0-10 fit score, matched skills and gaps. Tested in mock mode; the live Gemini call is untested.",
    stack: ["JavaScript", "Chrome extension", "Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/job-fit-extension",
  },
  {
    title: "Keyboard Cheatsheet",
    theme: "keys",
    built: [
      "Searchable shortcuts for Windows 11, VS Code, Excel and Chrome, usable entirely from the keyboard",
      'Every search word must match, so "ctrl shift p" finds the VS Code palette; Enter copies the shortcut',
      "Light and dark themes with a phone layout, and tests that run in CI",
    ],
    tools: ["JavaScript", "HTML", "CSS", "GitHub Actions", "Vercel"],
    tagline: "Searchable shortcuts, usable without a mouse",
    image: {
      src: "/work/keyboard-v2.webp",
      alt: "Keyboard cheatsheet in dark mode: a search box with ctrl shift typed, app filters for Windows 11, VS Code, Excel and Chrome, and matching shortcuts.",
      width: 1400,
      height: 967,
    },
    summary:
      "A searchable page of Windows, VS Code, Excel and Chrome shortcuts you can use without a mouse.",
    stack: ["JavaScript", "HTML", "CSS"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/keyboard-cheatsheet",
    demo: "https://keyboard-cheatsheet.vercel.app",
  },
  {
    title: "Excel Automation Scripts",
    theme: "cells",
    tagline: "Merge, de-duplicate and check workbooks by script",
    built: [
      "Scripts to merge workbooks, remove duplicates, check required columns and flag anomalies",
      "Pivot-style summaries built in code",
      "Each script has sample files and tests; 40 tests pass",
    ],
    tools: ["Python", "openpyxl", "pandas", "pytest"],
    image: {
      src: "/work/excel-automation-v2.webp",
      alt: "The highlighted workbook and the pivot table from the sample outputs of the Excel scripts. Synthetic data.",
      width: 1600,
      height: 840,
    },
    summary:
      "Small scripts to merge workbooks, remove duplicates, check required columns, build pivot summaries and flag anomalies. Each has sample files and tests.",
    stack: ["Python", "openpyxl", "pandas"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/excel-automation-scripts",
  },
  {
    title: "Prompt Library",
    theme: "prompt",
    tagline: "Reusable prompts for data tasks",
    built: [
      "Five prompt templates for tasks such as cleaning a column and writing SQL",
      "A small script fills the templates; dry run prints the final prompt",
      "30 tests pass; example outputs are marked as not run with a live key",
    ],
    tools: ["Python", "Prompt engineering", "Gemini API", "pytest"],
    image: {
      src: "/work/prompt-library-v2.webp",
      alt: "A prompt template with placeholders and the filled prompt that a dry run prints. Real dry-run output, not a model reply.",
      width: 1600,
      height: 840,
    },
    summary:
      "Five prompt templates for data tasks such as cleaning a column and writing SQL, with a small script to fill them. Example outputs are marked as not run with a live key.",
    stack: ["Prompt engineering", "Python", "Gemini API"],
    status: "done",
    repo: "https://github.com/YazanAlshareef/prompt-library",
  },
  {
    title: "BlindSpot",
    theme: "sun",
    art: "glare",
    tagline: "Does solar glare make intersection crashes worse?",
    summary:
      "A university machine learning study of whether sun glare changes how severe an intersection crash is, using South Australian crash data. The honest result: glare added no meaningful predictive gain.",
    built: [
      "Cleaned 36,731 rain-free South Australian intersection crashes from 2018 to 2024 and fixed a deduplication problem across overlapping extracts",
      "Built a glare feature from sun position (pvlib) and each driver's heading, and compared 7 models with and without it",
      "Result: PR AUC change of +0.0003 (95% interval -0.0011 to +0.0019), so no meaningful gain; a crash-type claim was retracted after checking",
    ],
    tools: ["Python", "scikit-learn", "pandas", "pvlib", "Jupyter"],
    image: {
      src: "/work/blindspot.webp",
      alt: "Four charts from the BlindSpot study: crash severity by sun condition, a diagram of the glare score, odds ratios for real versus placebo glare, and precision of the model against simple rules.",
      width: 1608,
      height: 1008,
    },
    stack: ["Python", "scikit-learn", "pandas"],
    status: "done",
    codeNote: "University work, code is not public.",
  },
];

/** One line per project on what it shows an employer. */
const PROOF: Record<string, string> = {
  BridgeKnowledge:
    "Shows I can build and ship a full-stack app with a database and an AI fallback.",
  FinWise:
    "Shows I can turn an idea into a working product: an API, a server-side key and a two-language interface.",
  "Pokemon Game in C++":
    "Shows object-oriented C++ design, backed by unit tests and CI.",
  BlindSpot:
    "Shows careful ML work: I checked my own result and reported that glare did not help.",
  "Handbook RAG Chatbot":
    "Shows I can ground an AI answer in source pages, cite them, and refuse when they do not cover the question.",
  "RAG Eval Harness":
    "Shows I measure an AI app instead of trusting it.",
  "AI Invoice Extractor":
    "Shows I check AI output with rules and send doubtful results to a person.",
  "SQL MCP Server":
    "Shows I can give an AI tool database access safely: read-only, with layered checks.",
  "Excel Sales Dashboard":
    "Shows I can turn messy sales data into a logged, cleaned workbook and a dashboard.",
  "Quran Memorization Tracker":
    "Shows I can build a two-role app, teacher and student, with an Arabic interface.",
  "Keys of Dunya":
    "Shows I can clean and structure Arabic text data and build a multilingual reader.",
  "Job Fit Extension":
    "Shows I can build a browser extension and test its logic.",
  "Job Alert Automation":
    "Shows I can automate a daily workflow with a scheduled job.",
  "SQL Bookstore Analytics":
    "Shows I can write joins, CTEs and window queries and check what they return.",
  "csv-doctor":
    "Shows I can clean messy data with a repeatable tool that keeps the original untouched.",
  "Excel Automation Scripts":
    "Shows I can automate repetitive spreadsheet work with scripts and tests.",
  "Prompt Library":
    "Shows I can manage prompts as reusable templates for data tasks.",
  "Keyboard Cheatsheet":
    "Shows I can build a small, keyboard-first web tool.",
};

const RANK = [
  "BridgeKnowledge",
  "FinWise",
  "Pokemon Game in C++",
  "BlindSpot",
  "Handbook RAG Chatbot",
  "RAG Eval Harness",
  "AI Invoice Extractor",
  "SQL MCP Server",
  "Excel Sales Dashboard",
  "Quran Memorization Tracker",
  "Keys of Dunya",
  "Job Fit Extension",
  "Job Alert Automation",
  "SQL Bookstore Analytics",
  "csv-doctor",
  "Excel Automation Scripts",
  "Prompt Library",
  "Keyboard Cheatsheet",
];

/** Ordered by how complex and impressive each one is: BridgeKnowledge, FinWise and the C++ game first. */
export const projects: Project[] = RANK.map((t) => {
  const p = projectList.find((x) => x.title === t);
  if (!p) throw new Error(`RANK names a project that does not exist: ${t}`);
  return { ...p, proof: PROOF[t] };
});

export const next: Project[] = [
  {
    title: "Internship Tracker",
    summary:
      "A full-stack app to track internship applications, with per-user data protection and an AI pitch tailoring button.",
    stack: ["Next.js", "Supabase", "Gemini API"],
    status: "planned",
  },
];

export const skills: { name: string; used: string; enables: string }[] = [
  {
    name: "Python and pandas",
    used: "csv-doctor, Excel Automation Scripts, AI Invoice Extractor",
    enables:
      "Clean, merge and check messy files with a script instead of by hand.",
  },
  {
    name: "SQL",
    used: "SQL Bookstore Analytics (20 questions with joins, CTEs, window functions), SQL MCP Server",
    enables:
      "Answer business questions straight from a database and show the output.",
  },
  {
    name: "Excel and openpyxl",
    used: "Excel Sales Dashboard: 8,495 cleaned rows, nine logged rules, filterable dashboard",
    enables:
      "Give a team a workbook they can filter, where every number traces to raw rows.",
  },
  {
    name: "LLM APIs and prompting",
    used: "AI Invoice Extractor, Prompt Library, FinWise (Gemini)",
    enables:
      "Turn unstructured text into structured fields, then validate it in code.",
  },
  {
    name: "RAG and LLM evaluation",
    used: "Handbook RAG Chatbot, RAG Eval Harness (40 test questions)",
    enables:
      "Build a chatbot that cites its sources, and measure whether it is any good.",
  },
  {
    name: "MCP",
    used: "SQL MCP Server with security tests for writes and injection",
    enables: "Give AI assistants safe, read-only access to company data.",
  },
  {
    name: "TypeScript, React and Next.js",
    used: "FinWise, Quran Memorization Tracker, Keys of Dunya, Handbook RAG Chatbot",
    enables: "Ship a working web front end and API, in English and Arabic.",
  },
  {
    name: "Testing and CI",
    used: "pytest and GitHub Actions across the Python and TypeScript repos",
    enables:
      "Merge changes with confidence because checks run on every pull request.",
  },
  {
    name: "scikit-learn",
    used: "BlindSpot, a machine learning study at university",
    enables: "Train and compare models on real-world data.",
  },
];

/** In demand in AI, data and fintech roles, but not yet backed by a project. Shown separately and labelled as not claimed. */
export const learning = [
  "Power BI or Tableau",
  "A cloud platform (AWS, Azure or GCP)",
  "Docker",
  "PyTorch",
  "Vector databases",
];

/** What the projects add up to, framed as case studies (problem, messy input, method, checked result, limits). */
export const overviewIntro =
  "Each project here is a small case study: a real problem, messy input, a method I can explain, a result I checked, and the limits stated up front. That is what a data or AI team needs from a junior: take messy input, build something that runs, and say honestly where it breaks.";

export const overview: { ability: string; value: string; proof: string }[] = [
  {
    ability: "Clean it",
    value:
      "Less time lost to manual spreadsheet work, and numbers a team can trace back to raw rows.",
    proof: "csv-doctor, Excel Sales Dashboard, SQL Bookstore Analytics",
  },
  {
    ability: "Build it",
    value:
      "Working software that people can open, in two languages, from front end to API to database.",
    proof: "BridgeKnowledge, FinWise, Quran Memorization Tracker",
  },
  {
    ability: "Check it",
    value:
      "AI features that cite sources, refuse when unsure and are scored on test questions before anyone relies on them.",
    proof: "Handbook RAG Chatbot, RAG Eval Harness, AI Invoice Extractor",
  },
  {
    ability: "Say what failed",
    value:
      "A result reported as it came out, including the one where glare added nothing, so a manager can trust the rest.",
    proof: "BlindSpot",
  },
];

export type Job = {
  role: string;
  org: string;
  /** Leave out until confirmed. */
  when?: string;
  facts: string[];
  photos?: Photo[];
};

/** From the resume. Numbers marked "about" are my own estimates. Add `photo` once an approved, location-free photo exists. */
export const experience: Job[] = [
  {
    role: "Cafe Manager and Sales Assistant",
    org: "The Orient Cafe",
    when: "Jun 2025 to Dec 2025",
    facts: [
      "Set up and ran the POS system, entering menu items and prices, for a cafe making 150+ drinks a day",
      "Managed inventory, counted stock, ordered supplies and handled sales reports",
    ],
    photos: cafePhotos,
  },
  {
    role: "Interpreter",
    org: "TheBigWord",
    when: "Jun 2023 to Jan 2024",
    facts: [
      "Interpreted English to Arabic live across 60+ training sessions with zero complaints",
      "Supported 1000+ students through practice tests, work associated with a 24% improvement in test scores",
    ],
  },
  {
    role: "Sales Assistant",
    org: "Jarir Bookstore, Saudi Arabia",
    when: "Feb 2022 to Jan 2023",
    facts: [
      "Exceeded sales targets by 16% while serving 200+ customers a day",
      "Managed stock across 2,000+ products: checked deliveries against paperwork, ran stocktakes, restocked shelves",
    ],
  },
  {
    role: "Sales Assistant, later Sales Manager (family business)",
    org: "Honey and Health, Saudi Arabia",
    facts: [
      "Did a bit of everything: customers, stock, packing and point-of-sale",
      "Set up packing and cleaning routines that cut packing time by 20%, and trained 20+ new staff on filling, cleaning and packing",
      "Created a low-cost small box for tasting 12 types of honey that lifted sales by 20%, and kept customer records to follow up regular buyers",
    ],
  },
  {
    role: "Casual agency and site work",
    org: "Adelaide, South Australia",
    when: "Aug 2026 to present",
    facts: [
      "Unloaded trucks and stocked aisles in a team of 3, about 200 to 400 cartons a shift, from 7am",
      "Sorted, scanned and loaded parcels against manifests at a freight depot, working to cut-off times",
      "Worked a school building site in full PPE every shift, including my own steel cap boots",
      "Also: event hire (marquees), a convention centre (pump in, pump out and removals), kitchen hand and cleaner including aged care, and civil labouring",
    ],
    photos: agencyPhotos,
  },
];
