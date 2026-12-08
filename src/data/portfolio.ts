export type ViewMode = 'portfolio' | 'explore';

export type PortfolioSectionId =
  | 'top'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'contact';

export type ArchiveCategory = 'all' | 'ai' | 'web' | 'algorithms' | 'internship';

export interface ArchiveWork {
  id: string;
  title: string;
  subtitle: string;
  mobileTitle: string;
  kicker: string;
  mobileKicker: string;
  badge: string;
  badgeTone: 'lime' | 'cobalt' | 'dark' | 'terracotta';
  description: string;
  mobileDescription: string;
  categories: Exclude<ArchiveCategory, 'all'>[];
  year: number;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  footerMeta: string;
  searchKeywords: string;
  cardVariant: 'agri' | 'surface' | 'dark' | 'wide';
  metrics?: { label: string; highlight?: boolean }[];
  highlights: string[];
  architectureSummary: string;
}

export interface ExperienceItem {
  id: string;
  indexLabel: string;
  organization: string;
  role: string;
  period: string;
  projectTitle: string;
  repoUrl: string;
  liveUrl?: string;
  summary: string;
  stack: string[];
  bullets: string[];
  metrics?: { label: string; highlight?: boolean }[];
  accordionTitle: string;
  details: { label: string; text: string }[];
}

