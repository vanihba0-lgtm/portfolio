export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
  iconKey: 'linkedin' | 'instagram' | 'github' | 'artstation' | 'mail' | 'phone';
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: '3D & Voxel' | 'Engineering / CSIT' | 'Painting & Crafts' | 'Game Dev';
  status: string;
  summary: string;
  features?: string[];
  tags: string[];
  isPlaceholder: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; level: string }[];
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
  firstName: 'ABHINAV',
  lastName: 'VASAGIRI',
  dateOfBirth: '02 Sep 2007',
  bio: 'B.E. CSIT undergraduate at MVSREC (2025–2029) from Hyderabad, India. Combining foundational programming in C, Python, and SQL with 3D modeling in Blender, real-time game development in Unreal Engine, traditional painting, and hands-on arts & crafts.',
  heroSubline:
    'Building code at MVSREC by day, sculpting 3D worlds, painting canvases, and crafting interactive experiences.',
  education: {
    institution: 'MVSREC (MVSR Engineering College)',
    degree: 'Bachelor of Engineering - Computer Science & Information Technology (CSIT)',
    duration: '2025 – 2029',
    status: 'Currently Pursuing (Undergraduate)',
    location: 'Hyderabad, India',
  },
  contact: {
    email: 'vanihba0@gmail.com',
    phone: '+91 9490597833',
    location: 'Hyderabad, India',
  },
  roles: ['Gamer', '3D Artist', 'Painter', 'Arts & Crafts'],
  creativeDisciplines: [
    { name: '3D Art & Worlds', detail: 'Blender asset modeling & scene craft' },
    { name: 'Gaming & Design', detail: 'Mystery gameplay & level atmosphere' },
    { name: 'Painting', detail: 'Color, composition & visual expression' },
    { name: 'Arts & Crafts', detail: 'Tactile, detail-oriented creative builds' },
  ],
  quips: [
    "Maximum effort! Drag my head around, don't worry—healing factor's active.",
    'Yes, this is a voxel rig. Keep scrolling for the full scroll-choreographed showcase.',
    'CSIT undergrad + 3D artist = dangerous levels of caffeine and polygons.',
    'Chimichangas not included. Custom GLB models and code, however, are.',
    'Fourth wall? Never heard of it. Check out "Don\'t Help Sophia" below!',
  ],
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@v.abhinav_roll',
      url: 'https://www.instagram.com/v.abhinav_roll',
      isPlaceholder: false,
      iconKey: 'instagram',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/vasagiri-abhinav-96724338a',
      url: 'https://www.linkedin.com/in/vasagiri-abhinav-96724338a/',
      isPlaceholder: false,
      iconKey: 'linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/Arbhit0902',
      url: 'https://github.com/Arbhit0902',
      isPlaceholder: false,
      iconKey: 'github',
    },
    {
      id: 'email',
      label: 'Student Email',
      handle: 'vanihba0@gmail.com',
      url: 'mailto:vanihba0@gmail.com',
      isPlaceholder: false,
      iconKey: 'mail',
    },
    {
      id: 'phone',
      label: 'Mobile',
      handle: '+91 9490597833',
      url: 'tel:+919490597833',
      isPlaceholder: false,
      iconKey: 'phone',
    },
  ] as SocialLink[],
  skillGroups: [
    {
      id: 'engineering',
      title: 'CODE ARSENAL',
      subtitle: 'B.E. CSIT (2025–2029)',
      items: [
        { name: 'C Programming', level: 'Core CS' },
        { name: 'Python', level: 'Scripting' },
        { name: 'SQL', level: 'Databases' },
      ],
    },
    {
      id: '3d-art',
      title: '3D & GAME ENGINE',
      subtitle: 'Modeling, Real-Time Scenes & Worlds',
      items: [
        { name: 'Blender', level: '3D Pipeline' },
        { name: 'Unreal Engine', level: 'Game Dev' },
      ],
    },
  ] as SkillGroup[],
  projects: [
    {
      id: 'proj-1',
      code: 'MISSION // 01',
      title: "Don't Help Sophia — 3D Horror Mystery Game",
      category: 'Game Dev',
      status: 'FEATURED',
      summary:
        'Developed a 3D horror investigation game using Blender and Unreal Engine. Players explore multiple rooms, investigate objects, discover clues, and solve a mysterious case as they progress through the game.',
      features: [
        '3D asset integration',
        'Player movement & exploration',
        'Multi-room investigation',
        'Clue discovery & mystery-solving gameplay',
      ],
      tags: ['Blender', 'Unreal Engine', '3D Horror', 'Mystery'],
      isPlaceholder: false,
    },
  ] as ProjectItem[],
};
