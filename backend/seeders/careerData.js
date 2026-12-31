const careers = [
  {
    title: "Frontend Developer",
    description: "Build accessible, responsive web interfaces and rich client-side experiences.",
    category: "Software Development",
    requiredSkills: [
      { name: "HTML", proficiency: "Intermediate" }, { name: "CSS", proficiency: "Intermediate" },
      { name: "JavaScript", proficiency: "Advanced" }, { name: "React", proficiency: "Intermediate" },
      { name: "Git", proficiency: "Beginner" }
    ],
    learningTopics: ["Semantic HTML and accessibility", "Responsive CSS", "JavaScript and browser APIs", "React patterns", "Testing and performance"]
  },
  {
    title: "Backend Developer",
    description: "Design APIs, data models and reliable server-side application services.",
    category: "Software Development",
    requiredSkills: [
      { name: "JavaScript", proficiency: "Intermediate" }, { name: "Node.js", proficiency: "Advanced" },
      { name: "Express", proficiency: "Intermediate" }, { name: "Databases", proficiency: "Intermediate" },
      { name: "Git", proficiency: "Beginner" }
    ],
    learningTopics: ["HTTP and REST APIs", "Node.js", "Express middleware", "Data modeling", "Authentication and testing"]
  },
  {
    title: "Full Stack Developer",
    description: "Deliver end-to-end web features across user interfaces, APIs and databases.",
    category: "Software Development",
    requiredSkills: [
      { name: "HTML", proficiency: "Intermediate" }, { name: "CSS", proficiency: "Intermediate" },
      { name: "JavaScript", proficiency: "Advanced" }, { name: "React", proficiency: "Intermediate" },
      { name: "Node.js", proficiency: "Intermediate" }, { name: "MongoDB", proficiency: "Beginner" }
    ],
    learningTopics: ["HTML and CSS", "JavaScript", "React.js", "Node.js and Express.js", "MongoDB", "Full Stack Integration", "Final Project"]
  },
  {
    title: "Java Developer",
    description: "Develop maintainable applications and services with Java and its ecosystem.",
    category: "Software Development",
    requiredSkills: [
      { name: "Java", proficiency: "Advanced" }, { name: "SQL", proficiency: "Intermediate" },
      { name: "Git", proficiency: "Beginner" }, { name: "Data Structures", proficiency: "Intermediate" }
    ],
    learningTopics: ["Core Java", "Object-oriented design", "Collections and streams", "SQL and persistence", "Testing"]
  },
  {
    title: "Java Full Stack Developer",
    description: "Build complete web applications with Java, Spring, relational databases and modern frontend fundamentals.",
    category: "Software Development",
    requiredSkills: [
      { name: "Java", proficiency: "Advanced" }, { name: "Spring Boot", proficiency: "Intermediate" },
      { name: "SQL", proficiency: "Intermediate" }, { name: "REST APIs", proficiency: "Intermediate" },
      { name: "HTML", proficiency: "Beginner" }, { name: "JavaScript", proficiency: "Beginner" }
    ],
    learningTopics: ["Core Java", "OOP", "SQL", "JDBC", "Hibernate", "Spring Core", "Spring MVC", "Spring Boot", "REST APIs", "Final Project"]
  },
  {
    title: "MERN Stack Developer",
    description: "Create full-stack JavaScript applications with MongoDB, Express, React and Node.js.",
    category: "Software Development",
    requiredSkills: [
      { name: "JavaScript", proficiency: "Advanced" }, { name: "React", proficiency: "Intermediate" },
      { name: "Node.js", proficiency: "Intermediate" }, { name: "Express", proficiency: "Intermediate" },
      { name: "MongoDB", proficiency: "Intermediate" }
    ],
    learningTopics: ["Modern JavaScript", "React", "REST APIs with Express", "MongoDB and Mongoose", "Deployment and security"]
  },
  {
    title: "Python Developer",
    description: "Build automation, web services and data-focused applications with Python.",
    category: "Software Development",
    requiredSkills: [
      { name: "Python", proficiency: "Advanced" }, { name: "SQL", proficiency: "Intermediate" },
      { name: "Git", proficiency: "Beginner" }, { name: "Data Structures", proficiency: "Intermediate" }
    ],
    learningTopics: ["Python fundamentals", "Packages and environments", "APIs and web frameworks", "Data access", "Testing"]
  },
  {
    title: "Data Analyst",
    description: "Turn structured data into clear insights that support product and business decisions.",
    category: "Data and Analytics",
    requiredSkills: [
      { name: "SQL", proficiency: "Advanced" }, { name: "Python", proficiency: "Intermediate" },
      { name: "Statistics", proficiency: "Intermediate" }, { name: "Data Visualization", proficiency: "Intermediate" }
    ],
    learningTopics: ["SQL queries", "Statistics", "Data cleaning with Python", "Data visualization", "Communicating findings"]
  },
  {
    title: "UI/UX Designer",
    description: "Research user needs and design usable, accessible digital product experiences.",
    category: "Design",
    requiredSkills: [
      { name: "UI Design", proficiency: "Advanced" }, { name: "UX Research", proficiency: "Intermediate" },
      { name: "Prototyping", proficiency: "Intermediate" }, { name: "Accessibility", proficiency: "Beginner" }
    ],
    learningTopics: ["User research", "Information architecture", "Interaction design", "Prototyping", "Usability testing"]
  }
];

