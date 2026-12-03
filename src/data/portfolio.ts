export interface ContactConfig {
  name: string;
  brand: string;
  portfolioBrand: string;
  logoText: string;
  title: string;
  location: string;
  university: string;
  degree: string;
  academicPeriod: string;
  academicProgress: string;
  githubUrl: string;
  githubUsername: string;
  githubReposUrl: string;
  linkedinUrl: string;
  email: string;
  /** Add your WhatsApp phone number in international format without + or spaces (e.g., "923001234567") when you choose to publish it */
  whatsappNumber: string;
  /** Place your real CV PDF in /public/Muhammad_Mubashir_CV.pdf */
  resumePdfPath: string;
}

export const PORTFOLIO_CONFIG: ContactConfig = {
  name: 'Muhammad Mubashir',
  brand: 'Mubi Not Found',
  portfolioBrand: 'MubiNotFound',
  logoText: 'MUBI.NOTFOUND',
  title: 'Software Engineering Student',
  location: 'Karachi, Pakistan',
  university: 'Sindh Madressatul Islam University (SMIU)',
  degree: 'Bachelor of Software Engineering',
  academicPeriod: '2024 – Present',
  academicProgress: '6th semester completed, 3 semesters remaining',
  githubUrl: 'https://github.com/mubinotfound',
  githubUsername: 'mubinotfound',
  githubReposUrl: 'https://github.com/mubinotfound?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/mubinotfound/',
  email: 'mubinotfound@gmail.com',
  whatsappNumber: '03108825335',
  resumePdfPath: '/Muhammad_Mubashir_CV.pdf',
};

export const PROFILE_IMAGE_PATH = '/src/assets/images/mubashir_profile_portrait_1796196842265.png';

export const PERSONAL_BRAND = {
  brandHeading: 'MubiNotFound',
  name: 'Muhammad Mubashir',
  tagline: 'Exploring Technology. Building Ideas. Creating Impact.',
  subtitle: 'Software Engineering Student AI & Data Science Enthusiast',
  heroDescription:
    'An aspiring technology professional interested in cybersecurity, data analytics, artificial intelligence, and modern software systems.',
  mainHeadline:
    'Software Engineering Student Exploring AI, Data Science, Cybersecurity & Emerging Technologies',
  availability: 'Open to Internship Opportunities',
  summaryParagraphs: [
    'I am Muhammad Mubashir, a Software Engineering student at Sindh Madressatul Islam University (SMIU), Karachi.',
    'I have practical experience in client communication, sales support, and quality inspection, along with academic exposure to Python programming, data science, machine learning, software engineering practices, and database concepts.',
    'I am particularly interested in developing my career in Cybersecurity and Data Analytics while continuing to explore Artificial Intelligence, Machine Learning, and emerging technologies.',
    'I enjoy learning through practical projects, solving problems, understanding technology, and continuously improving my technical and professional abilities.',
  ],
  finalStatement:
    'I am Muhammad Mubashir — a Software Engineering student passionate about cybersecurity, data analytics, artificial intelligence, and emerging technologies. I believe in continuous learning, practical experimentation, and building a future through technology.',
  heroSummaryStrip: [
    { label: 'Degree & University', value: 'BS Software Engineering · SMIU' },
    { label: 'Academic Standing', value: '6th Semester Completed' },
    { label: 'Core Focus', value: 'AI, ML & Data Science' },
    { label: 'Career Direction', value: 'Cybersecurity & Data Analytics' },
  ],
};

export const ABOUT_EXISTING_FOUNDATIONS = [
  'Academic learning in software engineering fundamentals',
  'Practical machine learning & NLP classification projects',
  'Python programming fundamentals & Jupyter workflows',
  'Data preprocessing and introductory data analysis',
  'Academic database exposure (PostgreSQL & MongoDB)',
  'Software architecture and software re-engineering concepts',
  'Professional workplace experience in client communication, sales support, and quality inspection',
];

