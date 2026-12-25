import {
  BrainCircuit,
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers3,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';

export const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Team', href: '#team', id: 'team' },
  { label: 'Vision', href: '#vision', id: 'vision' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const trustedCompanies = ['Google', 'Microsoft', 'Meta', 'NVIDIA'];

export const whatWeDoCards = [
  {
    number: '01',
    icon: Code2,
    title: 'Web Development',
    description: 'Modern and scalable web solutions.',
    href: '#services',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Graphic & UI/UX Design',
    description: 'Creative designs for your brand.',
    href: '#services',
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Digital Solutions',
    description: 'Smart strategies for digital growth.',
    href: '#services',
  },
  {
    number: '04',
    icon: BrainCircuit,
    title: 'AI & Technology',
    description: 'Innovative AI solutions for tomorrow.',
    href: '#services',
  },
  {
    number: '05',
    icon: Users,
    title: 'Our Team & Projects',
    description: 'Meet our team and explore our work.',
    href: '#projects',
  },
];

export const aboutStats = [
  { value: '40+', label: 'Projects Delivered' },
  { value: '12+', label: 'Creative Technologists' },
  { value: '99%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Innovation Mindset' },
];

export const detailedServices = [
  {
    number: '01',
    icon: Code2,
    title: 'Web Development',
    subtitle: 'Modern & Scalable Web Solutions',
    description:
      'High-performance web applications, marketing sites, and full-stack platforms engineered for speed, security, and effortless scale across every screen.',
    capabilities: [
      'React, Next.js & Modern Frontend',
      'Interactive 3D & WebGL Experiences',
      'API Architecture & Cloud Deployment',
      'Performance & Core Web Vitals Optimization',
    ],
  },
  {
    number: '02',
    icon: Palette,
    title: 'Graphic & UI/UX Design',
    subtitle: 'Creative Designs for Your Brand',
    description:
      'Distinctive visual identities, design systems, and user interfaces crafted with clarity, precision, and a futuristic aesthetic that makes your brand unforgettable.',
    capabilities: [
      'Brand Identity & Visual Guidelines',
      'UI/UX Architecture & Wireframing',
      'Design Systems & Component Libraries',
      'Motion Graphics & Interactive Prototypes',
    ],
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Digital Solutions',
    subtitle: 'Smart Strategies for Digital Growth',
    description:
      'End-to-end digital transformation that connects product strategy, automation, analytics, and customer experience into one cohesive growth engine.',
    capabilities: [
      'Product Strategy & Roadmapping',
      'Workflow Automation & Integrations',
      'E-Commerce & SaaS Platforms',
      'Conversion & Growth Optimization',
    ],
  },
  {
    number: '04',
    icon: BrainCircuit,
    title: 'AI & Technology',
    subtitle: 'Innovative AI Solutions for Tomorrow',
    description:
      'Practical artificial intelligence, intelligent assistants, and emerging technology built to automate complexity and unlock new possibilities.',
    capabilities: [
      'Custom AI Agents & LLM Workflows',
      'Intelligent Data Dashboards',
      'Predictive Analytics & Automation',
      'Emerging Tech R&D Prototyping',
    ],
  },
];

export const projectCategories = ['All', 'Web Platform', 'AI Product', 'Brand & UI/UX'];

export const projects = [
  {
    id: '01',
    name: 'Northstar OS',
    category: 'Web Platform',
    tagline: 'Unified analytics & command platform',
    year: '2026',
    mark: 'N',
    accent: '#078BFF',
    featured: true,
    description:
      'A real-time enterprise analytics dashboard with adaptive visualization grids, dark glassmorphic interfaces, and sub-second data streaming for distributed product teams.',
    deliverables: ['Product Design', 'React Frontend', 'Design System', 'Data Viz'],
    metric: '3.2x faster insights',
  },
  {
    id: '02',
    name: 'Aether AI',
    category: 'AI Product',
    tagline: 'Autonomous workflow copilot studio',
    year: '2026',
    mark: 'A',
    accent: '#00A6FF',
    featured: true,
    description:
      'An AI-native workspace that lets operations teams design, monitor, and deploy multi-step automation agents with transparent reasoning trails and instant human handoffs.',
    deliverables: ['AI UX Architecture', 'Web Application', '3D Visuals', 'Motion'],
    metric: '68% time saved',
  },
  {
    id: '03',
    name: 'Forma Studio',
    category: 'Brand & UI/UX',
    tagline: 'Digital flagship for modern hardware',
    year: '2025',
    mark: 'F',
    accent: '#38BDF8',
    featured: false,
    description:
      'Complete brand identity, editorial art direction, and interactive WebGL product showcase for a next-generation spatial audio and industrial design collective.',
    deliverables: ['Brand Identity', 'UI/UX Design', 'Interactive Store', 'Art Direction'],
    metric: '+140% engagement',
  },
  {
    id: '04',
    name: 'PulseGrid Cloud',
    category: 'Web Platform',
    tagline: 'Developer infrastructure observability',
    year: '2025',
    mark: 'P',
    accent: '#078BFF',
    featured: false,
    description:
      'A sleek observability control center built for cloud-native engineering teams, combining live topology maps with automated anomaly triage and crisp developer ergonomics.',
    deliverables: ['System UI', 'Frontend Engineering', 'Interactive Maps', 'Docs'],
    metric: '99.98% uptime view',
  },
];

// Exact 5 ByteHub team members in required order.
// Place each original unmodified photograph in public/images/team/:
//   anubhab-naskar.jpg, surya-kunti.jpg, suvro-koyal.jpg,
//   ashranu-mandal.jpg, diganta-mondal.jpg
// Fill role, bio, and socials with real details only — empty fields stay hidden.
export const teamMembers = [
  {
    id: '01',
    name: 'Anubhab Naskar',
    photo: '/images/team/anubhab-naskar.jpg',
    objectPosition: 'center 18%',
    role: 'Founder & CEO',
    responsibilities: [
      'Company Management',
      'Business Planning & Strategy',
      'Project Leadership',
    ],
    socials: {
      linkedin: '',
      github: '',
      twitter: '',
    },
  },
  {
    id: '02',
    name: 'Surya Kunti',
    photo: '/images/team/surya-kunti.jpg',
    objectPosition: 'center 18%',
    role: 'Frontend Developer & Website Planner',
    responsibilities: [
      'Frontend Development',
      'Website Planning & Analysis',
      'UI Design & Structure',
    ],
    socials: {
      linkedin: '',
      github: '',
      twitter: '',
    },
  },
  {
    id: '03',
    name: 'Suvro Koyal',
    photo: '/images/team/suvro-koyal.jpg',
    objectPosition: '58% 16%',
    role: 'Backend Developer & Deployment Engineer',
    responsibilities: [
      'Backend & Database Development',
      'Database Management',
      'Website Deployment',
    ],
    socials: {
      linkedin: '',
      github: '',
      twitter: '',
    },
  },
  {
    id: '04',
    name: 'Ashranu Mandal',
    photo: '/images/team/ashranu-mandal.jpg',
    objectPosition: 'center top',
    role: 'Backend & API Developer',
    responsibilities: [
      'API Development',
      'Database Management',
      'Backend Functionality',
    ],
    socials: {
      linkedin: '',
      github: '',
      twitter: '',
    },
  },
  {
    id: '05',
    name: 'Diganta Mondal',
    photo: '/images/team/diganta-mondal.jpg',
    objectPosition: 'center 20%',
    role: 'Website Testing & Quality Assurance',
    responsibilities: [
      'Complete Website Testing',
      'Bug Detection & Fixing',
      'Functionality & Performance Checking',
    ],
    socials: {
      linkedin: '',
      github: '',
      twitter: '',
    },
  },
];

export const visionPillars = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Design Without Limits',
    text: 'Every interface should feel effortless, cinematic, and unmistakably purposeful — pushing beyond generic templates.',
  },
  {
    number: '02',
    icon: Cpu,
    title: 'Human-Centered Intelligence',
    text: 'We harness AI and emerging engineering to amplify creativity, solve real problems, and empower teams.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Built for Tomorrow',
    text: 'Clean architecture, durable performance, and forward-thinking scalability form the foundation of everything we ship.',
  },
];

export const visionRoadmap = [
  {
    phase: 'Now',
    title: 'Precision Digital Studio',
    detail: 'Partnering with ambitious founders and brands on flagship web, UI/UX, and AI experiences.',
    icon: Rocket,
  },
  {
    phase: 'Next',
    title: 'Interactive Spatial Web',
    detail: 'Expanding real-time 3D web experiences and bespoke AI workflow tools across industries.',
    icon: Globe,
  },
  {
    phase: 'Future',
    title: 'Global Innovation Lab',
    detail: 'Growing a multidisciplinary collective shaping next-generation software and digital ecosystems.',
    icon: Compass,
  },
  {
    phase: 'Always',
    title: 'Creative Velocity',
    detail: 'Keeping curiosity, craftsmanship, and measurable impact at the heart of every release.',
    icon: Zap,
  },
];