const roadmapStages = {
  "Frontend Developer": [
    ["HTML", "Semantic HTML", "Forms and accessible markup"],
    ["CSS", "Selectors and the box model", "Responsive design", "Flexbox and Grid"],
    ["JavaScript", "Language fundamentals", "DOM and browser APIs", "Async JavaScript"],
    ["React", "Components and props", "State management", "Routing"],
    ["Quality and delivery", "Frontend testing", "Performance and accessibility", "Final Project"]
  ],
  "Backend Developer": [
    ["JavaScript", "Modern JavaScript", "Async programming"],
    ["Node.js", "Runtime and modules", "File and process APIs"],
    ["Express.js", "Routing and middleware", "REST APIs", "Authentication"],
    ["Data and reliability", "Database modeling", "Validation and testing", "Security"],
    ["Final Project", "Build and document a production-style API"]
  ],
  "Full Stack Developer": [
    ["HTML and CSS", "Semantic HTML", "CSS fundamentals", "Responsive design"],
    ["JavaScript", "Language fundamentals", "DOM and async JavaScript"],
    ["React", "Components and state", "Routing and forms"],
    ["Node.js and Express.js", "Server fundamentals", "REST APIs", "Authentication"],
    ["MongoDB", "Document modeling", "Queries and indexes"],
    ["Full Stack Integration", "Connect frontend and API", "Testing and deployment"],
    ["Final Project", "Build and deploy an end-to-end application"]
  ],
  "Java Developer": [
    ["Core Java", "Syntax and types", "Control flow and methods"],
    ["Object-Oriented Programming", "Classes and interfaces", "Inheritance and composition"],
    ["Java Collections", "Collections framework", "Generics and streams"],
    ["Data and testing", "SQL fundamentals", "JDBC persistence", "Unit testing"],
    ["Final Project", "Build and document a Java application"]
  ],
  "Java Full Stack Developer": [
    ["Core Java", "Syntax, types and control flow", "Collections and exceptions"],
    ["Object-Oriented Programming", "Classes and interfaces", "Composition and design"],
    ["SQL and JDBC", "Relational data and SQL", "JDBC connections and queries"],
    ["Hibernate", "Entity mapping", "Persistence and transactions"],
    ["Spring Core and MVC", "Dependency injection", "MVC and validation"],
    ["Spring Boot and REST APIs", "Build REST endpoints", "Error handling and security"],
    ["Frontend foundations", "HTML and CSS", "JavaScript and responsive design"],
    ["Final Project", "Integrate, test and deploy a full-stack application"]
  ],
  "MERN Stack Developer": [
    ["HTML and CSS", "Semantic HTML", "CSS fundamentals", "Responsive design"],
    ["JavaScript", "Modern syntax", "DOM and async JavaScript"],
    ["React", "Components and props", "State management", "Routing and forms"],
    ["Node.js", "Runtime fundamentals", "Modules and asynchronous I/O"],
    ["Express.js and REST APIs", "Routing and middleware", "REST API design", "Authentication"],
    ["MongoDB", "Document modeling", "Mongoose and validation", "Queries and indexes"],
    ["Full Stack Integration", "Connect client and API", "Secure configuration and testing"],
    ["Final Project", "Build, document and deploy a complete MERN application"]
  ],
  "Python Developer": [
    ["Python fundamentals", "Syntax, types and control flow", "Functions and data structures"],
    ["Python tooling", "Virtual environments and packages", "Modules and exceptions"],
    ["Application development", "HTTP and APIs", "Persistence and SQL"],
    ["Quality and testing", "Automated tests", "Debugging and code quality"],
    ["Final Project", "Build and document a Python application"]
  ],
  "Data Analyst": [
    ["SQL", "Filtering and sorting", "Joins and aggregation"],
    ["Statistics", "Descriptive statistics", "Sampling and distributions"],
    ["Python for analysis", "Data cleaning with Python", "Exploratory analysis"],
    ["Data visualization", "Charts and dashboards", "Communicating findings"],
    ["Final Project", "Analyze a dataset and present evidence-based insights"]
  ],
  "UI/UX Designer": [
    ["UX research", "Interview and survey fundamentals", "Synthesize user needs"],
    ["Information architecture", "User flows", "Content structure"],
    ["Interaction and visual design", "Layout and visual hierarchy", "Accessible design"],
    ["Prototyping", "Low and high-fidelity prototypes", "Usability testing"],
    ["Final Project", "Present an evidence-based product design case study"]
  ]
};

module.exports = careers.map((career) => ({
  ...career,
  roadmapTemplate: {
    title: `${career.title} Learning Roadmap`,
    description: `A structured learning path for ${career.title}, from essential foundations through a portfolio-ready final project.`,
    stages: roadmapStages[career.title].map(([title, ...topics]) => ({ title, topics: topics.map((topic) => ({ title: topic })) }))
  }
}));