export const ABOUT_EXPLORING_AREAS = [
  {
    name: 'Cybersecurity',
    note: 'Digital threats, security fundamentals, and resilient systems',
  },
  {
    name: 'Data Analytics',
    note: 'Data processing, structured analysis, and insight extraction',
  },
  {
    name: 'Artificial Intelligence',
    note: 'Applied intelligence systems and LLM fundamentals',
  },
  {
    name: 'Machine Learning',
    note: 'Supervised and unsupervised learning pipelines',
  },
  {
    name: 'Cloud Computing',
    note: 'Cloud platforms and modern service infrastructure',
  },
  {
    name: 'Computer Networking',
    note: 'Network communication, protocols, and connectivity',
  },
  {
    name: 'Software Deployment',
    note: 'Moving software smoothly from development to production',
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlight: string;
  details: string;
}

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'smiu-bse',
    degree: 'Bachelor of Software Engineering',
    institution: 'Sindh Madressatul Islam University (SMIU)',
    location: 'Karachi',
    period: '2024 – Present',
    highlight: '6th semester completed, 3 semesters remaining',
    details:
      'Studying software engineering principles, software design and architecture, software re-engineering, software project management, database concepts, and applied programming.',
  },
  {
    id: 'adamjee-hsc',
    degree: 'Higher Secondary Certificate – Pre-Engineering',
    institution: 'Adamjee Government Science College',
    location: 'Karachi',
    period: '2021 – 2023',
    highlight: 'Grade: A (78%)',
    details:
      'Completed pre-engineering coursework in mathematics, physics, and chemistry prior to pursuing Software Engineering.',
  },
  {
    id: 'occident-ssc',
    degree: 'Secondary School Certificate – Science Group',
    institution: 'Occident Grammar School',
    location: 'Karachi',
    period: '2019 – 2021',
    highlight: 'Grade: A1 (98%)',
    details:
      'Completed secondary education in the Science Group with top academic standing.',
  },
];

export interface ExperienceItem {
  id: string;
  positionNumber: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  isCurrent: boolean;
  responsibilities: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'pixelify',
    positionNumber: 'POSITION 01',
    role: 'Team Leader',
    company: 'Pixelify Digital Solutions',
    location: 'Karachi',
    duration: '2024 – Present',
    isCurrent: true,
    responsibilities: [
      'Engage with prospective clients through chat-based platforms.',
      'Understand client requirements and recommend suitable digital services.',
      'Generate and qualify leads.',
      'Conduct personalized client conversations.',
      'Promote digital services through social media.',
      'Maintain professional customer relationships.',
      'Follow up with prospective clients.',
    ],
  },
  {
    id: 'indus-pencil',
    positionNumber: 'POSITION 02',
    role: 'Quality Control Inspector',
    company: 'Indus Pencil Industries (Pvt.) Ltd.',
    location: 'Karachi',
    duration: '2023 – 2024',
    isCurrent: false,
    responsibilities: [
      'Inspect products at different production stages.',
      'Check compliance with company quality standards.',
      'Identify and report product defects.',
      'Maintain inspection records.',
      'Follow workplace safety and hygiene procedures.',
      'Support continuous process improvement.',
    ],
  },
];

export const PROFESSIONAL_SKILLS_GAINED = [
  'Communication',
  'Teamwork',
  'Quality Assurance',
  'Documentation',
  'Reporting',
  'Time Management',
  'Adaptability',
  'Problem-Solving',
];

export interface SkillCategory {
  id: string;
  name: string;
  subtitle: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    subtitle: 'Foundational languages & web markup',
    items: ['Python – Fundamentals', 'C', 'C++', 'HTML', 'CSS'],
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    subtitle: 'Cross-platform mobile fundamentals',
    items: ['Flutter – Fundamentals', 'Dart – Fundamentals'],
  },
  {
    id: 'data-ai',
    name: 'Data Science & Artificial Intelligence',
    subtitle: 'Preprocessing, analysis & ML fundamentals',
    items: [
      'Data Handling',
      'Data Preprocessing',
      'Introductory Data Analysis',
      'Machine Learning Fundamentals',
      'Large Language Models (LLMs)',
    ],
  },
  {
    id: 'software-eng',
    name: 'Software Engineering',
    subtitle: 'Architecture, planning & lifecycle',
    items: [
      'Software Project Management',
      'Software Re-engineering',
      'Software Design and Architecture',
      'Requirements Understanding',
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    subtitle: 'Relational & document data modeling',
    items: ['PostgreSQL – Academic Exposure', 'MongoDB – Academic Exposure'],
  },
  {
    id: 'tools',
    name: 'Tools & Productivity',
    subtitle: 'Version control, notebooks & office tools',
    items: [
      'Jira',
      'Microsoft Excel',
      'Microsoft Word',
      'Microsoft PowerPoint',
      'Git and GitHub',
      'Visual Studio Code',
      'Google Colab',
    ],
  },
];

