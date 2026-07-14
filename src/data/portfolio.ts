export type Project = {
  name: string;
  repo: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl: string;
  liveDemoLabel: string;
  accent: string;
  highlights: string[];
  category: string;
  featured?: boolean;
};

export const profile = {
  name: 'Adina Faraz',
  title: 'AI Engineer | AI Automation Developer | Flutter Developer',
  location: 'Karachi, Pakistan',
  email: 'adinafraz01@gmail.com',
  github: 'https://github.com/adeena43',
  linkedin: 'https://www.linkedin.com/in/adina-faraz/',
  instagram: 'https://www.instagram.com/adinawww.__',
};

export const heroRotatingTitles = [
  'AI Engineer',
  'Flutter Developer',
  'AI Automation Expert',
  'LLM Developer',
  'n8n Workflow Builder',
];

export const aboutSummary =
  'FAST NUCES AI undergraduate, Gold Medalist, and Dean\'s List achiever focused on building intelligent software with clear product value. I enjoy turning complex ideas into polished AI systems, automation workflows, and modern full-stack experiences, with a strong bias toward practical solutions that work in the real world.';

export const skills = [
  {
    title: 'Programming',
    items: ['Python', 'Dart', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frameworks',
    items: ['Flutter', 'React', 'FastAPI', 'Node', 'Firebase'],
  },
  {
    title: 'AI',
    items: ['OpenAI', 'LangGraph', 'LangChain', 'RAG', 'LLMs', 'Prompt Engineering'],
  },
  {
    title: 'Automation',
    items: ['n8n', 'WAHA', 'mem0', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Databases',
    items: ['Firebase', 'MongoDB', 'Vector Databases', 'NoSQL'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Docker', 'Linux', 'Postman'],
  },
];

export const experience = [
  {
    role: 'Frontend Developer Intern',
    company: 'Wellness Innovations System',
    location: 'Karachi, Pakistan',
    period: 'Jul 2025 - Aug 2025',
    description:
      'Built responsive React interfaces, integrated REST APIs, and shipped production-ready features with backend collaboration in an Agile team environment.',
  },
  {
    role: 'Student Teaching Assistant',
    company: 'FAST NUCES',
    location: 'Karachi, Pakistan',
    period: 'Jan 2023 - Present',
    description:
      'Mentored students in AI and foundational computing, reviewed assignments, and supported learning through clear technical guidance and feedback.',
  },
];

export const achievements = [
  'Gold Medalist: highest GPA in class.',
  'Dean\'s List recognition across consecutive semesters.',
  '1st Position Holder in an intra-college competition.',
  'AI Competitions Module Head at FAST.',
  'AWS Cloud Club Technical Co-Head.',
];

export const githubHighlights = [
  {
    label: 'Pinned Repository',
    value: 'ML-Fall25',
    note: 'Notebook-based ML work highlighted on the profile.',
  },
  {
    label: 'Recent Momentum',
    value: 'adeena43 / adeena43',
    note: 'Profile README refreshed with positioning and links.',
  },
  {
    label: 'Portfolio Theme',
    value: 'AI, Flutter, Automation',
    note: 'The strongest public signal across the repository list.',
  },
];

export const recentRepositories = [
  { name: 'adeena43', description: 'Profile README and personal branding hub.' },
  { name: 'FaceDetectionCustomModel', description: 'Custom face detection model notebook project.' },
  { name: 'PDC', description: 'C project with a compact repository footprint.' },
  { name: 'Mental-Health-Recommender-System', description: 'Applied ML recommender system for personalized guidance.' },
  { name: 'ComparativeReligionBooks', description: 'Forked JavaScript project with research-oriented content.' },
  { name: 'CN-Lab', description: 'Computer networks lab work in Python.' },
  { name: 'ANN', description: 'Artificial neural network coursework and experiments.' },
  { name: 'ner-evaluator', description: 'Python repo for entity recognition evaluation.' },
];

export const githubStats = {
  stats: 'https://github-readme-stats.vercel.app/api?username=adeena43&show_icons=true&theme=tokyonight&hide_border=true&count_private=true',
  languages: 'https://github-readme-stats.vercel.app/api/top-langs/?username=adeena43&layout=compact&theme=tokyonight&hide_border=true',
  streak: 'https://streak-stats.demolab.com/?user=adeena43&theme=tokyonight&hide_border=true',
  activity:
    'https://github-readme-activity-graph.vercel.app/graph?username=adeena43&theme=tokyo-night&hide_border=true',
};

export const projects: Project[] = [
  {
    name: 'Healthcare Management System + AI WhatsApp Automation',
    repo: 'Healthcare-Mgmt-System',
    category: 'Featured Case Study',
    featured: true,
    description:
      'Full-stack healthcare platform with Flutter, Firebase, n8n, WAHA, OpenAI, mem0, FastAPI, and Docker.',
    longDescription:
      'Developed a full-stack Healthcare Management System using Flutter and Firebase, then extended it with an intelligent WhatsApp-based AI assistant. The automation architecture uses nine modular n8n workflows connected through the WAHA WhatsApp API to classify intent, route requests, and execute the correct workflow. mem0 persists conversation memory so interactions remain context-aware across sessions.',
    technologies: ['Flutter', 'Firebase', 'WAHA', 'n8n', 'mem0', 'OpenAI', 'Docker', 'FastAPI'],
    githubUrl: 'https://github.com/adeena43/Healthcare-Mgmt-System',
    liveDemoLabel: 'Live Demo',
    accent: 'from-cyan-400 via-sky-500 to-blue-700',
    highlights: [
      'Booked, canceled, and rescheduled appointments through WhatsApp.',
      'Routed patient intent through nine modular sub-workflows.',
      'Used persistent memory for personalized follow-up conversations.',
      'Enabled doctor discovery and healthcare Q&A inside chat.',
    ],
  },
  {
    name: 'RAG-Based Python Assistant',
    repo: 'python-rag-assistant',
    category: 'AI Assistant',
    description:
      'Retrieval-augmented assistant for document-driven and context-aware responses.',
    longDescription:
      'Designed an end-to-end RAG pipeline for document-based question answering, combining web scraping, embeddings, vector indexing, and OpenAI-powered generation to produce context-aware responses.',
    technologies: ['LangChain', 'OpenAI', 'Vector DB', 'Python'],
    githubUrl: 'https://github.com/adeena43/python-rag-assistant',
    liveDemoLabel: 'Live Demo',
    accent: 'from-violet-400 via-fuchsia-500 to-pink-600',
    highlights: [
      'Built for document-based question answering.',
      'Uses embeddings and vector search for retrieval.',
      'Combines web content with generated answers.',
    ],
  },
  {
    name: 'ChatGPT-Style Assistant with RAG',
    repo: 'RAG-based-Python-assistant-Pythonic-AI',
    category: 'Conversational AI',
    description:
      'Conversational AI with memory, tool routing, and retrieval-augmented responses.',
    longDescription:
      'Built a ChatGPT-style assistant using LangGraph and LangChain with memory management, tool routing, and RAG to deliver dynamic and context-rich conversations.',
    technologies: ['LangGraph', 'LangChain', 'RAG', 'Memory'],
    githubUrl: 'https://github.com/adeena43/RAG-based-Python-assistant-Pythonic-AI',
    liveDemoLabel: 'Live Demo',
    accent: 'from-emerald-400 via-cyan-500 to-sky-700',
    highlights: [
      'Routes user queries through the right tool or retrieval path.',
      'Maintains conversational memory for continuity.',
      'Designed for a ChatGPT-like interaction flow.',
    ],
  },
  {
    name: 'Multi-Agent Blog Writing System',
    repo: 'Multi-Agent Blog Writing System',
    category: 'Multi-Agent Workflow',
    description:
      'LangGraph orchestrator-worker architecture for structured content generation.',
    longDescription:
      'Implemented a multi-agent orchestrator-worker setup with conditional routing, tool calling, and structured content generation for scalable blog creation workflows.',
    technologies: ['LangGraph', 'Tool Calling', 'Routing', 'LLMs'],
    githubUrl: 'https://github.com/adeena43',
    liveDemoLabel: 'Live Demo',
    accent: 'from-amber-400 via-orange-500 to-red-600',
    highlights: [
      'Built with orchestrator-worker planning.',
      'Supports conditional routing and tool use.',
      'Generates structured article output.',
    ],
  },
  {
    name: 'Code Summarization Agent',
    repo: 'Code Summarization Agent',
    category: 'Developer Tooling',
    description:
      'LLM-powered workflow that reads codebases and returns concise summaries.',
    longDescription:
      'Developed an LLM-powered automation that reads source code and returns summaries that help teams quickly understand implementation intent and structure.',
    technologies: ['LLMs', 'Automation', 'Python'],
    githubUrl: 'https://github.com/adeena43',
    liveDemoLabel: 'Live Demo',
    accent: 'from-slate-400 via-cyan-500 to-blue-700',
    highlights: ['Useful for onboarding and documentation support.', 'Focuses on concise code understanding.', 'Built around automation-first thinking.'],
  },
  {
    name: 'Mental Health Recommender System',
    repo: 'Mental-Health-Recommender-System',
    category: 'Applied ML',
    description:
      'Content-based recommendation engine for articles and activities based on mood and context.',
    longDescription:
      'Built a content-based recommendation system using NLP and ensemble learning techniques to analyze user mood and recommend personalized articles and activities with expanded synthetic data support.',
    technologies: ['NLP', 'Scikit-Learn', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/adeena43/Mental-Health-Recommender-System',
    liveDemoLabel: 'Live Demo',
    accent: 'from-rose-400 via-pink-500 to-fuchsia-700',
    highlights: [
      'Analyzes mood to drive recommendations.',
      'Uses a unified dataset built from multiple sources.',
      'Extends the dataset with synthetic samples.',
    ],
  },
  {
    name: 'Custom Face Detection Model',
    repo: 'FaceDetectionCustomModel',
    category: 'Computer Vision',
    description:
      'Depthwise separable CNN face detector trained and tuned on a Kaggle YOLO-format dataset.',
    longDescription:
      'Developed a deep learning-based face detection system using a Depthwise Separable Convolutional Neural Network trained in Google Colab with preprocessing and hyperparameter tuning, achieving strong validation performance.',
    technologies: ['Python', 'OpenCV', 'Deep Learning', 'Colab'],
    githubUrl: 'https://github.com/adeena43/FaceDetectionCustomModel',
    liveDemoLabel: 'Live Demo',
    accent: 'from-lime-400 via-emerald-500 to-teal-700',
    highlights: [
      'Built on a YOLO-format Kaggle dataset.',
      'Optimized with preprocessing and tuning.',
      'Reached 92% validation accuracy.',
    ],
  },
  {
    name: 'Citation Network Analysis System',
    repo: 'Citation Network Analysis System',
    category: 'NLP + Graphs',
    description:
      'Extracts citation relationships and models research connections with graph-oriented storage.',
    longDescription:
      'Applied NLP techniques to extract citation relationships from research papers and model citation graphs using NoSQL databases for structured research analysis.',
    technologies: ['NLP', 'NoSQL', 'Graph Analysis'],
    githubUrl: 'https://github.com/adeena43',
    liveDemoLabel: 'Live Demo',
    accent: 'from-indigo-400 via-sky-500 to-cyan-700',
    highlights: ['Maps research relationships from text.', 'Stores graph relationships in NoSQL.', 'Designed for citation intelligence workflows.'],
  },
];