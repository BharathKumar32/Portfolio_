/**
 * Central portfolio data for Bharath Kumar Pichuka.
 * Every fact on the site comes from this file (resume + details supplied by Bharath).
 * Update it here and the whole site follows. Do not add claims that aren't true.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const profile = {
  fullName: 'Bharath Kumar Pichuka',
  displayName: 'Bharath Kumar',
  firstName: 'BHARATH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A BHARATH KUMAR ORIGINAL',
  role: 'Full-Stack Developer',
  tagline: ['Full-Stack Developer', 'Python Developer', 'AI / ML'],
  intro:
    'A B.Tech Artificial Intelligence & Machine Learning graduate and Python developer building web apps and intelligent systems with Python, Django, React and machine learning. Currently interning as a Python Developer at DawnBells.',
  location: 'India',
  email: 'bharathkumarpichuka@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/bharath-kumar-pichuka',
    github: 'https://github.com/BharathKumar32',
  },
  resumePdf: '/assets/Bharath_Kumar_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Bharath Kumar',
  },
  interests: ['Machine Learning', 'Generative AI & LLMs', 'Full-Stack Development'],
};

export const education = [
  {
    school: 'Geethanjali Institute of Science and Technology',
    place: 'Nellore',
    degree: 'Bachelor of Technology — Artificial Intelligence and Machine Learning',
    period: '2022 – 2025',
    score: 'CGPA 7.2',
  },
];

export const experience = [
  {
    company: 'DawnBells',
    role: 'Python Developer Intern',
    place: 'India',
    period: 'Dec 2026 – Present',
    points: [
      'Built the Fact-Check Engine, a Flask web app that checks news from pasted text, article links, and audio or video files, using Whisper speech-to-text to transcribe media.',
      'Generates up to 10 questions from the content using a T5 NLP model and compares the claim against live news sources.',
      'Integrated AI plugins (ChatGPT, Gemini, Claude, Perplexity, DeepSeek) to add their own web-search verdicts.',
      'Shows an overall TRUE/FALSE match percentage along with source links.'
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  /** Hosted demo link — shows a "Live Demo" button. */
  live?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'fact-check-engine',
    title: 'Fact-Check Engine',
    year: 'Internship',
    genre: 'NLP • Flask • AI',
    logline: 'A Flask web app that checks news from text, article links, audio or video and shows a TRUE/FALSE match percentage with sources.',
    stack: ['Python', 'Flask', 'spaCy', 'Transformers', 'Whisper'],
    build: [
      'Generates up to 10 questions from the content using a T5 NLP model and compares the claim against live news sources.',
      'AI plugins (ChatGPT, Gemini, Claude, Perplexity, DeepSeek) add their own web-search verdicts; the app shows an overall TRUE/FALSE match percentage with source links.',
    ],
    features: ['Text, article-link, audio and video input', 'Whisper speech-to-text', 'T5 question generation', 'Multi-AI web-search verdicts with source links'],
    metrics: [
      { value: '10', label: 'questions generated (up to)' },
      { value: '5', label: 'AI plugins cross-checked' },
      { value: '4', label: 'input types' },
    ],
    palette: jade,
    motif: 'shield',
  },
  {
    id: 'ageface-ai',
    title: 'AgeFace AI',
    year: 'Project',
    genre: 'AI • Image Editing • Full-Stack',
    logline: 'A full-stack web app that transforms an uploaded photo into a younger or older version of the same person using an image-editing AI model.',
    stack: ['React', 'Vite', 'Django REST', 'Replicate', 'FLUX Kontext'],
    build: [
      'Built a full-stack web app that transforms an uploaded photo into a younger or older version of the same person using an image-editing AI model.',
      'Developed a React frontend with login/sign-up and protected routes, and a Django REST API that calls the model and returns the result.',
    ],
    features: ['Younger / older version of the same person', 'Login / sign-up with protected routes', 'React + Vite frontend', 'Django REST API calling FLUX Kontext via Replicate'],
    metrics: [{ value: 'FLUX Kontext', label: 'image-editing model' }, { value: 'Django REST', label: 'API backend' }],
    live: 'https://bharathkumar32.github.io/AgeFace-AI',
    palette: violet,
    motif: 'flow',
  },
  {
    id: 'smart-rainfall',
    title: 'Smart Rainfall Forecasting',
    year: 'B.Tech Project',
    genre: 'Machine Learning • ANN',
    logline: 'Machine learning rainfall prediction using feature selection, PCA, clustering and ANN.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'ANN', 'PCA'],
    build: [
      'Developed and deployed an ML model achieving 98% prediction accuracy on atmospheric and geographical data.',
      'Applied feature selection, PCA, clustering and ANN, then evaluated, tested and analysed the results.',
    ],
    features: ['Feature selection', 'PCA', 'Clustering', 'ANN model', 'Model evaluation & testing'],
    metrics: [{ value: '98%', label: 'prediction accuracy' }],
    palette: crimson,
    motif: 'flow',
  },
  {
    id: 'mystery-delivery',
    title: 'Mystery Delivery System',
    year: 'Project',
    genre: 'Python • OOP • Automation',
    logline: 'A Python delivery management system covering warehouse, agent and package management.',
    stack: ['Python', 'OOP', 'Software Design'],
    build: [
      'Developed a Python system to automate parcel delivery: order handling, customer details and delivery tracking.',
      'Implemented delivery records, order tracking and shipment status updates using object-oriented design.',
    ],
    features: ['Order processing', 'Customer information', 'Shipment status tracking', 'Warehouse, agent & package management'],
    metrics: [{ value: 'OOP', label: 'design approach' }],
    github: 'https://github.com/BharathKumar32/Mystery-Delivery-system',
    palette: amber,
    motif: 'tenants',
  },
  {
    id: 'cafe-amour',
    title: 'Café Amour',
    year: 'Web Project',
    genre: 'HTML • CSS • JavaScript',
    logline: 'A responsive coffee shop website deployed on GitHub Pages.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    build: [
      'Designed and developed a responsive landing page with clean UI layouts, intuitive navigation, content sections and contact details.',
      'Live at bharathkumar32.github.io/Cafe-Amour, version-controlled with Git/GitHub.',
    ],
    features: ['Responsive layout', 'Clean navigation', 'GitHub Pages deployment'],
    metrics: [{ value: 'Live', label: 'on GitHub Pages' }],
    live: 'https://bharathkumar32.github.io/Cafe-Amour',
    palette: ocean,
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  { id: 'graduate', title: 'B.Tech Graduate', org: 'Class of 2025', detail: 'B.Tech in AI & Machine Learning, Geethanjali Institute of Science and Technology — CGPA 7.2.', laurel: 'Graduated 2025' },
  { id: 'intern', title: 'Python Developer Intern', org: 'DawnBells', detail: 'Currently building AI-powered Python applications as an intern.', laurel: 'Now Streaming' },
  { id: 'rainfall', title: '98% Accuracy', org: 'Smart Rainfall Forecasting', detail: 'ML model using feature selection, PCA, clustering and ANN.', laurel: '98% Accuracy' },
  { id: 'factcheck', title: 'Fact-Check Engine', org: 'DawnBells', detail: 'Flask app that verifies news from text, links, audio and video with NLP and AI plugins.', laurel: 'Built & Shipped' },
  { id: 'deployed', title: 'Live on GitHub Pages', org: 'Café Amour & Portfolio', detail: 'Responsive websites deployed with Git/GitHub.', laurel: 'Deployed', link: 'https://bharathkumar32.github.io/Cafe-Amour' },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'Certificate', name: 'Introduction to AI, ML & Data Science', link: 'https://www.linkedin.com/in/bharath-kumar-pichuka/details/certifications/' },
  { issuer: 'Certificate', name: 'Full Stack Development', link: 'https://www.linkedin.com/in/bharath-kumar-pichuka/details/certifications/' },
  { issuer: 'Certificate', name: 'Web Development with HTML, CSS & JavaScript', link: 'https://www.linkedin.com/in/bharath-kumar-pichuka/details/certifications/' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  { id: 'languages', title: 'Languages', subtitle: 'Python is the primary language', skills: [{ name: 'Python', mono: 'Py', note: 'Primary' }, { name: 'JavaScript', mono: 'Js' }] },
  { id: 'frontend', title: 'Frontend', subtitle: 'Interfaces & the web platform', skills: [{ name: 'HTML', mono: 'Ht' }, { name: 'CSS', mono: 'Cs' }, { name: 'React', mono: 'Re' }, { name: 'Tailwind CSS', mono: 'Tw' }] },
  { id: 'backend', title: 'Backend', subtitle: 'Server-side logic & APIs', skills: [{ name: 'Django', mono: 'Dj' }, { name: 'Flask', mono: 'Fl' }, { name: 'REST APIs', mono: 'Rs' }] },
  { id: 'databases', title: 'Databases', subtitle: 'Relational data', skills: [{ name: 'SQL', mono: 'Sq' }, { name: 'MySQL', mono: 'My' }] },
  {
    id: 'ai',
    title: 'AI / ML',
    subtitle: 'Models, language & vision',
    skills: [
      { name: 'Machine Learning', mono: 'Ml' }, { name: 'Deep Learning', mono: 'Dl' }, { name: 'NLP', mono: 'Nl' },
      { name: 'Generative AI', mono: 'Ai' }, { name: 'LLMs', mono: 'Ll' }, { name: 'RAG', mono: 'Rg' },
      { name: 'LangChain', mono: 'Lc' },
    ],
  },
  {
    id: 'libraries',
    title: 'Data & Model Libraries',
    subtitle: 'The Python AI toolkit',
    skills: [
      { name: 'Pandas', mono: 'Pd' }, { name: 'NumPy', mono: 'Np' }, { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'TensorFlow', mono: 'Tf' }, { name: 'PyTorch', mono: 'Pt' }, { name: 'spaCy', mono: 'Sp' },
      { name: 'Hugging Face', mono: 'Hf' }, { name: 'Whisper', mono: 'Wh' },
    ],
  },
  { id: 'tools', title: 'Tools', subtitle: 'Workflow & environment', skills: [{ name: 'Git', mono: 'Gt' }, { name: 'GitHub', mono: 'Gh' }, { name: 'VS Code', mono: 'Vs' }, { name: 'Linux', mono: 'Lx' }] },
  { id: 'fundamentals', title: 'CS Fundamentals', subtitle: 'The foundations', skills: [{ name: 'OOP', mono: 'Oo' }, { name: 'DSA', mono: 'Ds' }] },
];