export type ProjectCategory =
  | 'Artificial Intelligence & Machine Learning'
  | 'Data Science & Analytics'
  | 'Web Development'
  | 'Software Engineering & Architecture'
  | 'Mobile Development'
  | 'Programming & Academic Assignments';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  status: string;
  description: string;
  problemStatement: string;
  technologies: string[];
  mainFeatures: string[];
  contribution: string;
  learningOutcomes: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  visualType: 'image' | 'svg-book' | 'svg-campus' | 'svg-ml' | 'svg-code';
}

export const VERIFIED_PROJECTS: ProjectItem[] = [
  {
    id: 'bbc-news-classification',
    number: '01',
    title: 'BBC News Text Classification',
    category: 'Artificial Intelligence & Machine Learning',
    featured: true,
    status: 'Completed · GitHub Repository',
    description:
      'A machine learning and NLP project that classifies BBC news articles into five categories (World, Business, Crime, Technology, and General) using text preprocessing and a Random Forest classifier.',
    problemStatement:
      'Manual categorization of high-volume news articles across editorial topics is slow and inconsistent without automated natural language classification.',
    technologies: ['Python', 'NLTK', 'TF-IDF', 'Random Forest', 'Scikit-learn', 'Jupyter Notebook'],
    mainFeatures: [
      'Combined title and description preprocessing with NLTK stopword removal and punctuation cleaning',
      'Feature extraction via TfidfVectorizer (up to 10,000 features)',
      'Multi-class classification using Random Forest (200 estimators) across 5 news categories',
      'Includes standalone Python pipeline (main.py), analytical notebook, and project documentation',
    ],
    contribution:
      'Implemented the text-cleaning pipeline, TF-IDF vectorization, Random Forest training/evaluation workflow, and academic project documentation.',
    learningOutcomes: [
      'End-to-end NLP preprocessing and noise reduction with NLTK',
      'Converting unstructured news prose into sparse TF-IDF matrices',
      'Evaluating multi-class ensemble classification workflows',
    ],
    githubUrl: 'https://github.com/mubinotfound/BBC-News-Text-Classification',
    image: '/src/assets/images/project_bbc_nlp_1796196841848.jpg',
    visualType: 'image',
  },
  {
    id: 'book-genre-classification',
    number: '02',
    title: 'Book Genre Classification Using Machine Learning',
    category: 'Artificial Intelligence & Machine Learning',
    featured: true,
    status: 'Academic Project (CV Listed)',
    description:
      'An academic text-classification project listed in my CV that uses book descriptions, data preprocessing, and machine learning models to predict book genres.',
    problemStatement:
      'Organizing large digital book catalogs requires predicting genre labels directly from unstructured synopsis descriptions.',
    technologies: ['Python', 'Machine Learning', 'Text Processing', 'Data Preprocessing'],
    mainFeatures: [
      'Cleans and normalizes raw book description text',
      'Extracts discriminative vocabulary features for genre prediction',
      'Classifies books across multiple literary genres using supervised ML',
    ],
    contribution:
      'Built the preprocessing and supervised text-classification workflow as an academic machine learning project.',
    learningOutcomes: [
      'Practical text preprocessing and feature engineering for classification',
      'Handling class separation across narrative book descriptions',
    ],
    visualType: 'svg-book',
  },
  {
    id: 'syntecxhub-spam-detection',
    number: '03',
    title: 'SMS & Email Spam Detection Pipeline',
    category: 'Artificial Intelligence & Machine Learning',
    featured: true,
    status: 'Completed · GitHub Repository',
    description:
      'An NLP classification pipeline that distinguishes legitimate messages from spam using NLTK regex preprocessing, TF-IDF vectorization, and Multinomial Naive Bayes.',
    problemStatement:
      'Unsolicited spam messages pose communication clutter and phishing risk, requiring fast automated text filtering.',
    technologies: ['Python', 'NLTK', 'TF-IDF', 'MultinomialNB', 'Scikit-learn', 'Pickle'],
    mainFeatures: [
      'Regex and NLTK English stopword cleaning on SMS Spam Collection data',
      'TfidfVectorizer feature matrix (5,000 max features) paired with Multinomial Naive Bayes',
      'Serialized reusable pipeline (spam_classifier_pipeline.pkl) with CLI prediction testing',
    ],
    contribution:
      'Developed the preprocessing pipeline, trained and evaluated the MultinomialNB model, and serialized the inference pipeline.',
    learningOutcomes: [
      'Probabilistic text classification with Naive Bayes',
      'Packaging vectorizer and classifier together for reproducible inference',
    ],
    githubUrl: 'https://github.com/mubinotfound/Syntecxhub_Spam_Detection',
    visualType: 'svg-ml',
  },
  {
    id: 'syntecxhub-customer-segmentation',
    number: '04',
    title: 'Mall Customer Segmentation (K-Means)',
    category: 'Data Science & Analytics',
    featured: true,
    status: 'Completed · GitHub Repository',
    description:
      'An unsupervised machine learning project segmenting mall customers using K-Means clustering, StandardScaler feature scaling, Elbow Method analysis, and cluster profiling.',
    problemStatement:
      'Businesses need data-driven customer segments rather than uniform outreach to tailor marketing strategies effectively.',
    technologies: ['Python', 'Scikit-learn', 'K-Means', 'Pandas', 'StandardScaler', 'Jupyter Notebook'],
    mainFeatures: [
      'Feature normalization using StandardScaler across customer income and spending attributes',
      'Optimal cluster count identification (k=5) via Elbow Method WCSS plot',
      'Cluster profiling and serialized model pipeline (customer_segmentation_model.pkl)',
    ],
    contribution:
      'Executed exploratory analysis, feature scaling, Elbow Method evaluation, cluster profiling, and dataset output export.',
    learningOutcomes: [
      'Applying unsupervised K-Means clustering and interpreting WCSS curves',
      'Translating numerical clusters into actionable customer profiles',
    ],
    githubUrl: 'https://github.com/mubinotfound/Syntecxhub_Customer_Segmentation',
    visualType: 'svg-ml',
  },
  {
    id: 'syntecxhub-salary-prediction',
    number: '05',
    title: 'Salary Prediction with Multiple Linear Regression',
    category: 'Data Science & Analytics',
    featured: false,
    status: 'Completed · GitHub Repository',
    description:
      'A regression modeling project predicting candidate salaries from years of experience, technical test scores, and interview evaluation scores.',
    problemStatement:
      'Estimating consistent compensation ranges requires modeling how multiple candidate evaluation metrics contribute to salary outcomes.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    mainFeatures: [
      'Multi-feature data preparation across experience, test score, and interview score',
      'Data visualization with Matplotlib and Seaborn',
      'Multiple Linear Regression evaluated with RMSE and R-squared metrics',
    ],
    contribution:
      'Built the notebook pipeline covering visualization, train-test splitting, regression modeling, and metric verification.',
    learningOutcomes: [
      'Interpreting regression coefficients, RMSE, and R-squared evaluation',
      'Visualizing feature relationships prior to model fitting',
    ],
    githubUrl: 'https://github.com/mubinotfound/Syntecxhub_Salary_Prediction',
    visualType: 'svg-ml',
  },
  {
    id: 'mubi-fit-zone',
    number: '06',
    title: 'Mubi Fit Zone — 12-Page Fitness Website',
    category: 'Web Development',
    featured: true,
    status: 'Completed · GitHub Repository',
    description:
      'A responsive, 12-page fitness website built purely with HTML5 and CSS3 to practice multi-page information architecture and responsive web design.',
    problemStatement:
      'Structuring a complete multi-section gym and wellness platform cleanly using foundational web standards without framework overhead.',
    technologies: ['HTML5', 'CSS3', 'Responsive Web Design'],
    mainFeatures: [
      '12 dedicated pages including Home, Programs, Strength, Cardio, Yoga, Trainers, Schedule, Pricing, Nutrition, Gallery, and Contact',
      'Shared stylesheet architecture (style.css) for consistent layout and navigation',
      'Responsive breakpoints across desktop, tablet, and mobile screens',
    ],
    contribution:
      'Designed and coded all 12 HTML5 pages and the responsive CSS3 layout system.',
    learningOutcomes: [
      'Semantic HTML5 structuring across a multi-page website',
      'Responsive grid/flexbox styling with pure CSS3',
    ],
    githubUrl: 'https://github.com/mubinotfound/mubi-fit-zone',
    image: '/src/assets/images/project_fitzone_web_1796196843562.jpg',
    visualType: 'image',
  },
  {
    id: 'the-best-barber',
    number: '07',
    title: 'The Best Barber — Modern Grooming Web App',
    category: 'Web Development',
    featured: true,
    status: 'Deployed · Live & GitHub',
    description:
      'A modern responsive web application built with React, TypeScript, Vite, and Tailwind CSS for a grooming brand and deployed live on Vercel.',
    problemStatement:
      'Creating a fast, mobile-friendly digital storefront and service showcase for a local barbershop brand.',
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    mainFeatures: [
      'Responsive single-page web experience tailored for service discovery',
      'Component-based TypeScript UI bundled with Vite',
      'Publicly deployed HTTPS live site on Vercel',
    ],
    contribution:
      'Built and deployed the TypeScript/Vite frontend application to Vercel.',
    learningOutcomes: [
      'Deploying TypeScript React applications to Vercel production hosting',
      'Structuring clean, responsive service presentation interfaces',
    ],
    githubUrl: 'https://github.com/mubinotfound/The-Best-Barber',
    liveUrl: 'https://the-best-barber-one.vercel.app',
    visualType: 'svg-code',
  },
  {
    id: 'pizza-web',
    number: '08',
    title: 'Pizza Web — Next.js Frontend',
    category: 'Web Development',
    featured: false,
    status: 'Completed · GitHub Repository',
    description:
      'A food-ordering storefront web project built with Next.js, TypeScript, and Tailwind CSS.',
    problemStatement:
      'Practicing modern Next.js App Router structure and TypeScript UI components for an interactive food brand layout.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    mainFeatures: [
      'Next.js TypeScript project structure with Tailwind CSS styling',
      'Modular frontend layout components in src/',
    ],
    contribution:
      'Implemented the Next.js TypeScript frontend setup and layout pages.',
    learningOutcomes: [
      'Next.js project configuration and Tailwind CSS integration',
    ],
    githubUrl: 'https://github.com/mubinotfound/Pizza-Web',
    visualType: 'svg-code',
  },
  {
    id: 'crud-app-php',
    number: '09',
    title: 'User-Scoped CRUD System (PHP & MySQL)',
    category: 'Web Development',
    featured: false,
    status: 'Completed · GitHub Repository',
    description:
      'A complete Create, Read, Update, and Delete web application built with PHP and MySQL featuring user registration, login, and account-scoped product records.',
    problemStatement:
      'Enabling authenticated users to manage personal product records securely inside a relational database.',
    technologies: ['PHP', 'MySQL', 'SQL', 'HTML', 'CSS'],
    mainFeatures: [
      'User registration, login, and logout session management',
      'Full CRUD workflows (add, view, edit, delete) isolated per logged-in user',
      'Included SQL schema script (database.sql) for database setup',
    ],
    contribution:
      'Developed the authentication pages, database connection, SQL schema, and CRUD handlers.',
    learningOutcomes: [
      'Relational database schema design and SQL CRUD operations',
      'Session-based user isolation in server-rendered PHP applications',
    ],
    githubUrl: 'https://github.com/mubinotfound/Crud-app',
    visualType: 'svg-code',
  },
  {
    id: 'ai-multilingual-messenger',
    number: '10',
    title: 'AI Multilingual Messenger (English ⇄ Urdu)',
    category: 'Mobile Development',
    featured: true,
    status: 'Active Development · Phase 1 Complete',
    description:
      'An Android mobile chat application built with Flutter, Dart, and Supabase featuring real-time messaging and planned automatic English-to-Urdu translation.',
    problemStatement:
      'Bridging language barriers in real-time mobile conversations between English and Urdu speakers.',
    technologies: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Android'],
    mainFeatures: [
      'Phase 1 complete: Authentication, language selection, chat list, user search, and real-time text chat via Supabase',
      'Relational SQL schemas (01_schema.sql, 02_chat_list.sql) for chat state',
      'Phase 2+ roadmap: Edge Function translation and voice message transcription',
    ],
    contribution:
      'Architected the Flutter client, Supabase PostgreSQL schema, authentication flow, and real-time chat interface.',
    learningOutcomes: [
      'Building real-time Flutter mobile apps backed by Supabase Postgres',
      'Designing phased mobile architectures with clear milestone separation',
    ],
    githubUrl: 'https://github.com/mubinotfound/Ai-multilingual-messenger',
    visualType: 'svg-campus',
  },
  {
    id: 'green-line-brt',
    number: '11',
    title: 'Green Line BRT Management System',
    category: 'Software Engineering & Architecture',
    featured: false,
    status: 'Academic Software Engineering Project',
    description:
      "A software engineering academic project modeled on Karachi's Green Line Bus Rapid Transit system, focusing on software architecture, SOLID principles, and refactoring.",
    problemStatement:
      'Tightly coupled transit management logic becomes difficult to extend or maintain without modular software design.',
    technologies: ['Software Architecture', 'SOLID Principles', 'Refactoring', 'System Design'],
    mainFeatures: [
      'Domain modeling of BRT stations, schedules, and operational workflows',
      'Systematic refactoring aligned with the five SOLID object-oriented principles',
      'Clear separation of responsibilities across transit modules',
    ],
    contribution:
      'Analyzed system requirements, refactored architecture boundaries, and documented design improvements.',
    learningOutcomes: [
      'Applying SOLID principles to real-world urban transit domains',
      'Software re-engineering and maintainability analysis',
    ],
    image: '/src/assets/images/project_greenline_brt_1796196842647.jpg',
    visualType: 'image',
  },
  {
    id: 'smiu-campus-companion',
    number: '12',
    title: 'SMIU Campus Companion',
    category: 'Mobile Development',
    featured: false,
    status: 'Academic Project / Development Concept',
    description:
      'A university-focused mobile application concept in Flutter and Dart designed to support SMIU students with campus information and student services.',
    problemStatement:
      'University announcements, schedules, and department resources are often scattered across multiple channels.',
    technologies: ['Flutter', 'Dart', 'Android'],
    mainFeatures: [
      'Concept modules for campus schedules, notices, and department directories',
      'Designed around mobile-first student accessibility',
    ],
    contribution:
      'Defined the student utility concept and Flutter mobile screen structure.',
    learningOutcomes: [
      'Translating campus student pain points into mobile UX modules',
    ],
    visualType: 'svg-campus',
  },
  {
    id: 'ai-scamshield-pakistan',
    number: '13',
    title: 'AI ScamShield Pakistan',
    category: 'Artificial Intelligence & Machine Learning',
    featured: false,
    status: 'Planned Concept · AI & Cybersecurity',
    description:
      'An AI and cybersecurity concept focused on identifying suspicious invoices and potential digital payment scams in Pakistan.',
    problemStatement:
      'Rising digital wallet and bank-transfer fraud creates a need for accessible verification tools for everyday users.',
    technologies: ['Artificial Intelligence', 'Cybersecurity', 'Fraud Detection', 'Payment Verification'],
    mainFeatures: [
      'Concept workflow for inspecting suspicious payment slips and invoice anomalies',
      'Focuses on digital security awareness and fraud-signal detection',
    ],
    contribution:
      'Authored the problem framing, security focus areas, and concept architecture.',
    learningOutcomes: [
      'Connecting applied AI pattern detection with local cybersecurity challenges',
    ],
    image: '/src/assets/images/project_scamshield_ai_1796196843926.jpg',
    visualType: 'image',
  },
  {
    id: 'assignments-giaic-q3',
    number: '14',
    title: 'Python Practical Utilities (GIAIC Q3)',
    category: 'Programming & Academic Assignments',
    featured: false,
    status: 'Completed · GitHub Repository',
    description:
      'A collection of Python programming assignments covering a password strength meter, personal library manager, and unit converter.',
    problemStatement:
      'Strengthening core Python problem-solving, input validation, and CLI application logic through practical utilities.',
    technologies: ['Python'],
    mainFeatures: [
      'Password Strength Meter for evaluating credential complexity rules',
      'Personal Library Manager for structured book record tracking',
      'Unit Converter utility with clean terminal interaction',
    ],
    contribution:
      'Wrote and tested each Python utility module independently.',
    learningOutcomes: [
      'Control flow, string validation, and modular Python scripting',
    ],
    githubUrl: 'https://github.com/mubinotfound/Assignments-GIAIC-Q3',
    visualType: 'svg-code',
  },
  {
    id: 'typescript-45-exercises',
    number: '15',
    title: 'TypeScript 45 Programming Exercises',
    category: 'Programming & Academic Assignments',
    featured: false,
    status: 'Completed · GitHub Repository',
    description:
      'Forty-five structured TypeScript exercises covering typed data structures, conditionals, functions, object manipulation, and async promises.',
    problemStatement:
      'Building strong fluency in static typing and core algorithmic patterns in TypeScript.',
    technologies: ['TypeScript', 'Node.js'],
    mainFeatures: [
      '45 progressive exercises from fundamentals to async promise handling',
      'Strict type annotations across arrays, objects, and functions',
    ],
    contribution:
      'Completed and verified all 45 TypeScript assignment files.',
    learningOutcomes: [
      'TypeScript static type system, interfaces, and asynchronous patterns',
    ],
    githubUrl: 'https://github.com/mubinotfound/Typescript-Assignment-45-Exercises-',
    visualType: 'svg-code',
  },
  {
    id: 'c-programming-codes',
    number: '16',
    title: 'C Programming Fundamentals',
    category: 'Programming & Academic Assignments',
    featured: false,
    status: 'Completed · GitHub Repository',
    description:
      'Foundational C programming exercises including a calculator, marksheet generator, date-of-birth calculation, and conditional logic programs.',
    problemStatement:
      'Developing low-level procedural programming fluency in C during early university coursework.',
    technologies: ['C'],
    mainFeatures: [
      'Calculator, Marksheet, Date of Birth, and conditional logic programs',
      'Clean procedural C syntax and standard I/O handling',
    ],
    contribution:
      'Authored and compiled all foundational C programs.',
    learningOutcomes: [
      'Memory-conscious procedural thinking and C control structures',
    ],
    githubUrl: 'https://github.com/mubinotfound/C-Programming-Codes',
    visualType: 'svg-code',
  },
];

