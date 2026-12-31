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

module.exports = careers;
