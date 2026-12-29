/**
 * Centralized, easy-to-edit portfolio content for Mohit Jangid.
 * Update URLs, project links, and adventure captions directly in this file.
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export type SkillCategoryKey = 'programming' | 'libraries' | 'tools' | 'ai';

export interface SkillItem {
  name: string;
  category: SkillCategoryKey;
  categoryLabel: string;
  focus: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  status: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  /** Leave empty string "" until your actual GitHub repository URL is ready. */
  githubUrl: string;
  /** Leave empty string "" if not deployed yet. Live Demo button only renders when provided. */
  liveDemoUrl: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  focusAreas: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface AdventureItem {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'portrait' | 'landscape';
  /** Editable placeholder note reminding you to swap in your own trip details. */
  editableHint: string;
}

export const SITE_PROFILE = {
  name: 'Mohit Jangid',
  shortMark: 'Mohit Jangid',
  locationLabel: 'Based in Jaipur, India | Open to Opportunities',
  heroHeading: "Hi, I'm Mohit Jangid.",
  heroSubtitle:
    'Exploring the intersection of Data Science, Generative AI & Technology.',
  heroSupporting:
    'Building intelligent solutions, one idea and one adventure at a time.',
  heroImage: '/src/assets/images/hero_himalayas_mist_1798527008720.jpg',
  heroImageAlt:
    'Snow-covered Himalayan mountain peaks rising through morning fog above dark pine forests',
  resumePath: '/assets/aistudio/Mohit_Jangid_Resume_Final_f04cbac8.pdf',
  contact: {
    heading: "Let's Build Something Great.",
    email: 'jangidmohit73@gmail.com',
    phone: '+91 8619741789',
    location: 'Jaipur, Rajasthan, India',
    /** Add your real profile URLs below when ready (leave empty string to keep as editable placeholder). */
    linkedinUrl: '',
    linkedinPlaceholder: 'linkedin.com/in/your-profile',
    githubUrl: '',
    githubPlaceholder: 'github.com/your-username',
  },
};

export const NAV_ITEMS: NavItem[] = [
  {id: 'home', label: 'Home', href: '#home'},
  {id: 'about', label: 'About', href: '#about'},
  {id: 'skills', label: 'Skills', href: '#skills'},
  {id: 'projects', label: 'Projects', href: '#projects'},
  {id: 'experience', label: 'Experience', href: '#experience'},
  {id: 'adventures', label: 'Adventures', href: '#adventures'},
  {id: 'contact', label: 'Contact', href: '#contact'},
];

export const ABOUT_CONTENT = {
  lead: 'I am a B.Tech Computer Science & Engineering student at Rajasthan Institute of Engineering and Technology, Jaipur, focused on turning ideas into practical, data-driven software.',
  paragraphs: [
    'My core interests sit at the crossroads of Data Science, Generative AI, and Python development. I enjoy breaking down real-world problems into structured logic, exploring how data reveals patterns, and learning modern AI workflows that make everyday tools genuinely helpful.',
    'Beyond coursework, I value clear communication, steady teamwork, and learning by building. Whether working with SQL tables or drafting an itinerary planner powered by LLMs, I aim to stay curious, adaptable, and grounded in fundamentals.',
  ],
  softSkills: [
    'Pressure Handling',
    'Leadership',
    'Team Collaboration',
    'Time Management',
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Rajasthan Institute of Engineering and Technology, Jaipur',
    period: '2023–2027',
  },
  {
    degree: 'Higher Secondary (CBSE)',
    institution: "St. Xavier's School, Nevta, Jaipur",
    period: '2021–2023',
  },
  {
    degree: 'Secondary (CBSE)',
    institution: "St. Xavier's School, Nevta, Jaipur",
    period: '2020–2021',
  },
];

