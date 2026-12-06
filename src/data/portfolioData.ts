export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
  iconKey: 'linkedin' | 'instagram' | 'github' | 'artstation' | 'mail' | 'phone';
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  tagline?: string;
  category: string;
  status: string;
  summary: string;
  features?: string[];
  tags: string[];
  link?: ProjectLink;
  isPlaceholder: boolean;
}

export interface SkillEntry {
  name: string;
  level: string;
  status?: 'established' | 'learning';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'code' | 'layers' | 'sparkles';
  items: SkillEntry[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  credential: string;
  periodOrScore: string;
  detail: string;
}

export interface AcademicAchievement {
  id: string;
  exam: string;
  result: string;
}

export interface CredentialItem {
  id: string;
  kind: 'CERTIFICATION' | 'PARTICIPATION';
  title: string;
  issuer: string;
  date: string;
  note?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ChapterStage {
  index: number;
  id: string;
  code: string;
  label: string;
  navLabel: string;
}

export const PORTFOLIO_STAGES: ChapterStage[] = [
  { index: 0, id: 'hero', code: '00', label: '00 // INTRO', navLabel: 'Intro' },
  { index: 1, id: 'about', code: '01', label: '01 // DOSSIER', navLabel: '01. Dossier' },
  { index: 2, id: 'skills', code: '02', label: '02 // ARSENAL', navLabel: '02. Arsenal' },
  { index: 3, id: 'projects', code: '03', label: '03 // MISSIONS', navLabel: '03. Missions' },
  { index: 4, id: 'contact', code: '04', label: '04 // COMMS', navLabel: '04. Comms' },
];

export const PORTFOLIO_DATA = {
  name: 'VASAGIRI ABHINAV',
  displayName: 'Vasagiri Abhinav',
  firstName: 'ABHINAV',
  lastName: 'VASAGIRI',
  dateOfBirth: '02 Sep 2007',
  heroBadge: 'B.TECH CSIT • INDIE GAME DEV • CREATIVE TECH',
  bio: "I'm a second-year B.Tech student in Computer Science and Information Technology at MVSR Engineering College. I like designing and building things myself, and learn fastest by experimenting.",
  heroSubline:
    'Second-year B.Tech (CSIT) student at MVSR Engineering College building indie games, AI prototypes, and web apps.',
  education: {
    institution: 'MVSR Engineering College',
    degree: 'B.Tech — Computer Science and Information Technology (CSIT)',
    year: 'Second Year',
    duration: '2025 – 2029',
    status: 'Currently Pursuing (Undergraduate)',
    location: 'Hyderabad, Telangana, India',
  },
  educationHistory: [
    {
      id: 'mvsr',
      institution: 'MVSR Engineering College',
      credential: 'B.Tech — Computer Science and Information Technology (CSIT)',
      periodOrScore: 'Second Year (2025 – 2029)',
      detail: 'Hyderabad, Telangana, India',
    },
    {
      id: 'sri-chaitanya',
      institution: 'Sri Chaitanya Junior College',
      credential: 'Intermediate Education',
      periodOrScore: '860 / 1000 (86%)',
      detail: 'Pre-University / Higher Secondary',
    },
  ] as EducationEntry[],
  entranceExams: [
    {
      id: 'eapcet',
      exam: 'Telangana EAMCET / EAPCET',
      result: 'Rank 15,854',
    },
    {
      id: 'jee',
      exam: 'JEE Main',
      result: '74.11 percentile',
    },
  ] as AcademicAchievement[],
  contact: {
    email: 'Vanihba0@gmail.com',
    phone: '+91 94905 97833',
    location: 'Chaitanyapuri, Hyderabad, Telangana, India',
  },
  roles: [
    'Computer Science Student',
    'Indie Game Developer',
    'Creative Technologist',
    '3D Modelling Enthusiast',
    'Game Development Enthusiast',
  ],
  interests: [
    'Game development',
    'Unreal Engine',
    'Blender',
    '3D modelling',
    'Programming',
    'Creative experimentation',
    'AI-powered applications',
    'Building independent projects',
  ],
  quips: [
    "Maximum effort! Drag my head around, don't worry—healing factor's active.",
    'Yes, this is a voxel rig. Keep scrolling for the full scroll-choreographed showcase.',
    'CSIT second-year + indie game dev = dangerous levels of caffeine and polygons.',
    'Chimichangas not included. Custom GLB models, AI prototypes, and C++/Python however, are.',
    'Fourth wall? Never heard of it. Check out "Don\'t Help Sophia" and JANSETU below!',
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/vanihba0-lgtm',
      url: 'https://github.com/vanihba0-lgtm',
      isPlaceholder: false,
      iconKey: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Vasagiri Abhinav',
      url: 'https://www.linkedin.com/in/vasagiri-abhinav-96724338a/',
      isPlaceholder: false,
      iconKey: 'linkedin',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@V.abhinav_Roll',
      url: 'https://www.instagram.com/V.abhinav_Roll/',
      isPlaceholder: false,
      iconKey: 'instagram',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'Vanihba0@gmail.com',
      url: 'mailto:Vanihba0@gmail.com',
      isPlaceholder: false,
      iconKey: 'mail',
    },
    {
      id: 'phone',
      label: 'Phone',
      handle: '+91 94905 97833',
      url: 'tel:+919490597833',
      isPlaceholder: false,
      iconKey: 'phone',
    },
  ] as SocialLink[],
  skillGroups: [
    {
      id: 'programming',
      title: 'CODE & WEB ARSENAL',
      subtitle: 'Programming Languages & Core CS',
      iconKey: 'code',
      items: [
        { name: 'Python', level: 'Established', status: 'established' },
        { name: 'C', level: 'Working Knowledge', status: 'established' },
        { name: 'C++', level: 'Currently Learning', status: 'learning' },
        { name: 'HTML', level: 'Web Foundations', status: 'established' },
        { name: 'SQL', level: 'Databases', status: 'established' },
      ],
    },
    {
      id: '3d-game',
      title: 'GAME DEV & 3D CREATIVE',
      subtitle: 'Indie Worlds, Engines & Digital Craft',
      iconKey: 'layers',
      items: [
        { name: 'Unreal Engine', level: 'Game Dev (Learning)', status: 'learning' },
        { name: 'Blender', level: '3D Modelling (Learning)', status: 'learning' },
        { name: 'Indie Game Development', level: 'Solo Builds', status: 'established' },
        { name: 'Game Design', level: 'Systems & Pacing', status: 'established' },
        { name: 'Digital Creativity', level: 'Visual Expression', status: 'established' },
      ],
    },
    {
      id: 'development',
      title: 'DEV & EXPERIMENTATION',
      subtitle: 'AI Workflows & Rapid Prototyping',
      iconKey: 'sparkles',
      items: [
        { name: 'AI-Assisted Development', level: 'LLM Integration', status: 'established' },
        { name: 'Web Development Fundamentals', level: 'Frontend & APIs', status: 'established' },
        { name: 'Prototyping', level: 'Fast Iteration', status: 'established' },
        { name: 'Creative Experimentation', level: 'Hands-On Learning', status: 'established' },
      ],
    },
  ] as SkillGroup[],
  projects: [
    {
      id: 'dont-help-sophia',
      code: 'MISSION // 01',
      title: "Don't Help Sophia",
      tagline: '3D Horror Mystery Game • Independent Build (~1 Year)',
      category: 'Indie Game',
      status: 'PREPARING FOR LAUNCH',
      summary:
        'My first indie game, designed and developed independently over approximately one year using Blender and Unreal Engine. Players explore multiple rooms, investigate objects, discover clues, and solve a mysterious case as they progress.',
      features: [
        '3D asset integration & multi-room exploration',
        'Player movement, clue discovery & mystery-solving gameplay',
      ],
      tags: ['Blender', 'Unreal Engine', 'Indie Game', '3D Horror'],
      link: {
        label: 'Official Trailer',
        url: 'https://youtu.be/TeyOjw901_4',
      },
      isPlaceholder: false,
    },
    {
      id: 'jansetu',
      code: 'MISSION // 02',
      title: 'JANSETU',
      tagline: 'Suno. Samjho. Suljhao.',
      category: 'Smart India Hackathon',
      status: 'SIH PROTOTYPE',
      summary:
        'An integrated AICTE complaint monitoring and tracking dashboard project developed for Smart India Hackathon to monitor and track institution-related complaint cases across AICTE bureaus and cells.',
      tags: ['Python', 'AICTE Dashboard', 'Case Tracking', 'SIH'],
      isPlaceholder: false,
    },
    {
      id: 'prompt-dungeon',
      code: 'MISSION // 03',
      title: 'Prompt Dungeon: The Last Exhibition',
      category: 'Interactive Mystery',
      status: 'OPEN SOURCE',
      summary:
        'An interactive detective mystery experience where players interrogate suspects, inspect crime scene evidence, verify alibis, and record deductions in a Truth Ledger.',
      tags: ['React', 'TypeScript', 'FastAPI', 'SQLite'],
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/vanihba0-lgtm/prompt-dungeon',
      },
      isPlaceholder: false,
    },
    {
      id: 'the-last-manual',
      code: 'MISSION // 04',
      title: 'The Last Manual',
      category: 'AI Visual Troubleshooting',
      status: 'PROTOTYPE',
      summary:
        'An AI-powered visual troubleshooting and repair guidance prototype where users provide an image of an unfamiliar object and receive contextual, adaptive repair guidance.',
      tags: ['Gemma 3', 'OpenRouter', 'Python/FastAPI', 'ElevenLabs'],
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/vanihba0-lgtm/The-last-manual',
      },
      isPlaceholder: false,
    },
    {
      id: 'instalite',
      code: 'MISSION // 05',
      title: 'InstaLite',
      category: 'Open-Source Contribution',
      status: 'CONTRIBUTION',
      summary:
        'An open-source contribution to a photo-sharing application, implementing an interactive story viewer experience backed by Supabase.',
      tags: ['JavaScript', 'Supabase', 'Story Viewer', 'Open Source'],
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/vanihba0-lgtm/instalite',
      },
      isPlaceholder: false,
    },
    {
      id: 'cgpa-calculator',
      code: 'MISSION // 06',
      title: 'CGPA Calculator',
      category: 'Web Utility',
      status: 'GITHUB REPO',
      summary:
        'A client-side Semester GPA and cumulative CGPA calculator with a "What-If" semester simulator and target GPA estimator.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/vanihba0-lgtm/hackweek_cgpa',
      },
      isPlaceholder: false,
    },
    {
      id: 'simpleketh2',
      code: 'MISSION // 07',
      title: 'SimpleKeth2',
      category: 'Full-Stack Web App',
      status: 'GITHUB REPO',
      summary:
        'Multi-service web platform combining a Next.js/TypeScript frontend with Django REST, PostgreSQL, and microservice components.',
      tags: ['Next.js', 'TypeScript', 'Django', 'Python'],
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/vanihba0-lgtm/SimpleKeth2',
      },
      isPlaceholder: false,
    },
    {
      id: 'skillpath',
      code: 'MISSION // 08',
      title: 'SkillPath',
      category: 'Listed Project',
      status: 'PROJECT',
      summary: 'Independent learning-path project listed in Abhinav’s portfolio.',
      tags: ['Independent Project'],
      isPlaceholder: false,
    },
  ] as ProjectItem[],
  certifications: [
    {
      id: 'oci-genai-2025',
      kind: 'CERTIFICATION',
      title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle University',
      date: 'October 2025',
      imageUrl: '/certificates/oracle-oci-genai-2025.webp',
      imageAlt: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional certificate',
    },
  ] as CredentialItem[],
  hackathons: [
    {
      id: 'code-a-thon-feb-2026',
      kind: 'PARTICIPATION',
      title: 'Code-A-Thon',
      issuer: 'Forge Alumnus, MVSR Engineering College',
      date: '4 February 2026',
      note: 'Certificate of Participation',
      imageUrl: '/certificates/code-a-thon-forge-2026.webp',
      imageAlt: 'Certificate of Participation for Code-A-Thon at MVSR Engineering College on 4 February 2026',
    },
    {
      id: 'ai-codeathon-feb-2026',
      kind: 'PARTICIPATION',
      title: 'AI Codeathon',
      issuer: 'Forge Alumnus with Microsoft, Hyderabad',
      date: '7 February 2026',
      note: 'Certificate of Participation',
      imageUrl: '/certificates/ai-codeathon-microsoft-2026.webp',
      imageAlt: 'Certificate of Participation for AI Codeathon at Microsoft Hyderabad on 7 February 2026',
    },
    {
      id: 'samavarthan-2k26',
      kind: 'PARTICIPATION',
      title: 'Samavarthan 2K26 Hackathon',
      issuer: 'MVSR with IEEE Computer Society Hyderabad Section',
      date: '17–18 April 2026',
      note: 'Certificate of Participation',
      imageUrl: '/certificates/samavarthan-2k26-hackathon.webp',
      imageAlt: 'Certificate of Participation for Samavarthan 2K26 Hackathon on 17-18 April 2026',
    },
  ] as CredentialItem[],
};