export const ARCHIVE_WORKS: ArchiveWork[] = [
  {
    id: 'agriseva-ai',
    title: 'AgriSeva AI — Intelligent Farming Assistant',
    subtitle: 'AgriSeva AI',
    mobileTitle: 'AgriSeva AI — Farming Assistant',
    kicker: 'FINAL YEAR PROJECT · 2026',
    mobileKicker: 'FINAL YEAR · AI AGENTS',
    badge: 'AI Agents',
    badgeTone: 'lime',
    description:
      'Multi-agent agricultural assistance platform with Crop Health, Weather, Market Price, Government Scheme, and Finance Agents localized in English, Hindi, and Tamil.',
    mobileDescription:
      'Crop Health, Weather, Market, Scheme & Finance Agents in EN, HI & TA.',
    categories: ['ai', 'web'],
    year: 2026,
    stack: ['React 19', 'TypeScript', 'Google Gemini', 'Firebase', 'Node.js', 'OpenWeatherMap'],
    repoUrl: 'https://github.com/harishV2005/agentic',
    footerMeta: 'EN · HI · TA',
    searchKeywords:
      'agriseva ai farming assistant react 19 typescript node express google gemini firebase firestore openweathermap crop disease weather market scheme finance',
    cardVariant: 'agri',
    highlights: [
      'Crop disease image analysis with Gemini Vision',
      'Crop Health, Weather, Market Price, Gov Scheme & Finance Agents',
      'Predictive yield & NPK nutrient planning',
      'Interactive district map & crop calendar',
      'Multilingual support in English, Hindi, and Tamil',
      'Firebase Authentication & Firestore persistence',
    ],
    architectureSummary:
      'Built on React 19 + TypeScript with an Express backend orchestrating specialized Google Gemini workflows, OpenWeatherMap telemetry, and Firebase Firestore storage.',
  },
  {
    id: 'calculus-hub',
    title: 'Calculus Hub — Mathematics Q&A Community',
    subtitle: 'Calculus Hub',
    mobileTitle: 'Calculus Hub — Math Q&A',
    kicker: 'TEAM PROJECT · 2025',
    mobileKicker: 'TEAM PROJECT · KATEX',
    badge: 'KaTeX + Supabase',
    badgeTone: 'cobalt',
    description:
      'Collaborative Q&A platform for mathematics learners featuring KaTeX equation rendering, math symbol picker, community voting, and multilingual translation.',
    mobileDescription:
      'Collaborative math Q&A with KaTeX rendering, symbol picker, and Supabase.',
    categories: ['web'],
    year: 2025,
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'KaTeX'],
    repoUrl: 'https://github.com/harishV2005/calculus-hub',
    footerMeta: 'Team Lead & Frontend',
    searchKeywords:
      'calculus hub mathematics q&a stack overflow react typescript tailwind supabase katex math symbol picker voting',
    cardVariant: 'surface',
    highlights: [
      'Real-time KaTeX mathematical equation rendering',
      'Interactive math symbol picker for rapid authoring',
      'User authentication & question search/sorting',
      'Community voting & attachment support',
      'Multilingual translation across threads',
    ],
    architectureSummary:
      'Led team planning and frontend engineering in React & TypeScript, pairing KaTeX rendering with Supabase authentication and database queries.',
  },
  {
    id: 'tracelab',
    title: 'TraceLab — Interactive Algorithm Visualizer',
    subtitle: 'TraceLab',
    mobileTitle: 'TraceLab — Algorithm Visualizer',
    kicker: 'PERSONAL PROJECT · 2025',
    mobileKicker: 'PERSONAL · ALGORITHMS',
    badge: 'DSA Visualizer',
    badgeTone: 'dark',
    description:
      'Step-by-step execution visualizer for sorting and searching algorithms with live variable tracking, custom input arrays, and Java, C++, and Python code views.',
    mobileDescription:
      'Step-by-step sorting & searching visualizer with Java, C++ & Python views.',
    categories: ['algorithms', 'web'],
    year: 2025,
    stack: ['React 19', 'TypeScript', 'Vite', 'Motion'],
    repoUrl: 'https://github.com/harishV2005/Learn_algorithm',
    liveUrl: 'https://tracelab-1.ai.studio/#alg=quick&arr=29,10,14,37,13,22,8&target=14',
    footerMeta: 'Java · C++ · Python',
    searchKeywords:
      'tracelab algorithm visualizer bubble selection insertion merge quick sort linear binary search java c++ python react 19 typescript vite motion',
    cardVariant: 'dark',
    highlights: [
      'Bubble, Selection, Insertion, Merge & Quick Sort',
      'Linear Search & Binary Search execution traces',
      'Live variable tracking synchronized with code lines',
      'Side-by-side Java, C++, and Python implementations',
      'Play, pause, step, reset, and custom input arrays',
    ],
    architectureSummary:
      'Deterministic step-snapshot engine built with React 19, TypeScript, Vite, and Motion to animate array mutations and highlight active pointers.',
  },
  {
    id: 'parkease',
    title: 'ParkEase — Smart Parking Management',
    subtitle: 'ParkEase',
    mobileTitle: 'ParkEase — Smart Parking',
    kicker: 'INFOSYS INTERNSHIP · 2025–2026',
    mobileKicker: 'INFOSYS INTERNSHIP',
    badge: 'Internship',
    badgeTone: 'terracotta',
    description:
      'Multi-role React frontend for drivers, administrators, and parking providers featuring reusable components, auth workflows, and structured dashboard navigation.',
    mobileDescription:
      'Multi-role React UI for drivers, administrators, and parking providers.',
    categories: ['internship', 'web'],
    year: 2026,
    stack: ['React', 'JavaScript', 'React Router', 'CSS', 'Git / GitHub'],
    repoUrl: 'https://github.com/harishV2005/park_ease',
    footerMeta: 'Infosys',
    searchKeywords:
      'parkease smart parking management infosys frontend developer intern react javascript css react router git github',
    cardVariant: 'surface',
    highlights: [
      'Role-specific React interfaces for drivers, providers & admins',
      'Reusable modular frontend component library',
      'Login and registration workflow UI',
      'Structured dashboard navigation and profile management',
    ],
    architectureSummary:
      'Developed during the Infosys Frontend Developer Internship (Dec 2025 – Feb 2026) using React, React Router, and modular CSS architecture.',
  },
  {
    id: 'salary-predictor',
    title: 'Tech Salary Predictor — Linear Regression App',
    subtitle: 'Tech Salary Predictor',
    mobileTitle: 'Tech Salary Predictor',
    kicker: 'EDUNET FOUNDATION INTERNSHIP · 2025',
    mobileKicker: 'EDUNET INTERNSHIP · ML',
    badge: 'Machine Learning',
    badgeTone: 'terracotta',
    description:
      'Estimates technology-sector salaries from domain, years of experience, and prediction year using Pandas preprocessing, LabelEncoder, Scikit-learn, and Streamlit.',
    mobileDescription:
      'Linear Regression model in Python & Streamlit (R²: 0.805).',
    categories: ['internship', 'ai'],
    year: 2025,
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit', 'Pickle'],
    repoUrl: 'https://github.com/harishV2005/salary-predictor',
    liveUrl: 'https://harish-venkatachalam-tech-salary-predictor.hf.space/',
    footerMeta: 'Edunet Foundation',
    searchKeywords:
      'tech salary predictor edunet foundation machine learning intern python pandas scikit-learn linear regression streamlit pickle r2 mse',
    cardVariant: 'wide',
    metrics: [
      { label: 'R²: 0.805', highlight: true },
      { label: 'MSE: 83,755,401.02', highlight: false },
    ],
    highlights: [
      'Dataset cleaning and preprocessing with Pandas',
      'Categorical feature encoding via LabelEncoder',
      'Linear Regression model trained in Scikit-learn',
      'Model evaluation verified at R² = 0.805 and MSE = 83,755,401.02',
      'Interactive prediction web interface built with Streamlit',
    ],
    architectureSummary:
      'Built during the Edunet Foundation Machine Learning Internship (Jul 2025 – Sep 2025), serializing the trained regression pipeline with Pickle for Streamlit inference.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys',
    indexLabel: 'EXPERIENCE 01',
    organization: 'Infosys',
    role: 'Frontend Developer Intern',
    period: 'December 2025 – February 2026',
    projectTitle: 'Project: ParkEase — Smart Parking Management',
    repoUrl: 'https://github.com/harishV2005/park_ease',
    summary:
      'Developed a multi-role smart parking management application using React, focusing on a structured user experience for drivers, administrators and parking providers.',
    stack: ['React', 'JavaScript', 'CSS', 'React Router', 'Git / GitHub'],
    bullets: [
      'Developed role-specific React interfaces.',
      'Created reusable frontend components.',
      'Implemented login and registration interface workflows.',
      'Structured dashboard navigation and user profile management.',
      'Contributed to the development of a smart parking application.',
    ],
    accordionTitle: 'ParkEase — Implementation & Role Architecture',
    details: [
      {
        label: 'Overview',
        text: 'Frontend architecture for a multi-role parking management portal separating views for drivers, parking providers, and system administrators.',
      },
      {
        label: 'My Contribution',
        text: 'Built modular React components, route-guarded navigation with React Router, authentication UI flows, and profile management screens.',
      },
      {
        label: 'Implementation Details',
        text: 'Structured component hierarchy, clean CSS layout grids, and role-based dashboard views.',
      },
    ],
  },
  {
    id: 'edunet',
    indexLabel: 'EXPERIENCE 02',
    organization: 'Edunet Foundation',
    role: 'Machine Learning Intern',
    period: 'July 2025 – September 2025',
    projectTitle: 'Project: Tech Salary Predictor',
    repoUrl: 'https://github.com/harishV2005/salary-predictor',
    liveUrl: 'https://harish-venkatachalam-tech-salary-predictor.hf.space/',
    summary:
      'Built a machine learning application that estimates technology-sector salaries based on professional domain, years of experience and prediction year.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit', 'Pickle'],
    metrics: [
      { label: 'R²: 0.805', highlight: true },
      { label: 'MSE: 83,755,401.02', highlight: false },
    ],
    bullets: [
      'Performed dataset preprocessing using Pandas.',
      'Implemented categorical encoding using LabelEncoder.',
      'Developed a Linear Regression model.',
      'Evaluated model performance using MSE and R².',
      'Built an interactive Streamlit application.',
    ],
    accordionTitle: 'Tech Salary Predictor — Pipeline & Model Details',
    details: [
      {
        label: 'Overview',
        text: 'End-to-end regression pipeline estimating technology salaries from domain, experience, and target prediction year.',
      },
      {
        label: 'My Contribution',
        text: 'Cleaned dataset with Pandas, encoded categorical features via LabelEncoder, trained Linear Regression in Scikit-learn, serialized with Pickle, and deployed an interactive Streamlit UI.',
      },
      {
        label: 'Evaluation',
        text: 'Verified model fit at R² = 0.805 and MSE = 83,755,401.02.',
      },
    ],
  },
];