export const SKILL_CATEGORIES: {key: SkillCategoryKey | 'all'; label: string}[] = [
  {key: 'all', label: 'All Skills'},
  {key: 'programming', label: 'Programming'},
  {key: 'libraries', label: 'Libraries'},
  {key: 'tools', label: 'Tools'},
  {key: 'ai', label: 'AI Tools'},
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming',
    focus: 'Core Language',
    description:
      'Application logic, data exploration scripts, and backend workflow prototyping.',
  },
  {
    name: 'SQL',
    category: 'programming',
    categoryLabel: 'Programming',
    focus: 'Relational Data',
    description:
      'Structured table design, CRUD operations, filtering, and record management.',
  },
  {
    name: 'Pandas',
    category: 'libraries',
    categoryLabel: 'Libraries',
    focus: 'Data Analysis',
    description:
      'Organizing, cleaning, and analyzing tabular datasets for practical insights.',
  },
  {
    name: 'NumPy',
    category: 'libraries',
    categoryLabel: 'Libraries',
    focus: 'Numerical Computing',
    description:
      'Array operations and foundational numerical processing for data workflows.',
  },
  {
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Tools',
    focus: 'Version Control',
    description:
      'Tracking project history, branching cleanly, and managing iterative code changes.',
  },
  {
    name: 'GitHub',
    category: 'tools',
    categoryLabel: 'Tools',
    focus: 'Collaboration',
    description:
      'Hosting code repositories, documenting projects, and sharing technical work.',
  },
  {
    name: 'MS Office',
    category: 'tools',
    categoryLabel: 'Tools',
    focus: 'Documentation',
    description:
      'Structured spreadsheets, concise reports, and clear presentation decks.',
  },
  {
    name: 'Power BI (Basics)',
    category: 'tools',
    categoryLabel: 'Tools',
    focus: 'Visualization',
    description:
      'Building foundational visual reports to communicate data summaries clearly.',
  },
  {
    name: 'ChatGPT',
    category: 'ai',
    categoryLabel: 'AI Tools',
    focus: 'Data Synthesis & Drafting',
    description:
      'Structuring ideas, synthesizing research notes, and iterating on prompt queries.',
  },
  {
    name: 'Google Gemini',
    category: 'ai',
    categoryLabel: 'AI Tools',
    focus: 'Research & Problem Solving',
    description:
      'Exploring concepts, summarizing complex material, and drafting project plans.',
  },
  {
    name: 'Microsoft Copilot',
    category: 'ai',
    categoryLabel: 'AI Tools',
    focus: 'Productivity Workflows',
    description:
      'Streamlining documentation, query resolution, and day-to-day technical tasks.',
  },
  {
    name: 'Claude',
    category: 'ai',
    categoryLabel: 'AI Tools',
    focus: 'Analysis & Report Generation',
    description:
      'Refining structured reports, reviewing logic, and clarifying technical writing.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-travel-planner',
    index: '01',
    title: 'AI Travel Planner',
    status: 'In Development',
    summary:
      'An AI-powered travel planning platform built around Python, SQL, and LLM technologies to support personalized trip planning, realistic budget estimation, and thoughtful itinerary generation.',
    highlights: [
      'Personalized trip planning driven by user preferences and travel requirements.',
      'Budget estimation and day-by-day itinerary generation.',
      'Exploring trek packages, transportation, and accommodation comparisons to weigh real trip costs.',
      'Planning integrated travel expense analysis and data-driven recommendations for budget-friendly decisions.',
    ],
    technologies: ['Python', 'SQL', 'AI / LLM'],
    image: '/src/assets/images/project_ai_travel_1798527009168.jpg',
    imageAlt:
      'Winding Himalayan mountain ridge trail looking out toward misty snow-capped peaks at dusk',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'student-management-system',
    index: '02',
    title: 'Student Management System',
    status: 'Completed',
    summary:
      'A practical desktop application for managing student academic records—covering student ID, name, course, and marks—backed by structured SQL storage.',
    highlights: [
      'Structured record management storing student ID, name, course, and marks.',
      'Implemented add, update, search, and delete operations for daily record workflows.',
      'SQL-based relational storage for reliable retrieval and clean data organization.',
    ],
    technologies: ['Python', 'SQL'],
    image: '/src/assets/images/project_student_records_1798527009787.jpg',
    imageAlt:
      'Overhead flat-lay of an open grid notebook, matte olive pen, and steel compass resting on dark slate',
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'AI with Data Science Training',
    organization: 'AU Ignite – Future Skill Academy',
    location: 'Jaipur',
    period: 'Currently Pursuing',
    description:
      'Job-oriented training focused on strengthening practical foundations in artificial intelligence and data science through applied workflows, analytical problem solving, and hands-on learning.',
    focusAreas: ['Data Science', 'Artificial Intelligence', 'Python & SQL'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Introduction to Generative AI',
    issuer: 'IBM SkillsBuild',
    year: '2026',
  },
  {
    title: 'Data Analyst',
    issuer: 'IBM SkillsBuild',
    year: '2025',
  },
];

export const ADVENTURES: AdventureItem[] = [
  {
    id: 'pine-trails',
    title: 'Deodar Trails',
    subtitle: 'Visual Inspiration · Editable Entry',
    caption:
      'Quiet stone paths winding beneath misty evergreens—a visual reminder of steady progress, curiosity, and stepping away from the screen to reset.',
    image: '/src/assets/images/adventure_pine_trail_1798527010991.jpg',
    imageAlt: 'Stone-lined trekking trail disappearing into a misty deodar pine forest',
    aspect: 'portrait',
    editableHint:
      'Replace this image and note in src/data/portfolio.ts with your own trail memory.',
  },
  {
    id: 'alpine-horizons',
    title: 'Ridge Perspectives',
    subtitle: 'Visual Inspiration · Editable Entry',
    caption:
      'Layered Himalayan ridges disappearing into evening clouds. Kept open here as an editable frame for future field notes and travel photography.',
    image: '/src/assets/images/adventure_alpine_ridge_1798527010581.jpg',
    imageAlt: 'Layered snow-dusted Himalayan mountain ridges fading into twilight fog',
    aspect: 'landscape',
    editableHint:
      'Replace this image and note in src/data/portfolio.ts with your own mountain photograph.',
  },
  {
    id: 'still-mornings',
    title: 'High-Pass Stillness',
    subtitle: 'Visual Inspiration · Editable Entry',
    caption:
      'Calm glacial waters and a simple trail cairn at dawn—space reserved for real trekking photos, route notes, and outdoor memories ahead.',
    image: '/src/assets/images/adventure_basecamp_dawn_1798527007187.jpg',
    imageAlt: 'Calm high-altitude glacial lake reflecting snow-capped peaks with a stone cairn at dawn',
    aspect: 'portrait',
    editableHint:
      'Replace this image and note in src/data/portfolio.ts with your own trekking photo.',
  },
];
