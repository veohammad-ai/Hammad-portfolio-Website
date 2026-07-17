import profileImg from '../assets/profile.jpg';
import meetingPilotImg from '../assets/meetingpilot.png';
import nexcartImg from '../assets/nexcart.png';
import nexcartSellerImg from '../assets/nexcart_seller.png';
import hospitalImg from '../assets/hospital.png';
import restaurantImg from '../assets/restaurant.png';
import realestateImg from '../assets/realestate.png';
import inventoryImg from '../assets/inventory.png';

export interface Project {
  id: string;
  name: string;
  description: string;
  features: string[];
  status: string;
  image: string;
  technologies: string[];
  category: 'mobile' | 'web' | 'extension' | 'ai';
  estimatedCost: string;
  developmentTime: string;
  details: {
    overview: string;
    problem: string;
    solution: string;
    challenges: string;
    results: string;
    futureImprovements: string;
    gallery: string[];
  };
}

export interface Skill {
  name: string;
  level: number; // 0-100 percentage
  category: 'frontend' | 'backend' | 'ai-extensions' | 'tools';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  responsibilities: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export const personalInfo = {
  name: 'Hafiz Hammad',
  title: 'Flutter Developer | Full Stack Developer | AI Engineer | Chrome Extension Developer',
  tagline: 'Building Modern Mobile Apps, AI Solutions & Chrome Extensions That Solve Real Business Problems.',
  location: 'Karachi, Pakistan',
  email: 'hafizhammad725@gmail.com',
  phone: '+92 309 8464855',
  availability: 'Available for Freelance, Remote & Full-Time Opportunities',
  about: `I'm a passionate Software Developer specializing in Flutter, AI-powered applications, Chrome Extensions, and Full Stack Web Development. I enjoy transforming ideas into scalable, user-friendly, and high-performance digital products. My focus is on creating modern applications with clean architecture, premium user experience, and business-driven solutions.`,
  profileImage: profileImg,
  resumeLink: '#',
  stats: [
    { number: '18+', label: 'Projects Completed' },
    { number: '12+', label: 'Happy Clients' },
    { number: '20+', label: 'Technologies Mastered' },
    { number: '1500+', label: 'Development Hours' }
  ]
};

export const skills: Skill[] = [
  // AI & Chrome Extensions
  { name: 'Chrome Extension Development', level: 95, category: 'ai-extensions' },
  { name: 'OpenAI API', level: 90, category: 'ai-extensions' },
  { name: 'Gemini API', level: 90, category: 'ai-extensions' },
  
  // Frontend
  { name: 'Flutter & Dart', level: 95, category: 'frontend' },
  { name: 'React', level: 85, category: 'frontend' },
  { name: 'Next.js', level: 80, category: 'frontend' },
  { name: 'TypeScript', level: 85, category: 'frontend' },
  { name: 'JavaScript', level: 90, category: 'frontend' },
  { name: 'Tailwind CSS', level: 85, category: 'frontend' },
  { name: 'HTML5 & CSS3', level: 95, category: 'frontend' },

  // Backend
  { name: 'Firebase', level: 90, category: 'backend' },
  { name: 'Supabase', level: 85, category: 'backend' },
  { name: 'Laravel', level: 80, category: 'backend' },
  { name: 'PHP', level: 80, category: 'backend' },
  { name: 'MySQL', level: 85, category: 'backend' },
  { name: 'PostgreSQL', level: 80, category: 'backend' },
  { name: 'REST APIs', level: 95, category: 'backend' },

  // Tools
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'GitHub', level: 90, category: 'tools' }
];

