/* =====================================================================
   portfolio.config.ts  —  SINGLE SOURCE OF TRUTH
   Edit everything here. No design code needs to change.
   ===================================================================== */

export type Social = { label: string; href: string; handle?: string };

export interface Service {
  no: string;
  name: string;
  description: string;
  cta?: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  tech: string[];
  results?: string[];          // only real, measurable results
  thumbnail?: string;          // /images/projects/...
  liveUrl?: string;
  caseStudy?: boolean;
  // Optional case-study detail (labelled placeholders until supplied)
  overview?: string;
  challenge?: string;
  strategy?: string;
  process?: string;
  deliverables?: string[];
  gallery?: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  project?: string;
  description?: string;
  period?: string;      // shown when confirmed; omit for current roles
  current?: boolean;    // shows a subtle "Current" label instead of dates
  tech?: string[];
  compact?: boolean;    // historical roles render more compactly
  // legacy fields (optional, no longer required)
  start?: string;
  end?: string;
  location?: string;
  summary?: string;
  points?: string[];
  skills?: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Testimonial {
  name: string;
  title: string;
  company: string;
  quote: string;
  photo?: string;
}

export const portfolio = {
  /* ---- Identity ---- */
  name: "Hamza Shoukat",
  monogram: "HS",
  designation: "Software Engineer",
  available: true,
  availabilityText: "Available for New Projects",
  location: "Lahore, Pakistan",

  // Terracotta hero (reel-matching). Scoped to the Hero component.
  hero: {
    label: "Software Engineer / Backend Developer",
    heading: "Hi, I'm Hamza Shoukat.",
    tagline: "Building scalable backends and the systems that power them.",
    description:
      "I'm a Software Engineer specializing in C#, .NET, and backend development, with 4+ years of experience building scalable applications, enterprise solutions, and RESTful APIs.",
    // Google Flow animated scene (terracotta room, desk, monitors, character).
    video: "/videos/hero.mp4",
    poster: "/images/hero-poster.jpg",
  },

  /* ---- Assets ---- */
  assets: {
    cv: "/documents/resume.pdf", // not currently linked in the UI; kept for a future download button
    ogImage: "/images/og.png",
  },

  /* ---- Contact & socials ---- */
  email: "hamzashoukat32@gmail.com",
  phone: "+92 332 7343309",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/hamza-shoukat", handle: "hamza-shoukat" },
    // GitHub hidden until a genuine profile URL is provided.
    { label: "Email", href: "mailto:hamzashoukat32@gmail.com", handle: "hamzashoukat32@gmail.com" },
  ] as Social[],

  /* ---- About ---- */
  about: {
    headline: "More Than Just a Professional.",
    portrait: "/images/portrait.jpg",
    bio: [
      "I'm Hamza Shoukat, a Software Engineer with over 4 years of experience building scalable applications, enterprise solutions, and RESTful APIs.",
      "I specialize in C#, .NET, ASP.NET Core, backend development, SQL, AWS, and system integration.",
      "Currently, I work as a Software Engineer (L3) at Haemimont AD on Generali Group's modernization project and as a Developer at Suthra Punjab.",
      "I enjoy solving complex technical challenges and turning ideas into powerful software solutions.",
    ],
  },

  /* ---- Expertise / Services (tailored to real domains) ---- */
  services: [
    { no: "01", name: "Backend Development", description: "Scalable, secure services in C# & .NET — clean architecture, maintainable and built to last.", cta: "Build with me" },
    { no: "02", name: "API Design & Integration", description: "RESTful APIs and third-party integrations that stay fast and predictable at scale.", cta: "Discuss an API" },
    { no: "03", name: "Database Architecture", description: "Normalized SQL Server design and query optimization for high-volume datasets.", cta: "Model your data" },
    { no: "04", name: "Cloud Integration", description: "AWS integrations, CI/CD and L3 production support for mission-critical workloads.", cta: "Move to cloud" },
    { no: "05", name: "System Integration", description: "Connecting services and platforms into reliable, well-structured systems.", cta: "Integrate it" },
    { no: "06", name: "Systems Modernization", description: "Refactoring and integrating legacy platforms into modern, reliable architectures.", cta: "Modernize it" },
  ] as Service[],

