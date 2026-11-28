export const resumeData = {
  personal: {
    name: "Riva Lunagaria",
    targetRole: "iOS Developer - Intern / Fresher",
    title: "iOS Developer (Intern / Fresher) & AI Student",
    subtitle: "B.Tech in Artificial Intelligence | Parul University",
    location: "Surat, Gujarat, India",
    universityLocation: "Vadodara, Gujarat, India",
    phone: "+91 8849360797",
    email: "rivalunagaria@gmail.com",
    linkedin: "https://linkedin.com/in/riva-lunagaria-7317a6267",
    linkedinHandle: "riva-lunagaria-7317a6267",
    github: "https://github.com/rivalunagaria09",
    summary: "Motivated and detail-oriented B.Tech Artificial Intelligence student at Parul University seeking an iOS Developer Intern / Fresher role. Strong foundations in object-oriented programming (OOP), data structures, and the mobile application development life cycle. Familiar with Swift, Xcode, UIKit/SwiftUI fundamentals, RESTful API integration, Core Data local persistence, Core Animation, and Apple Human Interface Guidelines (HIG). Proven ability to design clean user interfaces, troubleshoot application bottlenecks, and collaborate effectively with cross-functional teams and testers.",
    stats: [
      { label: "Role Target", value: "iOS Developer", subtext: "Intern / Fresher" },
      { label: "Core Foundation", value: "Swift & OOP", subtext: "Data Structures & APIs" },
      { label: "Key Frameworks", value: "Core Data", subtext: "Core Animation & HIG" },
      { label: "Academic Base", value: "B.Tech AI", subtext: "Parul University" }
    ]
  },

  skills: {
    languages: [
      { name: "Swift", level: "Primary Mobile", desc: "Type safety, optionals, closures, protocols, structs vs classes, and modern iOS syntax.", icon: "FileCode" },
      { name: "Java", level: "OOP Core", desc: "Object-oriented design patterns, encapsulation, polymorphism, and class hierarchies.", icon: "Coffee" },
      { name: "Python", level: "Scripting & Algorithms", desc: "Data processing, algorithms, backend API prototyping, and security logic.", icon: "FileCode" },
      { name: "C / C++", level: "Foundations", desc: "Memory management fundamentals, pointers, algorithmic logic, and performance awareness.", icon: "Binary" }
    ],
    iosFrameworks: [
      { name: "Core Data", desc: "Local database persistence, entity relationships, managed object contexts, and offline-first data caching.", icon: "Layers" },
      { name: "Core Animation", desc: "Fluid transitions, layer animations, keyframe transforms, and interactive UI micro-delights.", icon: "Sparkles" },
      { name: "UIKit & SwiftUI", desc: "Interface design with ViewControllers, Auto Layout, NavigationStacks, and declarative views.", icon: "Layout" },
      { name: "RESTful APIs & Networking", desc: "URLSession, JSON parsing with Codable, async/await, and connecting iOS apps to backend services.", icon: "Network" }
    ],
    coreCS: [
      { name: "Apple Human Interface Guidelines (HIG)", desc: "Designing intuitive, accessible, and compliant iOS user interfaces.", icon: "Layers" },
      { name: "Mobile App Lifecycle", desc: "App delegate, scene delegate, state transitions (active, background, suspended), and memory management.", icon: "Cpu" },
      { name: "Data Structures & Algorithms", desc: "Searching, sorting, stacks, queues, hash maps, and asymptotic complexity optimization.", icon: "Cpu" },
      { name: "Object-Oriented Programming (OOP)", desc: "Modular architecture, clean coding standards, protocol-oriented design, and design patterns.", icon: "Layers" }
    ],
    tools: [
      { name: "Xcode", desc: "Apple IDE, Interface Builder, Simulator, debugging breakpoints, and instruments.", icon: "Terminal" },
      { name: "Git & GitHub", desc: "Version control workflows, branching, pull requests, and collaborative code management.", icon: "GitBranch" },
      { name: "Postman & REST Tools", desc: "API endpoint testing, request validation, and payload structure verification.", icon: "Terminal" }
    ],
    softSkills: [
      { name: "Team Collaboration & Testing", desc: "Communicating actively with fellow developers, QA testers, and stakeholders regarding sprint tasks." },
      { name: "Resolving Bottlenecks", desc: "Diagnosing application glitches, laggy animations, and memory bottlenecks systematically." },
      { name: "Standardized Coding Guidelines", desc: "Writing clean, readable, documented, and maintainable code adhering to client requirements." },
      { name: "Continuous Learning", desc: "Quickly learning emerging iOS frameworks, tools, and best engineering practices." }
    ]
  },

  education: [
    {
      institution: "Parul University",
      degree: "Bachelor of Technology (B.Tech) in Artificial Intelligence",
      location: "Vadodara, Gujarat",
      status: "In Progress (Graduate in Relevant Field)",
      description: "Undergraduate engineering degree providing comprehensive training in computer science, software engineering lifecycle, data structures, algorithms, and mobile/AI applications.",
      highlights: [
        "Rigorous coursework in Data Structures, Algorithms, and Object-Oriented System Architecture",
        "Mobile Application Lifecycle, Networking Protocols, and RESTful Client-Server Systems",
        "Practical programming labs in Swift/Java/C++ with focus on standardized coding conventions",
        "Cross-functional team projects, requirements gathering, and technical documentation"
      ]
    }
  ],

  projects: [
    {
      id: "ios-task-manager",
      title: "Smart Task & Workflow Manager (iOS Mobile App Concept)",
      tagline: "iOS task management app with Core Data persistence, Core Animation, and REST API sync",
      language: "Swift / iOS",
      category: "Mobile Application Development",
      overview: "Designed and engineered an iOS-focused task and milestone management application following Apple's Human Interface Guidelines (HIG). Features local data caching using Core Data, dynamic priority scheduling, fluid UI transitions with Core Animation, and RESTful API client integration.",
      bullets: [
        "Architected an intuitive iOS user interface adhering strictly to Apple Human Interface Guidelines (HIG) with Auto Layout.",
        "Implemented local offline-first persistence using Core Data to store, fetch, and update user tasks seamlessly.",
        "Integrated RESTful API communication using URLSession and Codable protocols to synchronize task data with back-end endpoints.",
        "Created fluid micro-interactions and transitions leveraging Core Animation to elevate the user experience.",
        "Collaborated with peer testers to diagnose UI bottlenecks, resolve edge-case glitches, and maintain high code quality.",
        "Applied standardized coding guidelines and modular architecture (MVC/MVVM) for maintainable team development."
      ],
      technologies: ["Swift", "Xcode", "Core Data", "Core Animation", "RESTful APIs", "URLSession", "JSON / Codable", "HIG"],
      keyFeatures: [
        {
          title: "Core Data Local Persistence",
          description: "Managed object models with offline data persistence, persistent store coordinators, and query predicates."
        },
        {
          title: "RESTful API Integration",
          description: "Asynchronous backend network calls using URLSession, JSON decoding with Codable, and error handling."
        },
        {
          title: "Apple HIG & Core Animation",
          description: "Fluid spring animations, custom transitions, and accessible UI controls compliant with iOS interface guidelines."
        },
        {
          title: "Bottleneck Identification & QA",
          description: "Identified rendering bottlenecks, memory retention issues, and validated features against tester bug reports."
        }
      ]
    },
    {
      id: "campus-bot",
      title: "CampusBot AI — Intelligent Assistant & Client API",
      tagline: "AI-powered college information assistant with RESTful endpoint integration",
      language: "Python / REST APIs",
      category: "Full Lifecycle Application",
      overview: "Built an intelligent assistant delivering real-time academic information to client applications. Gathered user requirements, developed modular endpoints, and collaborated closely with team members and testers through the full application lifecycle.",
      bullets: [
        "Gathered end-user requirements and designed modular API endpoints connecting client applications to backend services.",
        "Collaborated proactively with teammates and QA testers to validate edge cases, reduce latency, and document project progress.",
        "Structured clean JSON payload schemas to ensure seamless integration across mobile and web clients.",
        "Followed standardized coding conventions, documentation standards, and version control workflows on GitHub."
      ],
      technologies: ["RESTful APIs", "Python", "JSON", "Git / GitHub", "QA Testing Collaboration"],
      keyFeatures: [
        {
          title: "RESTful Client-Server Flow",
          description: "Designed endpoints returning structured JSON data for consumption by mobile and web frontends."
        },
        {
          title: "Team & Tester Collaboration",
          description: "Maintained active communication with testers to resolve functional issues and maintain code quality."
        }
      ]
    },
    {
      id: "invisible-ink",
      title: "Invisible Ink Steganography Tool",
      tagline: "Data privacy & image bitstream manipulation software",
      language: "Python",
      category: "Software Security & Algorithms",
      overview: "Developed a secure application capable of concealing confidential text messages within digital images using least significant bit (LSB) manipulation.",
      bullets: [
        "Implemented image encoding and decoding algorithms with focus on memory efficiency and data security.",
        "Tested the application across lossless image formats (PNG, BMP) to resolve data corruption bottlenecks.",
        "Presented the technical solution clearly and prepared comprehensive project documentation."
      ],
      technologies: ["Python", "Algorithms", "File I/O", "Data Security", "Technical Documentation"],
      keyFeatures: [
        {
          title: "Algorithm Optimization",
          description: "Optimized pixel byte manipulation loops to ensure fast execution and carrier integrity."
        }
      ]
    }
  ],

  certifications: [
    {
      title: "NPTEL Course: Computer Networks & Internet Protocols",
      issuer: "NPTEL / Swayam",
      type: "Certification",
      description: "In-depth understanding of network protocols, TCP/IP, HTTP/HTTPS client-server communication, sockets, and data routing essential for mobile networking."
    },
    {
      title: "Foundational Learning in Java & Object-Oriented Programming",
      issuer: "Academic & Practical Training",
      type: "OOP Foundations",
      description: "Comprehensive mastery of object-oriented concepts (encapsulation, inheritance, polymorphism, design patterns) directly transferable to Swift and iOS architecture."
    },
    {
      title: "iOS Development & Swift Self-Study Roadmap",
      issuer: "Independent Engineering & Practical Projects",
      type: "Specialization",
      description: "Intensive focus on Swift, Xcode, Core Data, Core Animation, UIKit, Auto Layout, and Apple Human Interface Guidelines."
    },
    {
      title: "Full Mobile Application Development Lifecycle & QA",
      issuer: "Academic Project Work",
      type: "Methodology",
      description: "Practiced requirements gathering, modular coding, bottleneck identification, bug resolution with testers, and code quality maintenance."
    }
  ],

  achievements: [
    {
      title: "Strong Verbal & Written Communication",
      detail: "Experienced in presenting technical project architectures, drafting clean documentation, and collaborating with cross-functional team members and testers."
    },
    {
      title: "Standardized Coding & Quality Advocate",
      detail: "Dedicated to writing clean, maintainable, well-commented code following team guidelines and Apple's official engineering conventions."
    },
    {
      title: "Continuous Learner & Fast Adapter",
      detail: "Actively researching emerging iOS frameworks, tools, and developer utilities to maximize mobile development efficiency."
    }
  ]
};