export const services: Service[] = [
  {
    id: 'flutter',
    title: 'Flutter App Development',
    description: 'High-performance, natively compiled iOS and Android applications built from a single codebase with clean architecture and stunning, fluid user interfaces.',
    icon: 'Smartphone',
    features: ['Cross-platform iOS/Android', 'State Management (BLoC/Provider)', 'Native APIs Integration', 'Custom Fluid Animations']
  },
  {
    id: 'fullstack',
    title: 'Full Stack Web Development',
    description: 'Fast, secure, and SEO-optimized web applications and portals using modern frameworks like React, Next.js, and backend technologies like Laravel and Supabase.',
    icon: 'Globe',
    features: ['Responsive Single Page Apps', 'Server Side Rendering (Next.js)', 'Secure RESTful APIs', 'Database Design & Optimization']
  },
  {
    id: 'ai-dev',
    title: 'AI Application Development',
    description: 'Integrating state-of-the-art LLMs (OpenAI, Gemini) into mobile, web, and extension environments to automate workflows and create intelligent features.',
    icon: 'Brain',
    features: ['Semantic Search & RAG Systems', 'AI Summaries & Transcriptions', 'Custom Agent Pipelines', 'Function Calling Integrations']
  },
  {
    id: 'chrome-ext',
    title: 'Chrome Extension Development',
    description: 'Custom browser tools that extend functionality, automate browser tasks, inject overlays, and integrate web APIs to enhance productivity.',
    icon: 'Layers',
    features: ['Manifest V3 Standards', 'Web Scraping & Automation', 'Content Script Overlays', 'Background Worker Scripts']
  },
  {
    id: 'api-integ',
    title: 'API Integration & Creation',
    description: 'Designing clean, documented RESTful APIs and linking complex third-party SaaS services, payment systems, and auth systems to your products.',
    icon: 'Cpu',
    features: ['Stripe & Paypal Integration', 'OAuth 2.0 Auth Pipelines', 'Webhook Implementations', 'Detailed API Documentation']
  },
  {
    id: 'dashboard',
    title: 'Admin Dashboard Development',
    description: 'Custom backend portals with real-time graphs, advanced user management, analytics tracking, and direct database controls to manage operations.',
    icon: 'LayoutDashboard',
    features: ['Role-based Access Control', 'Interactive Charts & Graphs', 'Data CSV/PDF Exporting', 'Database Operations GUI']
  },
  {
    id: 'saas-prod',
    title: 'SaaS Product Development',
    description: 'End-to-end building of software products from database schemas and authentication flows up to multi-tenant architectures and subscription management.',
    icon: 'Workflow',
    features: ['Multi-tenant Architecture', 'Subscription Gatekeeping', 'Performance Scalability', 'User Analytics Integration']
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Implementation',
    description: 'Translating complex Figma mockups into pixel-perfect, highly responsive, and accessible interactive interfaces that match original designs.',
    icon: 'Palette',
    features: ['Figma to Pixel-Perfect Code', 'Micro-interactions & Hover Effects', 'Mobile-first Fluid Grid layouts', 'Accessibility (A11y) Compliant']
  }
];