/** Where each skill actually shows up in the projects / training above. */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Smart Rainfall Forecasting', 'Mystery Delivery System', 'Fact-Check Engine'],
  JavaScript: ['Café Amour', 'Personal Portfolio'],
  HTML: ['Café Amour', 'Web Development with HTML, CSS & JavaScript'],
  CSS: ['Café Amour', 'Web Development with HTML, CSS & JavaScript'],
  React: ['AgeFace AI'],
  Django: ['AgeFace AI'],
  Flask: ['Fact-Check Engine'],
  'REST APIs': ['AgeFace AI (Django REST)'],
  'Machine Learning': ['Smart Rainfall Forecasting', 'B.Tech AI & ML'],
  'Deep Learning': ['Smart Rainfall Forecasting (ANN)'],
  NLP: ['Fact-Check Engine (T5, spaCy)'],
  'Generative AI': ['Fact-Check Engine (AI plugin verdicts)'],
  Pandas: ['Smart Rainfall Forecasting'],
  NumPy: ['Smart Rainfall Forecasting'],
  'Scikit-learn': ['Smart Rainfall Forecasting'],
  spaCy: ['Fact-Check Engine'],
  'Hugging Face': ['Fact-Check Engine'],
  Whisper: ['Fact-Check Engine'],
  OOP: ['Mystery Delivery System'],
  Git: ['Café Amour', 'Personal Portfolio'],
  GitHub: ['Café Amour', 'Personal Portfolio'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Enter: AI & ML',
    period: '2022 – 2025',
    synopsis: 'B.Tech in Artificial Intelligence and Machine Learning at Geethanjali Institute of Science and Technology, Nellore.',
    episodes: [
      { code: 'S01 E01', title: 'The Foundation', description: 'Started the B.Tech in AI & ML — programming, data and machine learning fundamentals. Graduated with a CGPA of 7.2.', tags: ['B.Tech', 'AI & ML'], runtime: '2022 – 2025', palette: violet },
      { code: 'S01 E02', title: 'Smart Rainfall Forecasting', description: 'Built an ML model with feature selection, PCA, clustering and ANN that reached 98% prediction accuracy.', tags: ['ANN', 'PCA', 'Clustering'], runtime: 'B.Tech project', palette: crimson },
      { code: 'S01 E03', title: 'Learning to Build', description: 'Full-stack and web development: Café Amour, a personal portfolio, Mystery Delivery System and AgeFace AI.', tags: ['Web', 'Python', 'React'], runtime: 'Projects', palette: amber },
    ],
  },
  {
    number: 2,
    title: 'The Internship',
    period: 'Dec 2026 – Present',
    synopsis: 'Working as a Python Developer Intern at DawnBells.',
    episodes: [
      { code: 'S02 E01', title: 'Python Developer Intern', description: 'Joined DawnBells as a Python developer intern, building AI-powered applications.', tags: ['Python', 'Internship'], runtime: 'DawnBells', palette: ocean },
      { code: 'S02 E02', title: 'Fact-Check Engine', description: 'Built a Flask app that verifies news from text, links, audio and video using T5, spaCy, Transformers and Whisper.', tags: ['Flask', 'NLP', 'Whisper'], runtime: 'DawnBells', palette: jade },
    ],
  },
  {
    number: 3,
    title: 'Next Season',
    period: 'Coming soon',
    synopsis: 'Growing as a full-stack and AI/ML engineer.',
    episodes: [
      { code: 'S03 E01', title: 'To Be Continued…', description: 'Building more AI-powered, production-ready applications with Python, React and machine learning.', tags: ['Full-Stack', 'AI / ML'], runtime: 'Up next', palette: crimson },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Python', detail: 'Across ML, web apps and the internship', palette: amber },
  { label: 'The AI Original', title: 'Smart Rainfall', detail: '98% prediction accuracy', palette: crimson },
  { label: 'Now streaming', title: 'DawnBells', detail: 'Python Developer Intern', palette: ocean },
  { label: 'Latest build', title: 'Fact-Check Engine', detail: 'Flask • T5 • Whisper • spaCy', palette: jade },
  { label: 'Image AI', title: 'AgeFace AI', detail: 'React • Django REST • FLUX Kontext', palette: violet },
  { label: 'The degree', title: 'B.Tech AI & ML', detail: 'Class of 2025 • CGPA 7.2', palette: amber },
  { label: 'GenAI toolkit', title: 'LangChain & RAG', detail: 'LLM applications', palette: crimson },
  { label: 'Full-stack', title: 'React + Django', detail: 'Frontend to backend', palette: ocean },
  { label: 'Deep learning', title: 'TensorFlow & PyTorch', detail: 'ANN / CNN models', palette: violet },
  { label: 'Live on the web', title: 'Café Amour', detail: 'Deployed on GitHub Pages', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'B.Tech · AI & ML', lines: ['Geethanjali Institute of Science and Technology, Nellore', '2022 – 2025'], chips: ['CGPA 7.2'] },
  { kicker: 'Skills', title: 'Python first.', lines: ['Django, Flask, React · Pandas, NumPy, Scikit-learn', 'TensorFlow, PyTorch · LangChain, RAG, Whisper'], chips: ['Python', 'React', 'Django', 'ML', 'GenAI'] },
  { kicker: 'Now', title: 'The Internship', lines: ['Python Developer Intern · DawnBells', 'Built the Fact-Check Engine'] },
  { kicker: 'Projects', title: 'Five Originals', lines: ['Fact-Check Engine — Flask, T5, Whisper', 'AgeFace AI — React, Django REST, FLUX Kontext', 'Smart Rainfall Forecasting — 98% accuracy'] },
  { kicker: 'Certified', title: '3 Certifications', lines: ['AI, ML & Data Science · Full Stack Development', 'Web Development with HTML, CSS & JavaScript'] },
  { kicker: 'Up next', title: 'To be continued…', lines: ['Full-stack and AI/ML engineering'] },
];

export type ProfileId = 'bharath' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  { id: 'bharath', name: 'Bharath', blurb: 'The full series, in order', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Resume, achievements & skills first', color: '#4cc9ff', order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'] },
  { id: 'developer', name: 'Developer', blurb: 'Projects, stack & GitHub first', color: '#46e3a8', order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'] },
  { id: 'creative', name: 'Creative', blurb: 'The story arc & highlights first', color: '#ffb547', order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'] },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & internship', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
