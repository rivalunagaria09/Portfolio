export const resumeData = {
  personal: {
    name: "Riva Lunagaria",
    title: "Artificial Intelligence Student & Software Developer",
    subtitle: "B.Tech in Artificial Intelligence | Parul University",
    location: "Surat, Gujarat, India",
    universityLocation: "Vadodara, Gujarat, India",
    phone: "+91 8849360797",
    email: "rivalunagaria@gmail.com",
    linkedin: "https://linkedin.com/in/riva-lunagaria-7317a6267",
    linkedinHandle: "riva-lunagaria-7317a6267",
    github: "https://github.com/rivalunagaria09",
    summary: "Motivated and detail-oriented Artificial Intelligence student pursuing B.Tech at Parul University with a strong interest in software development, cybersecurity, and AI-driven applications. Skilled in Java, Python, and C/C++ with foundational knowledge of object-oriented programming, data structures, and problem-solving. Passionate about building innovative solutions and continuously learning emerging technologies, with demonstrated ability to develop secure systems and real-world academic projects.",
    stats: [
      { label: "Degree", value: "B.Tech AI", subtext: "Parul University" },
      { label: "Core Languages", value: "3+", subtext: "Java, Python, C/C++" },
      { label: "Key Specialization", value: "AI & Cyber", subtext: "Secure Applications" },
      { label: "Project Focus", value: "Steganography", subtext: "Data Privacy & LSB" }
    ]
  },

  skills: {
    languages: [
      { name: "Java", level: "Core", desc: "Object-oriented programming, class design, data structures implementation, and exception handling.", icon: "Coffee" },
      { name: "Python", level: "Core", desc: "Scripting, algorithm development, image manipulation, and steganography tool engineering.", icon: "FileCode" },
      { name: "C / C++", level: "Foundational", desc: "Low-level memory awareness, pointers, procedural logic, and algorithmic problem solving.", icon: "Binary" }
    ],
    coreCS: [
      { name: "Object-Oriented Programming (OOP)", desc: "Encapsulation, inheritance, polymorphism, and modular class architecture.", icon: "Layers" },
      { name: "Data Structures", desc: "Arrays, linked lists, stacks, queues, trees, and hash-based collections.", icon: "Network" },
      { name: "Algorithms", desc: "Searching, sorting, recursion, asymptotic complexity analysis, and optimization.", icon: "Cpu" }
    ],
    technicalAreas: [
      { name: "Artificial Intelligence", desc: "Foundational AI paradigms, intelligent workflows, and modern machine intelligence concepts.", icon: "Bot" },
      { name: "Cybersecurity", desc: "Data protection, cryptographic principles, steganographic concealment, and secure application patterns.", icon: "ShieldCheck" },
      { name: "Software Development", desc: "End-to-end coding lifecycle, modular code design, debugging, and testing.", icon: "Code2" }
    ],
    tools: [
      { name: "GitHub", desc: "Version control workflows, repository management, and code tracking.", icon: "GitBranch" },
      { name: "VS Code", desc: "Primary IDE environment with multi-language extensions, debugging, and terminal integration.", icon: "Terminal" }
    ],
    softSkills: [
      { name: "Problem Solving", desc: "Decomposing complex engineering challenges into structured algorithmic steps." },
      { name: "Team Collaboration", desc: "Working effectively in peer environments, sharing technical insights, and code reviews." },
      { name: "Communication", desc: "Clear articulation of technical concepts, documentation, and academic presentations." },
      { name: "Analytical Thinking", desc: "Evaluating edge cases, optimizing runtime trade-offs, and data-driven reasoning." }
    ]
  },

  education: [
    {
      institution: "Parul University",
      degree: "Bachelor of Technology (B.Tech) in Artificial Intelligence",
      location: "Vadodara, Gujarat",
      status: "In Progress",
      description: "Undergraduate engineering program focusing on modern artificial intelligence, deep computer science fundamentals, data structures, algorithms, and secure software development practices.",
      highlights: [
        "In-depth study of Artificial Intelligence methodologies and mathematical foundations",
        "Rigorous coursework in Data Structures, Algorithms, and Object-Oriented Programming",
        "Cybersecurity and secure software development concepts",
        "Practical laboratory programming in Java, Python, and C/C++"
      ]
    }
  ],

  projects: [
    {
      id: "invisible-ink",
      title: "Invisible Ink Steganography Tool",
      tagline: "Secure digital image steganography application for covert data communication",
      language: "Python",
      category: "Cybersecurity & Image Processing",
      overview: "Developed a secure steganography-based application capable of concealing confidential text messages within digital images without altering their visual appearance. The tool leverages bit-plane manipulation to provide tamper-resistant covert data communication.",
      bullets: [
        "Developed a secure steganography-based application capable of hiding confidential text messages inside digital images.",
        "Implemented image encoding and decoding techniques using Python to ensure secure communication and data privacy.",
        "Applied encryption concepts to improve the security of hidden information and prevent unauthorized access.",
        "Created a user-friendly workflow for embedding and extracting secret messages efficiently.",
        "Enhanced understanding of cybersecurity concepts, image processing, and secure digital communication systems.",
        "Tested the application across multiple image formats (PNG, BMP, etc.) to improve compatibility and reliability."
      ],
      technologies: ["Python", "Image Processing (PIL/Pillow)", "Cryptography Principles", "Steganography Algorithms", "File I/O"],
      keyFeatures: [
        {
          title: "LSB Image Steganography",
          description: "Encodes ASCII secret text into the least significant bits of image pixels, preserving visual fidelity."
        },
        {
          title: "Multi-Format Compatibility",
          description: "Engineered and tested against lossless formats like PNG and BMP to prevent compression artifacts from corrupting secret payload."
        },
        {
          title: "Encrypted Payload Pipeline",
          description: "Integrates encryption layers so that even if the carrier image is inspected, the extracted payload remains unreadable without authorization."
        },
        {
          title: "Intuitive Embed & Extract Workflow",
          description: "Streamlined input-output interface making covert message embedding and retrieval effortless and predictable."
        }
      ]
    }
  ],

  certifications: [
    {
      title: "NPTEL Course: Computer Networks & Internet Protocols",
      issuer: "NPTEL / Swayam",
      type: "Certification",
      description: "Comprehensive coursework covering network architectures, OSI and TCP/IP reference models, routing algorithms, packet forwarding, IP addressing, and foundational network protocols."
    },
    {
      title: "Foundational Learning in Java Programming",
      issuer: "Academic & Self-Paced Training",
      type: "Technical Specialization",
      description: "Thorough mastery of Java syntax, class structures, object-oriented concepts (inheritance, polymorphism, abstraction, encapsulation), and exception handling."
    },
    {
      title: "Python Programming for Application Development & Problem Solving",
      issuer: "Practical Project Development",
      type: "Development Focus",
      description: "Explored Python for building functional software tools, handling file I/O, image processing, and structured algorithmic problem solving."
    },
    {
      title: "Coding Fundamentals & Algorithmic Practice",
      issuer: "Hands-on Practice",
      type: "Core CS",
      description: "Extensive hands-on implementation of loops, functions, array manipulations, and object-oriented architectures."
    },
    {
      title: "Cybersecurity & Artificial Intelligence Studies",
      issuer: "Parul University & Independent Research",
      type: "Academic Domain",
      description: "Continuous self-study and university curriculum exploring the intersection of modern AI paradigms and secure systems."
    }
  ],

  achievements: [
    {
      title: "Active Technical Learning & Coding Practice",
      detail: "Regularly practicing algorithmic problems and exploring computer science concepts to strengthen problem-solving speed and code efficiency."
    },
    {
      title: "AI-Driven Innovations & Secure Software Focus",
      detail: "Dedicated to exploring safe, robust AI applications and practical software security paradigms that protect user privacy."
    },
    {
      title: "Hands-on Project Development",
      detail: "Translating theoretical concepts from classroom coursework into functioning real-world applications, such as cryptographic and steganographic tools."
    }
  ]
};