  /* ---- Projects (from CV; public-safe only, nothing invented) ---- */
  projects: [
    {
      slug: "generali-catmap",
      name: "Generali CatMap Modernization",
      category: "Enterprise Backend Engineering",
      description:
        "Contributed to Generali Group's CatMap modernization, developing backend integrations, RESTful APIs and SQL solutions for enterprise catastrophe-risk workflows.",
      tech: ["C#", ".NET", "SQL Server", "Angular", "AWS", "Moody's IRP"],
      caseStudy: true,
      featured: true,
    },
    {
      slug: "bill-recovery-system",
      name: "Bill Recovery System",
      category: "Mobile & Backend Development",
      description:
        "Developed a mobile-based bill recovery and field operations system with GPS-verified visits, QR scanning, offline synchronization, geotagged images and an administrative portal.",
      tech: ["React Native", ".NET", "SQL Server", "GPS", "Google Maps API", "QR Code"],
      caseStudy: true,
      featured: true,
    },
    {
      slug: "byb-erp",
      name: "BYB Business Management Platform",
      category: "ERP / Enterprise Software",
      description:
        "Contributed to a business management ERP platform covering inventory, sales, purchases and financial management, including database architecture and role-based access control.",
      tech: ["C#", "WinForms", "DevExpress", "SQL Server"],
      caseStudy: true,
    },
    {
      slug: "vooconnect",
      name: "VooConnect App",
      category: "iOS / Social Media",
      description:
        "Developed social platform features including user profiles, subscription plans, content sharing and privacy settings, with REST API integrations.",
      tech: ["iOS", "Swift", "SwiftUI", "REST API", "CoreData"],
      caseStudy: true,
    },
    {
      slug: "ans-network-services",
      name: "ANS Network Services App",
      category: "iOS / Network Services",
      description:
        "Developed an application for browsing network packages, tracking usage and balance, managing package activation and receiving expiry notifications.",
      tech: ["iOS", "Swift", "SwiftUI", "REST API"],
      caseStudy: true,
    },
    {
      slug: "ride-safr",
      name: "Rider App (Ride Safr)",
      category: "iOS / Ride Booking",
      description:
        "Maintained and enhanced a ride-booking application with ride scheduling, route tracking and distance and time estimation.",
      tech: ["iOS", "Swift", "MapKit", "CoreLocation"],
      caseStudy: true,
    },
    {
      slug: "student-behavior-detection",
      name: "Student Behavior Detection System",
      category: "Final Year Project / Machine Learning",
      description:
        "Developed a machine learning prototype for recognizing safe and suspicious student activities through image processing and neural network techniques.",
      tech: ["Python", "Machine Learning", "Neural Networks", "Image Processing"],
      caseStudy: true,
    },
  ] as Project[],

  /* ---- Experience ---- */
  experience: [
    {
      company: "Haemimont AD",
      role: "Software Engineer (L3)",
      project: "Generali Group modernization project",
      description: "Contributing to backend engineering and enterprise software modernization.",
      current: true,
      tech: ["C#", ".NET", "ASP.NET Core", "SQL Server", "AWS"],
    },
    {
      company: "Suthra Punjab",
      role: "Developer",
      description:
        "Contributing to software development and system integration, including field-operation and bill-recovery solutions.",
      current: true,
      tech: ["C#", ".NET", "SQL"],
    },
    {
      company: "Deminum",
      role: "Software Engineer – iOS (SwiftUI)",
      period: "Aug 2022 – Jan 2023",
      description: "Developed and maintained iOS applications using Swift, SwiftUI and UIKit.",
      tech: ["Swift", "SwiftUI", "UIKit"],
      compact: true,
    },
    {
      company: "Builtinsoft",
      role: "Junior iOS Developer",
      period: "Nov 2021 – Aug 2022",
      description: "Contributed to iOS application maintenance, bug fixing and feature enhancements.",
      tech: ["Swift", "iOS"],
      compact: true,
    },
  ] as ExperienceItem[],

  /* ---- Skills (from CV; backend is the primary specialization, iOS is secondary) ---- */
  skills: [
    { group: "Backend", items: ["C#", ".NET / .NET Core", "ASP.NET Web API", "Entity Framework", "LINQ"] },
    { group: "Databases", items: ["SQL Server", "PostgreSQL", "MySQL"] },
    { group: "Architecture & APIs", items: ["RESTful APIs", "SOLID", "DRY", "Clean Architecture"] },
    { group: "Cloud & DevOps", items: ["AWS", "CI/CD", "Production Support"] },
    { group: "Tools", items: ["Visual Studio", "VS Code", "Git", "GitHub", "Bitbucket", "SSMS"] },
    { group: "Mobile (secondary)", items: ["iOS", "Swift", "SwiftUI"] },
  ] as SkillGroup[],

  certifications: [
    {
      name: "Moody's RMS Certification",
      issuer: "Haemimont AD",
      period: "2024 – 2025",
      detail:
        "Completed professional training covering Insurance 101, Reinsurance 101, Business Processes & RMS Products, Fundamentals of Catastrophe Modeling, Risk Modeler, Exposure IQ, and RMS Essentials Models, including Cyber Model.",
    },
  ] as { name: string; issuer: string; period: string; detail: string }[],

  education: [
    {
      school: "Khwaja Fareed University of Engineering and Information Technology (KFUEIT)",
      degree: "Bachelor of Science, Information Technology",
      period: "2017 – 2021",
      location: "Rahim Yar Khan, Pakistan",
    },
  ],

  /* ---- Testimonials (hidden until real ones are added) ---- */
  testimonials: [] as Testimonial[],

  /* ---- Contact form ---- */
  contact: {
    headline: "Have an Idea? Let's Make It Happen.",
    projectTypes: ["Backend / API", "Full-stack web", "Cloud integration", "iOS app", "Other"],
    budgets: ["< $1k", "$1k – $5k", "$5k – $15k", "$15k+", "Let's discuss"],
    // Set to a real endpoint (e.g. Formspree, your API) to enable sending.
    // Until then the form validates but tells the user to email directly.
    endpoint: "",
  },

  /* ---- SEO ---- */
  seo: {
    title: "Hamza Shoukat — Software Engineer",
    description:
      "Software Engineer (C# / .NET, ASP.NET Core, SQL, AWS) based in Lahore, Pakistan. 4+ years building scalable applications, enterprise solutions and RESTful APIs. Available for new projects.",
    // CONFIRM BEFORE DEPLOY: set this to your real domain (used for canonical, OG, sitemap, robots).
    url: "https://hamzashoukat.dev",
    siteName: "Hamza Shoukat",
    keywords: ["Hamza Shoukat", "Software Engineer", "Backend", "C#", ".NET", "ASP.NET Core", "SQL Server", "AWS", "Lahore"],
  },
} as const;

export type Portfolio = typeof portfolio;
export default portfolio;
