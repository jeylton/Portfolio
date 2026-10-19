import { Project, Skill, Experience, Stat } from "./types";

export const PERSONAL_INFO = {
  fullName: "Sempore Jeriel Wendinda",
  shortName: "Jeriel Sempore",
  title: "Software Engineer | Full Stack & Mobile Developer",
  slogan: "Building African Digital Solutions Through Modern Technologies",
  location: "Koudougou, Burkina Faso",
  email: "semporejeriel@gmail.com",
  whatsapp: "+226 70187090",
  github: "https://github.com/jeylton",
  avatar: "/src/assets/images/jeriel_avatar_1779378266452.png",
  bio: "I hold a Bachelor's degree in Computer Science from Burkina Institute of Technology and design complete business applications, from requirements analysis to backend and database. I work with Java, Python (Django), Node.js and PostgreSQL, build mobile apps with Flutter, model solutions in UML and write my technical documentation in LaTeX. I use Git, GitHub and Docker daily and integrate generative AI into applications. My goal is to build reliable platforms that solve real-world problems in transportation, healthcare and education. Available immediately in Ouagadougou.",
  education: {
    degree: "Bachelor's Degree in Computer Science and Entrepreneurship",
    institution: "Burkina Institute of Technology (BIT)",
    period: "Oct 2023 - Aug 2026"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "busgo",
    title: "BusGo — Smart Transportation Platform",
    description: "A modern digital mobility and transport ticket reservation platform designed for Burkina Faso. The platform allows users to search trips, book bus tickets online, manage reservations and interact with transport companies through a modern mobile experience.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL", "REST API"],
    status: "Functional Prototype",
    features: [
      "Real-time Trip Search & Filters",
      "Seamless Ticket Booking with Instant Confirmations",
      "Interactive Digital Ticket (QR Code Generation)",
      "Multi-role Management (User, Operator, Admins)",
      "Transport Company Interactive Sales Dashboard",
      "Historical Reservation Logs & Tracking"
    ],
    githubUrl: "https://github.com/jeylton",
    image: "busgo"
  },
  {
    id: "med-platform",
    title: "Healthcare & Medical Services Platform",
    description: "A comprehensive digital healthcare suite providing virtual consultations, streamlined online doctor appointments, digital pharmacy stock management, and local offline-health support options.",
    tags: ["Flutter", "Firebase", "Node.js", "Express", "Payment APIs"],
    status: "Working Platform",
    features: [
      "In-app Virtual Consultation Chat Rooms",
      "Dynamic Doctor Appointment Schedulers",
      "Automated Pharmacy Inventory Trackers",
      "Integrated SECURE Mobile Payment Gateway Support",
      "Emergency Local Clinic Geo-mapping"
    ],
    githubUrl: "https://github.com/jeylton",
    image: "medical"
  },
  {
    id: "school-system",
    title: "Academic Management System",
    description: "A robust school administration core for grading automation, student performance rankings, real-time exam metrics, automated grade sheets, and parents monitoring controls.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    status: "Prototype in Development",
    features: [
      "Automatic Grade Distribution Calculations",
      "Automated PDF Grade Sheet Generator",
      "Student Placement & Ranking Algorithms",
      "Direct Parent Portal Notification Hooks",
      "Behavioral and Attendance Trackers"
    ],
    githubUrl: "https://github.com/jeylton",
    image: "academic"
  },
  {
    id: "smart-cafeteria",
    title: "Smart School Cafeteria System",
    description: "An operational school cafeteria management platform enabling students to preview menus, pre-order breakfast/lunch, reload food credits, and diminish lunchtime counter lines.",
    tags: ["Flutter", "Supabase", "Dart", "Local Authorization"],
    status: "Prototype in Development",
    features: [
      "Interactive Digital Menu and Dietary Info",
      "Meal Reservation & Quick Pre-ordering",
      "NFC/Barcode Scan-to-pay Cafeteria Simulator",
      "Food Waste Analytics for Kitchen Staff",
      "Credit Wallet & Safe Student Top-ups"
    ],
    githubUrl: "https://github.com/jeylton",
    image: "cafeteria"
  },
  {
    id: "vr-medical",
    title: "Immersive VR Medical Training System",
    description: "A high-fidelity immersive virtual reality environment simulating intricate surgical processes. Aimed at training West African healthcare learners and clinical workers.",
    tags: ["Unity 3D", "C#", "Oculus SDK", "3D Modeling", "VR Interaction"],
    status: "Research & Prototype Phase",
    features: [
      "Physically Accurate Surgical Equipment Interaction",
      "Real-time Anatomy Highlight Overlay",
      "Procedural Step-by-Step Guidance Engine",
      "Error Frequency Logging & Performance Grading",
      "Immersive Sound Cues & Visual Haptic Aids"
    ],
    githubUrl: "https://github.com/jeylton",
    image: "vr_training"
  }
];

export const SKILLS: Skill[] = [
  // Mobile
  { name: "Flutter", level: 95, category: "Mobile" },
  { name: "Dart", level: 90, category: "Mobile" },
  { name: "Android Studio", level: 85, category: "Mobile" },
  
  // Backend
  { name: "JavaScript", level: 90, category: "Backend" },
  { name: "Java", level: 75, category: "Backend" },
  { name: "Python (Django)", level: 80, category: "Backend" },
  { name: "Node.js", level: 85, category: "Backend" },
  
  // Database
  { name: "PostgreSQL", level: 85, category: "Database" },
  { name: "Firebase", level: 90, category: "Database" },
  { name: "Supabase", level: 85, category: "Database" },
  { name: "MongoDB", level: 80, category: "Database" },
  
  // UI/UX & AI Core
  { name: "Figma", level: 85, category: "Design" },
  { name: "UI/UX Prototyping", level: 88, category: "Design" },
  { name: "UML Modeling", level: 80, category: "Design" },
  { name: "GitHub / Git", level: 92, category: "AI & Tools" },
  { name: "VS Code", level: 95, category: "AI & Tools" },
  { name: "Docker", level: 75, category: "AI & Tools" },
  { name: "LaTeX (technical documentation)", level: 80, category: "AI & Tools" },
  { name: "AI Integration (Gemini, LLMs)", level: 85, category: "AI & Tools" }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "uds-research",
    role: "IT Intern",
    organization: "University for Development Studies (UDS)",
    location: "Department of Computer Science, Nyankpala campus, Ghana",
    period: "Aug 2025 - Sept 2025",
    description: "International academic internship within a computer science department, working both independently and as part of a team on practical activities under tight deadlines.",
    keyAchievements: [
      "Immersion in a computer science department in an international academic environment.",
      "Worked independently and in a team, under tight deadlines.",
      "Took part in the department's hands-on practical activities.",
      "Internship certificate issued by the University for Development Studies."
    ]
  }
];

export const STATS: Stat[] = [
  {
    label: "Projects Architected",
    value: "5+",
    description: "Full Stack, Mobile, and VR prototypes targeting impact areas"
  },
  {
    label: "Flutter Mastery",
    value: "3+ Years",
    description: "Focusing on highly responsive cross-platform architectures"
  },
  {
    label: "Degree",
    value: "Bachelor's",
    description: "Computer Science & Entrepreneurship, BIT (Oct 2023 - Aug 2026)"
  },
  {
    label: "Local Solutions",
    value: "Burkina Faso",
    description: "Tailored to solve local problems in transit, medicine, & education"
  }
];
