const careers = require("./careerData");

function sourceFor(career, topic) {
  const text = topic.toLowerCase();
  const careerTitle = career.title;

  if (careerTitle === "UI/UX Designer") {
    if (text.includes("research")) return ["UX research methods", "Nielsen Norman Group", "A guide to choosing UX research methods.", "https://www.nngroup.com/articles/which-ux-research-methods/", "Documentation", "Beginner"];
    if (text.includes("architecture")) return ["Design structure and user flows", "Figma", "Official Figma and FigJam learning guides for organizing design files and flows.", "https://help.figma.com/hc/en-us/categories/360002051613-Get-started", "Tutorial", "Intermediate"];
    if (text.includes("interaction") || text.includes("visual")) return ["Material Design", "Google", "Guidelines and patterns for designing digital interfaces.", "https://m3.material.io/", "Documentation", "Intermediate"];
    if (text.includes("prototype")) return ["Figma learning resources", "Figma", "Official guides to prototyping and working in Figma.", "https://help.figma.com/hc/en-us/categories/360002051613-Get-started", "Tutorial", "Beginner"];
    if (text.includes("accessib")) return ["Accessibility fundamentals", "W3C Web Accessibility Initiative", "Practical tips for making web content more accessible.", "https://www.w3.org/WAI/tips/", "Documentation", "Beginner"];
    if (text.includes("usability")) return ["Usability testing 101", "Nielsen Norman Group", "An introduction to planning and conducting usability tests.", "https://www.nngroup.com/articles/usability-testing-101/", "Documentation", "Intermediate"];
    return ["UX design project starter resources", "Figma", "Official starter projects and guides for creating and presenting a product design.", "https://help.figma.com/hc/en-us/categories/360002051613-Get-started", "Tutorial", "Advanced"];
  }

  if (text.includes("html") || text.includes("semantic")) return ["HTML: Structuring the Web", "MDN Web Docs", "Learn semantic HTML, document structure and accessible markup.", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content", "Tutorial", "Beginner"];
  if (text.includes("css") || text.includes("responsive") || text.includes("flexbox") || text.includes("grid")) return ["CSS styling fundamentals", "MDN Web Docs", "Learn CSS fundamentals and responsive layout techniques.", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics", "Tutorial", "Beginner"];
  if (text.includes("javascript") || text.includes("dom") || text.includes("browser")) return ["JavaScript Guide", "MDN Web Docs", "A comprehensive guide to JavaScript language features and browser APIs.", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", "Documentation", "Beginner"];
  if (text.includes("react") || text.includes("component") || text.includes("state") || text.includes("routing") || text.includes("form")) {
    if (text.includes("routing")) return ["React Router documentation", "React Router", "Official documentation for routing React applications.", "https://reactrouter.com/start/library/installation", "Documentation", "Intermediate"];
    return ["Learn React", "React", "Official React lessons on components, state and UI.", "https://react.dev/learn", "Tutorial", "Beginner"];
  }
  if (text.includes("node")) return ["Introduction to Node.js", "Node.js", "Official learning guide to the Node.js runtime and its APIs.", "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs", "Documentation", "Beginner"];
  if (text.includes("express")) return ["Express getting started", "Express", "Official guide to setting up and building Express applications.", "https://expressjs.com/en/starter/installing.html", "Documentation", "Beginner"];
  if (text.includes("mongo") || text.includes("mongoose") || text.includes("data model") || text.includes("document model") || text.includes("index")) return ["MongoDB Manual", "MongoDB", "Official documentation for MongoDB concepts, data modeling and queries.", "https://www.mongodb.com/docs/manual/", "Documentation", "Beginner"];
  if (text.includes("sql") || text.includes("jdbc") || text.includes("relational")) {
    if (text.includes("jdbc")) return ["JDBC basics", "Oracle", "Oracle's Java tutorial for database connections and JDBC queries.", "https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html", "Tutorial", "Intermediate"];
    return ["SQLBolt interactive lessons", "SQLBolt", "Free interactive lessons for learning SQL queries and relational concepts.", "https://sqlbolt.com/", "Practice", "Beginner"];
  }
  if (text.includes("hibernate") || text.includes("entity mapping")) return ["Hibernate ORM documentation", "Hibernate", "Official ORM documentation, guides and reference material.", "https://hibernate.org/orm/documentation/", "Documentation", "Intermediate"];
  if (text.includes("spring core") || text.includes("dependency injection")) return ["Spring Framework Core", "Spring", "Official reference for Spring's core container and dependency injection.", "https://docs.spring.io/spring-framework/reference/core.html", "Documentation", "Intermediate"];
  if (text.includes("spring mvc") || text.includes("mvc")) return ["Spring Web MVC", "Spring", "Official Spring MVC reference for web applications and request handling.", "https://docs.spring.io/spring-framework/reference/web/webmvc.html", "Documentation", "Intermediate"];
  if (text.includes("spring boot")) return ["Spring Boot reference", "Spring", "Official Spring Boot reference and guides for building Java applications.", "https://docs.spring.io/spring-boot/index.html", "Documentation", "Intermediate"];
  if (text === "oop" || text.includes("java") || text.includes("object-oriented") || text.includes("class") || text.includes("collection") || text.includes("exception") || text.includes("stream")) return ["Learn Java", "dev.java", "Official Java learning material covering language fundamentals and object-oriented programming.", "https://dev.java/learn/", "Tutorial", "Beginner"];
  if (text.includes("data access")) return ["JDBC basics", "Oracle", "Oracle's Java tutorial for database connections and JDBC queries.", "https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html", "Tutorial", "Intermediate"];
  if (text.includes("rest") || text.includes("http") || text.includes("api")) return ["HTTP and REST APIs", "MDN Web Docs", "Learn HTTP concepts used to design and consume web APIs.", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides", "Documentation", "Intermediate"];
  if (text.includes("auth") || text.includes("security")) return ["Authentication Cheat Sheet", "OWASP", "Security guidance for implementing authentication safely.", "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", "Documentation", "Advanced"];
  if (text.includes("test")) {
    if (careerTitle.includes("Python")) return ["unittest documentation", "Python", "Official Python documentation for its built-in testing framework.", "https://docs.python.org/3/library/unittest.html", "Documentation", "Intermediate"];
    if (careerTitle.includes("Java")) return ["JUnit 5 User Guide", "JUnit", "Official guide to writing and running Java tests with JUnit 5.", "https://junit.org/junit5/docs/current/user-guide/", "Documentation", "Intermediate"];
    return ["Testing Library", "Testing Library", "Guiding principles and documentation for testing user-facing interfaces.", "https://testing-library.com/docs/", "Documentation", "Intermediate"];
  }
  if (text.includes("python") || text.includes("debug")) return ["Python Tutorial", "Python", "Official Python tutorial covering the language and standard library.", "https://docs.python.org/3/tutorial/", "Tutorial", "Beginner"];
  if (text.includes("package") || text.includes("environment") || text.includes("module")) return ["Python Packaging User Guide", "Python Packaging Authority", "Official packaging guidance for Python projects and environments.", "https://packaging.python.org/en/latest/tutorials/installing-packages/", "Documentation", "Intermediate"];
  if (text.includes("framework") || text.includes("api") && careerTitle.includes("Python")) return ["FastAPI Tutorial", "FastAPI", "Official tutorial for building Python APIs with FastAPI.", "https://fastapi.tiangolo.com/tutorial/", "Tutorial", "Intermediate"];
  if (text.includes("statistic") || text.includes("sampling")) return ["Statistics and probability", "Khan Academy", "Free lessons on statistics, probability and interpreting data.", "https://www.khanacademy.org/math/statistics-probability", "Course", "Beginner"];
  if (text.includes("data clean") || text.includes("exploratory")) return ["pandas User Guide", "pandas", "Official guide to data structures, cleaning and analysis with pandas.", "https://pandas.pydata.org/docs/user_guide/index.html", "Documentation", "Intermediate"];
  if (text.includes("visual") || text.includes("chart") || text.includes("dashboard")) return ["Matplotlib tutorials", "Matplotlib", "Official tutorials for creating data visualizations in Python.", "https://matplotlib.org/stable/tutorials/index.html", "Tutorial", "Intermediate"];
  if (text.includes("communicat") || text.includes("insight") || text.includes("present")) return ["Tableau Public", "Tableau", "Free platform for exploring and presenting interactive data visualizations.", "https://public.tableau.com/", "Practice", "Intermediate"];
  if (text.includes("project") && careerTitle.includes("Java")) return ["Spring Boot reference", "Spring", "Official reference for building and integrating Java applications with Spring Boot.", "https://docs.spring.io/spring-boot/index.html", "Documentation", "Advanced"];
  if (text.includes("project") && careerTitle === "Data Analyst") return ["Tableau Public", "Tableau", "Free platform for exploring and presenting interactive data visualizations.", "https://public.tableau.com/", "Practice", "Advanced"];
  if (text.includes("project") && careerTitle === "Python Developer") return ["Python Tutorial", "Python", "Official tutorial and standard-library reference for building Python applications.", "https://docs.python.org/3/tutorial/", "Tutorial", "Advanced"];
  if (text.includes("project") && careerTitle === "Backend Developer") return ["Express getting started", "Express", "Official guide to creating a server-side application with Express.", "https://expressjs.com/en/starter/installing.html", "Documentation", "Advanced"];
  if (text.includes("project") || text.includes("deploy") || text.includes("integrat") || text.includes("quality") || text.includes("performance")) return ["freeCodeCamp curriculum", "freeCodeCamp", "Free hands-on curriculum and projects for practicing web development.", "https://www.freecodecamp.org/learn/", "Practice", "Advanced"];

  throw new Error(`No verified learning resource source configured for "${careerTitle}" topic "${topic}"`);
}

const resourcesByKey = new Map();
for (const career of careers) {
  for (const topic of career.learningTopics) {
    const [title, provider, description, url, type, difficulty] = sourceFor(career, topic);
    const key = `${url}|${topic}`;
    const resource = resourcesByKey.get(key) || {
      title: `${topic}: ${title}`,
      description,
      provider,
      skill: topic,
      careerTitles: [],
      url,
      type,
      difficulty,
      pricing: "Free"
    };
    if (!resource.careerTitles.includes(career.title)) resource.careerTitles.push(career.title);
    resourcesByKey.set(key, resource);
  }
}

module.exports = [...resourcesByKey.values()];