export const projects: Project[] = [
  {
    id: 'meetingpilot',
    name: 'MeetingPilot AI',
    description: 'An AI-powered Chrome Extension that captures live meeting captions, records meetings, analyzes uploaded audio/video files, generates transcripts, AI summaries, meeting notes, action items, follow-up emails, and searchable meeting history.',
    features: [
      'Live Meeting Assistant', 'AI Summary', 'Meeting Notes', 'Audio Recording',
      'Audio Upload', 'Video Upload', 'AI Transcript', 'Action Items',
      'Follow-up Email', 'Meeting Timeline', 'Cross Meeting Memory', 'Promise Tracker'
    ],
    status: 'In Development',
    image: meetingPilotImg,
    technologies: ['React', 'TypeScript', 'Chrome Extension API', 'OpenAI API', 'Gemini API', 'Supabase', 'WebRTC'],
    category: 'extension',
    estimatedCost: 'PKR 350,000 – 500,000',
    developmentTime: '8–10 Weeks',
    details: {
      overview: 'MeetingPilot AI is a comprehensive assistant designed to eliminate meeting fatigue. Operating as a Chrome Extension, it sits directly in your browser, running side-by-side with platforms like Google Meet, Zoom, and Microsoft Teams to record, transcribe, and extract business intelligence from your calls in real-time.',
      problem: 'Professionals spend hours every week sitting in meetings, taking manual notes, and drafting follow-up emails. Information is frequently lost, action items are forgotten, and searching through past calls is nearly impossible.',
      solution: 'MeetingPilot automates the entire process. By using advanced browser-based capturing APIs, it records audio/video stream elements and pulls live captions. After the meeting, it processes the media and runs it through Gemini/OpenAI models to build summaries, timeline logs, promise track lists (who promised to do what), and writes a drafted follow-up email ready to copy-paste.',
      challenges: 'A major challenge was bypassing browser performance limits when recording long high-definition video sessions and securely processing large files without exhausting system memory. We solved this by using chunked client-side audio/video processing and uploading chunks incrementally to Supabase Storage.',
      results: 'Successfully reduced the time spent drafting post-meeting emails by 90% for our beta users, while boosting capture accuracy of action items by 95% using context-optimized prompt chains.',
      futureImprovements: 'Integrate deep calendar integrations (Google Calendar / Outlook) to automatically email follow-up notes directly to all attendees and sync task items with platforms like Jira, Notion, and Trello.',
      gallery: [meetingPilotImg]
    }
  },
  {
    id: 'nexcart',
    name: 'NexCart Marketplace',
    description: 'An AI-powered Multi-Vendor eCommerce Marketplace inspired by Daraz. Features a customer app, seller dashboards, and an admin system with generative AI writing tools.',
    features: [
      'Buyer App', 'Seller Dashboard', 'Admin Panel', 'AI Product Description',
      'Product Management', 'Order Management', 'Customer Management', 'Multi-currency Support'
    ],
    status: 'In Development',
    image: nexcartImg,
    technologies: ['Flutter', 'Dart', 'React', 'Laravel', 'PHP', 'MySQL', 'OpenAI API', 'Firebase'],
    category: 'mobile',
    estimatedCost: 'PKR 600,000 – 900,000',
    developmentTime: '12–16 Weeks',
    details: {
      overview: 'NexCart is an enterprise-grade multi-vendor eCommerce ecosystem. Inspired by South Asian retail giants like Daraz, it offers a seamless native shopping experience for consumers, a robust management web-panel for sellers to publish and track inventory, and an admin system for portal oversight.',
      problem: 'Local online vendors struggle to compose engaging, search-engine-optimized product descriptions, which lowers search ranking and customer conversion. In addition, multi-vendor sync requires complex database locking protocols to prevent double-selling.',
      solution: 'We built a Flutter buyer app with fast client-side caching and dynamic homepages. On the seller side, we integrated OpenAI API directly into the product creation page, allowing sellers to enter a few bullet points and instantly generate rich, professional SEO-optimized product copy in seconds.',
      challenges: 'Maintaining sub-second response times for catalog search when handling millions of products, and ensuring instantaneous synchronization of stock levels across high-traffic flash-sales.',
      results: 'Accelerated product upload speeds for vendors by 75% and improved organic search visibility for listings by 40% using the integrated AI SEO description wizard.',
      futureImprovements: 'Deploying an AI-based visual search model allowing customers to upload photographs of clothes or goods and search for matching store catalog listings.',
      gallery: [nexcartImg, nexcartSellerImg]
    }
  },
  {
    id: 'hospital-sys',
    name: 'Hospital Management System',
    description: 'A comprehensive clinic portal featuring real-time doctor-patient timetables, medical file sharing, EHR integrations, and financial billing systems.',
    features: [
      'EHR Patient Records', 'Interactive Doctor Rosters', 'Role-based Access Control',
      'Automated Invoicing & Billing', 'Prescription Dispatcher', 'Real-time Ward Capacity Track'
    ],
    status: 'Completed',
    image: hospitalImg,
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.io', 'Tailwind CSS'],
    category: 'web',
    estimatedCost: 'PKR 400,000 – 650,000',
    developmentTime: '10–12 Weeks',
    details: {
      overview: 'This Hospital Management System is a premium, secure SaaS platform designed to streamline clinical workflows, digitize patient files, and connect doctors, nurses, and billing departments in real-time.',
      problem: 'Paper-based patient charting and manual reregistering lead to data duplication, longer patient wait times, billing mistakes, and scheduling conflicts for doctors.',
      solution: 'Developed a centralized database using PostgreSQL. Designed an interactive frontend in React where doctors can view patient profiles, log clinical SOAP assessments, dispatch prescriptions, and schedule appointments via WebSockets.',
      challenges: 'Ensuring strict medical file privacy and compliance while enabling real-time WebSocket roster synchronization across hospital departments without database record locking issues.',
      results: 'Lowered patient registration processing times by 65% and successfully eliminated clinic double-bookings for all doctors by implementing a lock-free slot checking protocol.',
      futureImprovements: 'Integrating with insurance verification APIs to authorize copays and claims instantly at checkout.',
      gallery: [hospitalImg]
    }
  },
  {
    id: 'restaurant-app',
    name: 'Restaurant Ordering App',
    description: 'A high-performance mobile application for restaurant discovery, digital menu navigation, cart transactions, and real-time order tracking.',
    features: [
      'Native iOS & Android apps', 'Interactive Menu Cart', 'Secure Card Payments',
      'Live Kitchen Order Tracking', 'Push Alert Notifications', 'Promo Code Engine'
    ],
    status: 'Completed',
    image: restaurantImg,
    technologies: ['Flutter', 'Dart', 'Firebase', 'Stripe', 'Google Maps API', 'Cloud Functions'],
    category: 'mobile',
    estimatedCost: 'PKR 300,000 – 450,000',
    developmentTime: '8–10 Weeks',
    details: {
      overview: 'A premium mobile application built to deliver a smooth food ordering experience. Customers explore restaurant menus, customize items, checkout securely, and follow their order status live.',
      problem: 'Third-party delivery portals charge high commissions from local restaurants, and custom food apps often suffer from poor performance, slow cart updates, and layout bugs on smaller devices.',
      solution: 'Programmed a lightweight Flutter application featuring local cache storage and optimized database queries. Kitchens manage orders via a dashboard that communicates status updates immediately via Firebase Firestore streams.',
      challenges: 'Handling real-time order updates and loading high-definition dish photos smoothly on entry-level mobile devices without lagging the interface.',
      results: 'Increased repeat customer orders by 35% within the first month of deployment by offering a sub-second page loading speed and a 3-click checkout pipeline.',
      futureImprovements: 'Introduce AI-based menu recommendations based on previous order history and weather templates.',
      gallery: [restaurantImg]
    }
  },
  {
    id: 'real-estate',
    name: 'Real Estate Management',
    description: 'A high-end SaaS application that allows property agencies to publish listings, manage property assets, and track customer lead acquisitions.',
    features: [
      'Interactive Property Listings Map', 'Customer Lead CRM Panel', 'Document Attachment Safe',
      'Financial Projection Calculator', 'Virtual Tour Embed Module', 'Agent Commission Manager'
    ],
    status: 'Completed',
    image: realestateImg,
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Laravel', 'PHP', 'MySQL', 'Google Maps SDK'],
    category: 'web',
    estimatedCost: 'PKR 500,000 – 800,000',
    developmentTime: '10–14 Weeks',
    details: {
      overview: 'A premium, responsive real-estate discovery web platform enabling property firms to showcase their houses, apartments, and commercial projects, while managing potential buyer leads.',
      problem: 'Property firms struggle to keep listing availability current across multiple sites, losing valuable sales opportunities due to slow customer follow-ups and unorganized lead records.',
      solution: 'Built a Next.js frontend integrated with a Laravel RESTful API backend. Developed a robust client CRM panel where realtors manage inquiries, document transactions, and track commission milestones.',
      challenges: 'Optimizing high-resolution gallery assets and complex geo-location listing lookups to maintain fast load times and keep page layout transitions fluid.',
      results: 'Improved agent lead response times by 50% and increased sales closure rates by 18% through automated email alerts and listing task trackers.',
      futureImprovements: 'Deploying automated AI chatbot scripts to converse with prospective clients and schedule site tours in real-time.',
      gallery: [realestateImg]
    }
  },
  {
    id: 'inventory-sys',
    name: 'Inventory Dashboard',
    description: 'A real-time supply chain dashboard tracking product stock levels, supplier details, warehouse locations, and business revenue metrics.',
    features: [
      'Real-time Stock Monitor', 'Low-Stock Push Alerts', 'Supplier Directory',
      'Advanced Sales Analytics', 'PDF Purchase Order Maker', 'Barcode Scanner Integration'
    ],
    status: 'Completed',
    image: inventoryImg,
    technologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Chart.js', 'Tailwind CSS'],
    category: 'web',
    estimatedCost: 'PKR 250,000 – 400,000',
    developmentTime: '6–8 Weeks',
    details: {
      overview: 'A custom, premium administration dashboard engineered to monitor warehouse inventory. It features interactive graphs, instant supplier records, and automatic low-stock notifications.',
      problem: 'Manual inventory logs lead to human count errors, stock-outs of high-demand items, and expensive warehouse storage fees for unmoving products.',
      solution: 'Designed an interactive analytics dashboard in React. The backend leverages Supabase for real-time stock counting, automatically updating panels and notifying administrators via webhooks when counts cross thresholds.',
      challenges: 'Aggregating large datasets of transactional stock movements and plotting high-performance charts without slowing down browser responsiveness.',
      results: 'Reduced stock-out incidents by 92% and optimized storage overhead expenses by 22% by leveraging real-time metrics and order reminders.',
      futureImprovements: 'Implementing machine-learning prediction models to forecast product demand based on seasonal sales histories.',
      gallery: [inventoryImg]
    }
  }
];

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Freelance Software Developer',
    company: 'Self-Employed / Remote Clients',
    duration: '2024 - Present',
    description: 'Creating high-fidelity mobile applications, chrome extensions, and custom SaaS web solutions for international clients.',
    responsibilities: [
      'Architected cross-platform mobile apps in Flutter using Clean Architecture principles (BLoC pattern, service locators, repository structures).',
      'Designed and engineered manifest V3 Chrome Extensions, introducing advanced capture utilities, sidebar injectors, and background workers.',
      'Developed custom backend APIs in Laravel and Supabase, optimizing database indexes and implementing robust authentication pipelines.',
      'Integrated AI models (OpenAI, Gemini) into existing platforms for features like transcription processing, text generation, and RAG search.',
      'Constructed modular, responsive frontends in React and Next.js, applying theme controls, animations, and modern typography layouts.'
    ]
  }
];

export const education: Education[] = [
  {
    id: 'edu-1',
    degree: 'Intermediate in Computer Science',
    institution: 'Government College / Board of Intermediate Education',
    location: 'Karachi, Pakistan',
    duration: 'Completed'
  }
];