export const ABOUT_CHARACTERISTICS = [
  {
    num: '01',
    title: 'Problem Solver',
    description: 'Enjoys breaking down complex problems into practical solutions.',
    dotClass: 'bg-accent-lime border border-light-on-surface',
    surfaceClass: 'bg-light-surface-container dark:bg-dark-surface-container',
  },
  {
    num: '02',
    title: 'Fast Learner',
    description: 'Quickly adapts to new frameworks, technologies and development environments.',
    dotClass: 'bg-accent-cobalt',
    surfaceClass: 'bg-light-surface-container-low dark:bg-dark-surface-container-low',
  },
  {
    num: '03',
    title: 'Team Player',
    description: 'Collaborates on projects and contributes to shared development goals.',
    dotClass: 'bg-accent-terracotta',
    surfaceClass: 'bg-light-surface-container-low dark:bg-dark-surface-container-low',
  },
  {
    num: '04',
    title: 'Detail Oriented',
    description: 'Values clean code, structured applications and thoughtful user experiences.',
    dotClass: 'bg-light-on-surface dark:bg-dark-on-surface',
    surfaceClass: 'bg-light-surface-container dark:bg-dark-surface-container',
  },
];

export const TECH_CATEGORIES = [
  {
    title: 'WEB DEVELOPMENT',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'DATABASE',
    items: ['MySQL', 'Supabase', 'Firebase'],
  },
  {
    title: 'CORE COMPUTER SCIENCE',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks'],
  },
  {
    title: 'DEVELOPMENT TOOLS',
    items: ['Git', 'GitHub', 'JDBC', 'n8n'],
  },
  {
    title: 'AI & EMERGING TECH',
    items: ['Google Gemini', 'Google AI Studio', 'Generative AI', 'AI Automation Workflows'],
  },
  {
    title: 'DESIGN & PRODUCTIVITY',
    items: ['Canva', 'StarUML', 'Google Stitch', 'Cursor'],
  },
];

export const MILESTONES_SECONDARY = [
  { index: '02 / CONSISTENCY', title: 'LeetCode 100-Day Badge' },
  { index: '03 / ATHLETICS', title: 'Gold Medal — National-Level Karate Championship' },
  { index: '04 / CLOUD', title: 'AWS Cloud Practitioner Essentials' },
  { index: '05 / CORE JAVA', title: 'Programming in Java — NPTEL' },
];

export const CERTIFICATIONS = [
  { name: 'Programming in Java — NPTEL', issuer: 'NPTEL' },
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS' },
  { name: 'Software Engineering and Agile Software Development', issuer: 'AGILE' },
  { name: 'Generative AI Fluency', issuer: 'GEN AI' },
];
