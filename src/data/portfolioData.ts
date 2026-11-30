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
  tags: string[];
  isPlaceholder: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; level: string }[];
}

export const PORTFOLIO_DATA = {
  name: 'VASAGIRI ABHINAV',
  firstName: 'ABHINAV',
  lastName: 'VASAGIRI',
  dateOfBirth: '02 Sep 2007',
  bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod.',
  tagline: 'B.E. CSIT Student • 3D Artist • Painter • Gamer',
  heroSubline:
    'Building code at MVSREC by day, sculpting 3D worlds, painting canvases, and breaking the fourth wall in between.',
  education: {
    institution: 'MVSREC (MVSR Engineering College)',
    degree: 'Bachelor of Engineering — Computer Science & Information Technology (CSIT)',
    duration: '2025 – 2029',
    status: 'Currently Pursuing (Undergraduate)',
    location: 'Hyderabad, India',
  },
  contact: {
    email: 'vanihba0@gmail.com',
    phone: '+91 9490597833',
    location: 'Hyderabad, Telangana (Placeholder City/Campus)',
  },
  roles: ['Gamer', '3D Artist', 'Painter', 'Arts & Crafts', 'B.E. CSIT Student'],
  quips: [
    "Maximum effort! Drag my head around, don't worry—healing factor's active.",
    'Yes, this is a voxel head. Wait until you scroll down for the full suit.',
    'CSIT undergrad + 3D artist = dangerous levels of caffeine and polygons.',
    'Chimichangas not included. Custom GLB models and code, however, are.',
    'Fourth wall? Never heard of it. Check out my projects below!',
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
      title: 'CODE & CSIT ARSENAL',
      subtitle: 'B.E. CSIT (2025–2029) Foundations',
      items: [
        { name: 'C / C++ & Python (Placeholder)', level: 'Core CS' },
        { name: 'HTML / CSS / JavaScript', level: 'Web Dev' },
        { name: 'Three.js & WebGL', level: '3D Web' },
        { name: 'Git & Problem Solving', level: 'In Progress' },
      ],
    },
    {
      id: '3d-art',
      title: '3D & DIGITAL SCULPTING',
      subtitle: 'Voxel, Low-Poly & Real-Time Assets',
      items: [
        { name: 'Character Skins & GLB Modeling', level: 'Featured' },
        { name: 'Blockbench / Blender (Placeholder)', level: '3D Pipeline' },
        { name: 'Pixel & UV Texturing', level: 'Sharp' },
        { name: 'Lighting & Camera Framing', level: 'Scene Craft' },
      ],
    },
    {
      id: 'traditional',
      title: 'PAINTING, CRAFTS & GAMING',
      subtitle: 'Hands-On Creativity & Play',
      items: [
        { name: 'Canvas & Traditional Painting', level: 'Artist' },
        { name: 'DIY Arts & Crafts Builds', level: 'Maker' },
        { name: 'Competitive & Sandbox Gaming', level: 'Gamer' },
        { name: 'Visual Storytelling', level: 'Creative' },
      ],
    },
  ] as SkillGroup[],
  projects: [
    {
      id: 'proj-1',
      code: 'MISSION // 01',
      title: 'Custom 3D Character Rig (This Portfolio)',
      category: '3D & Voxel',
      status: 'LIVE NOW',
      summary:
        'My custom GLB character model brought to life in Three.js with pixel-crisp textures, mouse-tracking head rig, and Deadpool-themed studio lighting.',
      tags: ['Three.js', 'GLB', 'React', 'Custom Skin'],
      isPlaceholder: false,
    },
    {
      id: 'proj-2',
      code: 'MISSION // 02',
      title: 'CSIT Engineering Mini-Project (Placeholder)',
      category: 'Engineering / CSIT',
      status: 'PLACEHOLDER',
      summary:
        'Space reserved for your first-year / second-year MVSREC coding build — e.g. a Python CLI tool, C data-structures visualizer, or web app.',
      tags: ['Python', 'C / C++', 'MVSREC Lab'],
      isPlaceholder: true,
    },
    {
      id: 'proj-3',
      code: 'MISSION // 03',
      title: 'Paintings & Handmade Crafts Vault (Placeholder)',
      category: 'Painting & Crafts',
      status: 'ADD PHOTOS',
      summary:
        'A visual showcase for your best physical paintings, sketches, paper/cardboard crafts, and handmade art pieces with close-up views.',
      tags: ['Acrylic / Sketch', 'Arts & Crafts', 'Gallery'],
      isPlaceholder: true,
    },
    {
      id: 'proj-4',
      code: 'MISSION // 04',
      title: 'Minecraft / 3D World Build (Placeholder)',
      category: 'Game Dev',
      status: 'ADD LINK',
      summary:
        'Showcase your favorite custom Minecraft builds, texture packs, resource packs, or 3D game environment experiments.',
      tags: ['Minecraft', '3D Art', 'Level Design'],
      isPlaceholder: true,
    },
  ] as ProjectItem[],
};
