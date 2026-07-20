import { Project, Experience, Certification, BlogPost, TechSkill } from "./types";

export const SHAMANTH_PROFILE = {
  name: "Shamanth Shetty",
  title: "Full Stack Java Developer | AI Software Engineer | Spring Boot | React | Cloud Developer",
  bio: "Hello! I'm Shamanth Shetty, a Computer Science and Design student at Canara Engineering College with a unique passion for creating innovative software solutions that blend modern technology with meaningful impact. I specialize in building scalable, user-centric applications using modern tech stacks. From AI-powered mobile apps to enterprise-grade employee management systems, my focus is on solving real-world problems with clean, elegant design and robust backend architecture. Beyond coding, I'm passionate about sketch art, UI/UX design, and exploring how technology can make traditional practices more accessible to modern generations.",
  email: "shettyshamanthshetty@gmail.com",
  location: "Mangaluru, Karnataka, India",
  availability: "Open for Opportunities",
  resumeUrl: "/Shamanth_Shetty_Resume.pdf", // Real downloadable compiled PDF path
  socials: {
    github: "https://github.com/shamanthshetty99",
    linkedin: "https://linkedin.com/in/shamanthshetty99",
    twitter: "https://twitter.com",
  },
  stats: {
    projectsCompleted: 7,
    certificationsCount: 6,
    internshipExperience: "4 Months",
    cgpa: "8.46/10 CGPA",
    projectRank: "Top 5 Projects",
    githubContributions: 140,
  },
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "workhub",
    title: "WorkHub - Employee Self-Service Portal",
    category: "Enterprise Productivity",
    description: "Built a comprehensive employee management platform with vacation request workflows, manager approvals, and dynamic report generation. Implemented secure authentication and created an intuitive, colorful UI that enhances user experience.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEQnp5IiVoG82g1hHWf1BeDrrfKMegfzPOo8jhUKtc0C2QlnSRwtKwGHk08FwKupZUrlWqR1SUi6zXyz8E5JPimFSreDfuywHfLvNrNiAlH-73YVbWhxwlz6NDhz5IGmCLoNTxrEDPgCoueXgJFhaDzCc-uBu0SBRgMweZ45scxBCZkpHnGWd8oSzjsFLY6d61ewF52Z6nlDRz160xA8mnsoQ1HtFTR-xYnBRvNIIhIekAjO0gT43N3Q",
    problemStatement: "Traditional enterprise self-service HR tools suffer from complex, non-responsive layouts, leading to high friction for employees submitting vacation requests and managers reviewing reports.",
    solution: "Built a modern, responsive web application combining an Express/React frontend with a robust Spring Boot microservice and PostgreSQL database, streamlining approval flows and report compilation.",
    features: [
      "Dynamic vacation request creation and automated status tracking",
      "Interactive manager dashboard for multi-level approval workflows",
      "Dynamic report generation for HR analytics and team attendance",
      "Secure JWT-based user authentication and role-based access control (RBAC)"
    ],
    architectureOverview: "Utilizes React on the client with Tailwind CSS. The backend uses Java Spring Boot microservices to handle vacation business logic, coupled with a PostgreSQL database and secure token verification.",
    githubUrl: "https://github.com/shamanthshetty99/workhub-portal",
    liveDemoUrl: "#demo"
  },
  {
    id: "ragaamitra",
    title: "Ragaamitra - AI Tabla Learning App",
    category: "Music Tech & AI",
    description: "Developed an innovative mobile application that makes Indian classical music education accessible through AI-powered real-time sound recognition and visual finger placement guidance.",
    tags: ["Android Studio", "Kotlin", "Python", "TensorFlow Lite"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXcFDqm2jzixzScrhGxuGiprzTvtHm83nA3koy0e7C2frgCKGPu3Szs-WOtWgyGp4z28NIZRRtVIz2M9Y2RZjYuPWthwu-HIwnaC1QbEg0-OHp7WR7D7Z9UCyV91CAcykmJx5OL2Bwt8yOYxqDuu9jOcxBh5gCwena6vVMpkhDFrFHtGnbY7AwgNQPNVkjc6KCmyYLbm9Hldkb2DeNYzwc-TQfBcqRnX9AVQIC6QXT59oVxzmWbR-Ouw",
    problemStatement: "Learning traditional instruments like the Tabla typically requires constant physical supervision to correct finger postures and strokes, which is inaccessible or unaffordable for many enthusiasts.",
    solution: "Engineered a Kotlin Android application that processes microphone input in real-time, matching notes and strokes against a Python-trained TensorFlow Lite audio classification model to offer visual feedback.",
    features: [
      "Real-time pitch and stroke recognition using digital signal processing",
      "Visual finger placement guides overlaid on step-by-step instructional screens",
      "Offline-capable TensorFlow Lite neural model integration inside Android",
      "Practice sessions tracking and speed adjustments for beginners"
    ],
    architectureOverview: "Kotlin-based native Android interface built using Android Studio. Raw mic streams are captured, analyzed via Fast Fourier Transform, and processed locally by an optimized TensorFlow Lite neural classifier.",
    githubUrl: "https://github.com/shamanthshetty99/ragaamitra-app",
    liveDemoUrl: "#demo"
  },
  {
    id: "donor-locator",
    title: "Precision-Based Donor Locator Platform",
    category: "Healthcare Tech",
    description: "Engineered an emergency blood donor matching system with intelligent geolocation and blood type compatibility algorithms, optimizing emergency response workflows.",
    tags: ["React", "Next.js", "Express.js", "MongoDB", "Geolocation"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv1-6iJWkY-H8DOFhcDuLo6rS3fMtV8IZ3Lk5RQJPL9Kgsu5KLSJTAycRLTJIeI9AR-Hau_JnLKttj2tWYzSTWlP2yhL7FU1wSzKUin_ViN5lBPBcZsCXB_0scVgH2OtiC9uXire_Khh8gDC2pvvInef_-Ju6R6oCAbNpNXG7l3elj5SFpN8nsNR6cuBXLPSSUJTOQr1zHVMZyhBjXq3wVM6qe5T1GNoLE0wpdSYARtPqnT0JY5D8Q7g",
    problemStatement: "Locating matching blood donors during critical medical emergencies is delayed by inefficient lookup tables that ignore donor compatibility and travel distance.",
    solution: "Built a precision-based matching application using intelligent geolocation APIs and blood compatibility trees to instantly identify and alert nearby eligible donors.",
    features: [
      "Intelligent matching utilizing blood type compatibility matrices",
      "Real-time donor location plotting on responsive map interfaces",
      "Immediate alert notifications triggered for high-priority matching donors",
      "Secure and anonymous user contact flows to maintain donor privacy"
    ],
    architectureOverview: "Next.js web dashboard styled with high-contrast UI classes, connected to an Express.js backend that processes geospatial matching queries against a MongoDB database indexed with geo-coordinates.",
    githubUrl: "https://github.com/shamanthshetty99/donor-locator",
    liveDemoUrl: "#demo"
  },
  {
    id: "ai-assistant",
    title: "AI Software Engineering Assistant",
    category: "AI & Developer Tools",
    description: "Software engineering workspace assistant capable of analyzing codebase files, compiling targeted technical debt assessments, and suggesting Java / Spring Boot refactoring suggestions.",
    tags: ["React", "Node.js", "Spring Boot", "Gemini API"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv1-6iJWkY-H8DOFhcDuLo6rS3fMtV8IZ3Lk5RQJPL9Kgsu5KLSJTAycRLTJIeI9AR-Hau_JnLKttj2tWYzSTWlP2yhL7FU1wSzKUin_ViN5lBPBcZsCXB_0scVgH2OtiC9uXire_Khh8gDC2pvvInef_-Ju6R6oCAbNpNXG7l3elj5SFpN8nsNR6cuBXLPSSUJTOQr1zHVMZyhBjXq3wVM6qe5T1GNoLE0wpdSYARtPqnT0JY5D8Q7g",
    problemStatement: "Refactoring legacy Java codebases is slow and error-prone, requiring deep manual reviews to align with modern architectural patterns.",
    solution: "A local static analyzer that maps codebase dependencies and coordinates with Gemini API to offer clean, standardized, and compile-safe Java refactoring blocks.",
    features: [
      "Visual static analysis mapping for Java / Spring Boot files",
      "Automated code review metrics highlighting potential circular imports",
      "Type-safe refactoring recommendations powered by structured Gemini instructions"
    ],
    architectureOverview: "The UI is built with React and styled using dark high-contrast themes. A Node.js backend handles AST file parsing, forwarding clean modules to Gemini API for secure generation of refactored Java suggestions.",
    githubUrl: "https://github.com/shamanthshetty99/ai-engineering-assistant",
    liveDemoUrl: "#demo"
  },
  {
    id: "ai-interview",
    title: "AI Interview Platform",
    category: "AI & Education",
    description: "Multimodal developer evaluation system scoring technical proficiency, communication clarity, and problem-solving structures.",
    tags: ["Next.js", "Python", "FastAPI", "WebRTC"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGKg5PCuZmYCu2IZL_gfjajJUg_qYBvMTXYOA42Y_a3kBm_22UgicR_Uz9ldqawBdw8Sdj34PvIH6xsPwsyiD-wVXc7jvaPRZljKmg1MRsO_xchhFQwpr4NbAFZ2k2DdrJIhymty6qc3aHTyJDyR6ilTChmhz0lPgdpgo3pWZlaxqUH_9iWWXFNf55pbNVT0T1lRZShXqFyyq0X69w2WdXgtzQe7klUmvRruHEGygCOW1HZT10DjOucg",
    problemStatement: "Initial technical screening is highly resource-intensive for engineering leads and often results in subjective candidate scoring.",
    solution: "An interactive coding workspace supporting real-time speech and logic analysis to provide structured performance metrics across core technical competencies.",
    features: [
      "Interactive code playground supporting code execution inside sandbox environments",
      "Structured speech-to-text transcription and communication clarity analysis",
      "Comprehensive scoring criteria covering algorithm design, execution speed, and edge cases"
    ],
    architectureOverview: "The web client leverages Next.js and Tailwind CSS. Audio streams are coordinated via WebRTC. Real-time evaluation engines run in a Python FastAPI backend, compiling objective feedback reports.",
    githubUrl: "https://github.com/shamanthshetty99/ai-interview-platform",
    liveDemoUrl: "#demo"
  },
  {
    id: "learnhub",
    title: "LearnHub",
    category: "EdTech & Learning",
    description: "Adaptive, offline-first learning study guide featuring customizable media players, interactive markdown study guides, and progress logging.",
    tags: ["React", "FastAPI", "MongoDB", "HLS Streaming"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_TfRQ_nLRBWqPEjyUsjcxJkCNtM_C1m10o5Sw-36RjFYpeWJaGslxeT124F58W7NoHtxmUQtT0C-dyDZnCDKHghpAv0NiSvK1mDXYxtcZGZtSf32atcYGBT9JgRVmV2o-hLCq4zNfVxwCHvince6fYFGWxM4B10KTg2uTiia2EGvBx1_fvv4Mh4YS5xWkiw5p6osQar9rlWCGJZ3ZDWHJCS4jVXg6YBQ6LGyE6n_a8OnL15cwH3vYXQ",
    problemStatement: "Online courses have high drop-out rates due to uniform learning speeds and video buffering on unstable networks.",
    solution: "A sleek LMS with an offline-first video player, automatic network-aware resolution scaling, and interactive smart course tracking.",
    features: [
      "Interactive course tracking mapped to individual student schedules",
      "Network-aware resolution scaling preventing sudden buffering delays",
      "Clean visual study boards and automated PDF completion logs"
    ],
    architectureOverview: "Built with React and Tailwind CSS. Video assets are served using HLS streams. A FastAPI backend processes progress updates and persists user progress metrics securely in MongoDB.",
    githubUrl: "https://github.com/shamanthshetty99/learnhub",
    liveDemoUrl: "#demo"
  },
  {
    id: "maison",
    title: "Maison",
    category: "Real Estate & Architecture",
    description: "Property explorer featuring high-fidelity panoramic virtual tours, interactive localized map profiling, and real-time messaging.",
    tags: ["React", "Firebase", "Node.js", "Google Maps"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGeohyEDbCyeniboLM3uxrCs8zylJIyPpNKgdsi77htHw-ueD24T6Wz62OI1H0c1uB5V0OIz4Kttn3YrDPX0yCMExx9Qt5fuUWzknfVk3uAvCTZVZ2LP5LzAOHvmrbHVx_EeVoMRO3L6eq2JUSoQZ5v4BRWA28fA9jXUlJ4XoWCnjDc1rYIAiIEoaC70I0VgQCUX30kcV-HYoTWjt72dwjkj_W_BWFTd-mjKxCPADrCxzsy878fsP6Hg",
    problemStatement: "Premium property buyers struggle to evaluate layouts accurately through static images, and agent communications often get disjointed across multiple channels.",
    solution: "A minimalist mobile-first application combining immersive 360 virtual tours, predictive price modeling, and secure, context-aware direct messaging.",
    features: [
      "Panoramic 360-degree interactive virtual tour players",
      "Google Maps integration showing local walkability and school ratings",
      "Direct secure messaging between buyers and verified representatives"
    ],
    architectureOverview: "A mobile-responsive web app built with React. Backend messaging is handled via Node.js with Firestore integration, enabling real-time chat updates and profile persistence.",
    githubUrl: "https://github.com/shamanthshetty99/maison",
    liveDemoUrl: "#demo"
  }
];

export const TECH_SKILLS: TechSkill[] = [
  // Frontend
  { name: "React.js", proficiency: 92, category: "Frontend", badge: "CORE" },
  { name: "TypeScript", proficiency: 88, category: "Frontend" },
  { name: "Next.js", proficiency: 85, category: "Frontend" },
  { name: "Tailwind CSS", proficiency: 95, category: "Frontend" },
  { name: "HTML5 & CSS3", proficiency: 95, category: "Frontend" },
  { name: "JavaScript", proficiency: 90, category: "Frontend" },
  { name: "Responsive UI/UX Design", proficiency: 88, category: "Frontend", badge: "ACCESSIBLE" },

  // Backend
  { name: "Java", proficiency: 90, category: "Backend", badge: "CORE" },
  { name: "Spring Boot", proficiency: 88, category: "Backend" },
  { name: "RESTful APIs", proficiency: 92, category: "Backend" },
  { name: "Node.js", proficiency: 82, category: "Backend" },
  { name: "Express.js", proficiency: 82, category: "Backend" },
  { name: "Microservices Architecture", proficiency: 75, category: "Backend" },

  // Programming Languages
  { name: "Java", proficiency: 90, category: "Programming Languages", badge: "PROFICIENT" },
  { name: "JavaScript", proficiency: 90, category: "Programming Languages" },
  { name: "TypeScript", proficiency: 88, category: "Programming Languages", badge: "ADVANCED" },
  { name: "Python", proficiency: 78, category: "Programming Languages" },
  { name: "Kotlin", proficiency: 75, category: "Programming Languages" },

  // AI
  { name: "TensorFlow", proficiency: 78, category: "AI" },
  { name: "TensorFlow Lite", proficiency: 75, category: "AI", badge: "ON-DEVICE" },
  { name: "Real-time Sound Recognition", proficiency: 80, category: "AI" },
  { name: "Google AI Essentials", proficiency: 95, category: "AI" },

  // Databases
  { name: "PostgreSQL", proficiency: 88, category: "Databases" },
  { name: "MongoDB", proficiency: 82, category: "Databases" },
  { name: "MySQL", proficiency: 85, category: "Databases", badge: "INTERNSHIP" },
  { name: "Database Design & Optimization", proficiency: 82, category: "Databases" },

  // Cloud
  { name: "AWS", proficiency: 75, category: "Cloud" },

  // DevOps
  { name: "Docker", proficiency: 78, category: "DevOps" },
  { name: "Git", proficiency: 90, category: "DevOps", badge: "VERSION CONTROL" },
  { name: "Agile", proficiency: 85, category: "DevOps" },
  { name: "Version Control", proficiency: 90, category: "DevOps" },

  // Tools
  { name: "Android Studio", proficiency: 80, category: "Tools" },
  { name: "IntelliJ IDEA", proficiency: 88, category: "Tools" },
  { name: "Eclipse", proficiency: 80, category: "Tools" }
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: "glowlogics-intern",
    role: "Full Stack Java Developer Intern",
    company: "Glowlogics Solutions",
    duration: "February 2026 - May 2026 (4 months)",
    achievements: [
      "Completed a VTU-aligned Full Stack Java internship focused on enterprise web application development and software engineering practices.",
      "Developed backend REST APIs using Spring Boot and MySQL while contributing to frontend modules using React.js.",
      "Gained hands-on exposure to debugging, version control, agile workflows, and real-world project development."
    ],
    tags: ["Spring Boot", "React.js", "REST APIs", "MySQL", "Debugging", "Agile", "Git"]
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "oracle-java-foundations",
    title: "Oracle Java Foundations",
    issuer: "Oracle University",
    date: "2024",
    url: "https://education.oracle.com/",
    tags: ["Java", "OOP", "Foundations"]
  },
  {
    id: "java-for-beginners",
    title: "Java For Beginners",
    issuer: "Infosys Springboard",
    date: "2024",
    url: "https://springboard.infosys.com/",
    tags: ["Java", "Programming", "Basics"]
  },
  {
    id: "jpmorgan-swe-simulation",
    title: "Software Engineering Job Simulation",
    issuer: "Forage - JPMorgan Chase & Co.",
    date: "2024",
    url: "https://www.theforage.com/",
    tags: ["Java", "React", "Systems Design"]
  },
  {
    id: "react-js-foundation",
    title: "React JS Foundation",
    issuer: "Scaler",
    date: "2024",
    url: "https://www.scaler.com/",
    tags: ["React.js", "Frontend", "JavaScript"]
  },
  {
    id: "intro-to-mongodb",
    title: "Introduction to MongoDB",
    issuer: "MongoDB, Inc",
    date: "2024",
    url: "https://university.mongodb.com/",
    tags: ["MongoDB", "NoSQL", "Databases"]
  },
  {
    id: "ibm-ai-fundamentals",
    title: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "IBM SkillsBuild",
    date: "2025",
    url: "https://skillsbuild.org/",
    tags: ["AI", "Machine Learning", "Foundations"]
  }
];

export const BLOGS_DATA: BlogPost[] = [];