export interface CertificationItem {
  id: string;
  number: string;
  title: string;
  provider: string;
  date: string;
  focus: string;
}

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'cert-llm-google',
    number: 'CERTIFICATE 01',
    title: 'Introduction to Large Language Models',
    provider: 'Google Cloud through Coursera',
    date: 'July 2026',
    focus:
      'Foundational concepts behind large language models, prompt workflows, and practical AI use cases.',
  },
  {
    id: 'cert-ml-uniathena',
    number: 'CERTIFICATE 02',
    title: 'Basics in Machine Learning',
    provider: 'UniAthena, in partnership with Cambridge International Qualifications',
    date: 'April 2025',
    focus:
      'Core machine learning concepts, supervised and unsupervised paradigms, and model fundamentals.',
  },
  {
    id: 'cert-python-uniathena',
    number: 'CERTIFICATE 03',
    title: 'Basics of Python',
    provider: 'UniAthena, in partnership with Cambridge International Qualifications',
    date: 'April 2025',
    focus:
      'Python syntax, data types, control flow, and foundational scripting structures.',
  },
];

export interface CareerInterestItem {
  id: string;
  title: string;
  domain: string;
  description: string;
  explorationFocus: string;
}

export const CAREER_INTERESTS: CareerInterestItem[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    domain: 'Security',
    description:
      'Understanding digital threats, security fundamentals, and secure technology systems.',
    explorationFocus: 'Threat awareness, secure software practices & fraud prevention',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    domain: 'Analytics',
    description:
      'Exploring data processing, analysis, visualization, and extracting meaningful insights.',
    explorationFocus: 'Data cleaning, exploratory analysis & structured reporting',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    domain: 'AI & LLMs',
    description:
      'Learning practical machine learning, intelligent systems, and LLM applications.',
    explorationFocus: 'Text classification, ML pipelines & applied LLM workflows',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    domain: 'Cloud',
    description:
      'Exploring cloud platforms, infrastructure, and modern application deployment.',
    explorationFocus: 'Cloud service models, hosting & scalable architecture',
  },
  {
    id: 'networking',
    title: 'Networking',
    domain: 'Infrastructure',
    description:
      'Understanding network communication, protocols, infrastructure, and connectivity.',
    explorationFocus: 'TCP/IP fundamentals, routing concepts & network reliability',
  },
  {
    id: 'software-deployment',
    title: 'Software Deployment',
    domain: 'Delivery',
    description:
      'Learning how applications move from development environments to production.',
    explorationFocus: 'Version control workflows, static/cloud hosting & CI basics',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Career Interests', href: '#career-interests' },
  { label: 'Resume', href: '#resume' },
];
