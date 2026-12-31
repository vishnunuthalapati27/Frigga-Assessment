function makeQuestions(items) {
  return items.map(([prompt, options, correctAnswer, explanation]) => ({
    prompt,
    options,
    correctAnswer,
    explanation
  }));
}

const quizzes = [
  {
    title: "JavaScript Fundamentals",
    technology: "JavaScript",
    careerTitles: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "MERN Stack Developer", "Java Full Stack Developer"],
    skills: ["JavaScript"],
    topics: ["Modern JavaScript", "JavaScript and browser APIs"],
    description: "Core language behavior, functions and modern syntax.",
    questions: makeQuestions([
      ["Which keyword declares a block-scoped variable that can be reassigned?", ["const", "let", "static", "define"], 1, "let is block-scoped and allows reassignment."],
      ["What does Array.prototype.map return?", ["The original array", "A new transformed array", "A boolean", "An iterator only"], 1, "map returns a new array containing callback results."],
      ["What is the result of typeof null?", ["null", "undefined", "object", "boolean"], 2, "typeof null is a historical JavaScript quirk that returns object."],
      ["Which operator checks both value and type equality?", ["==", "===", "=", "!="], 1, "Strict equality does not coerce types."],
      ["What does Promise.all do when one promise rejects?", ["Ignores it", "Rejects immediately", "Retries it", "Returns null"], 1, "Promise.all rejects when any input promise rejects."]
    ])
  },
  {
    title: "React Essentials",
    technology: "React",
    careerTitles: ["Frontend Developer", "Full Stack Developer", "MERN Stack Developer"],
    skills: ["React"],
    topics: ["React", "React.js", "React patterns"],
    description: "Components, props, state and common React patterns.",
    questions: makeQuestions([
      ["What is a React prop?", ["A value passed to a component", "A DOM event", "A CSS selector", "A database record"], 0, "Props pass data from a parent component to a child."],
      ["Which hook stores local component state?", ["useMemo", "useState", "useRef", "useContext"], 1, "useState declares state and its setter."],
      ["Why should list elements have stable keys?", ["To style rows", "To help React identify items across updates", "To enable routing", "To cache network requests"], 1, "Keys let React track list items efficiently when lists change."],
      ["When does an effect with an empty dependency array normally run?", ["After every render", "After the initial mount", "Only on unmount", "Before each event"], 1, "An empty dependency list runs an effect after mounting."],
      ["What should a controlled input use for its displayed value?", ["The DOM value only", "A React state value and onChange handler", "A ref callback", "A key prop"], 1, "Controlled input values are kept in React state."]
    ])
  },
  {
    title: "HTML and CSS Basics",
    technology: "HTML and CSS",
    careerTitles: ["Frontend Developer", "Full Stack Developer", "MERN Stack Developer", "Java Full Stack Developer"],
    skills: ["HTML", "CSS"],
    topics: ["HTML and CSS", "Semantic HTML and accessibility", "Responsive CSS"],
    description: "Accessible markup and foundational layout behavior.",
    questions: makeQuestions([
      ["Which element is intended for a page's primary navigation?", ["<nav>", "<aside>", "<span>", "<label>"], 0, "The nav element represents a navigation section."],
      ["What does the alt attribute provide on an informative image?", ["A tooltip only", "A text alternative", "A caption style", "A download name"], 1, "Alternative text communicates image content to assistive technology."],
      ["Which CSS layout system is one-dimensional?", ["Grid", "Flexbox", "Table", "Float"], 1, "Flexbox lays items out along a primary axis."],
      ["What does box-sizing: border-box include in the declared width?", ["Content only", "Content, padding and border", "Margin only", "Border only"], 1, "With border-box, width includes content, padding and border."],
      ["Which unit is relative to the root element font size?", ["px", "em", "rem", "vh"], 2, "rem is based on the root element's font size."]
    ])
  },
  {
    title: "Node.js and Express",
    technology: "Node.js",
    careerTitles: ["Backend Developer", "Full Stack Developer", "MERN Stack Developer"],
    skills: ["Node.js", "Express"],
    topics: ["Node.js", "Express middleware", "REST APIs"],
    description: "Server runtime concepts and Express API fundamentals.",
    questions: makeQuestions([
      ["What is Node.js?", ["A JavaScript runtime", "A CSS preprocessor", "A database", "A browser"], 0, "Node.js runs JavaScript outside the browser."],
      ["In Express, what does middleware typically receive?", ["req, res, next", "db, query, result", "state, props, context", "event, target, type"], 0, "Express middleware commonly receives request, response and next."],
      ["Which HTTP method is conventionally used to create a resource?", ["GET", "POST", "HEAD", "OPTIONS"], 1, "POST commonly creates a resource."],
      ["What does calling next(error) do in Express?", ["Sends a 200 response", "Passes control to error middleware", "Restarts the server", "Redirects to the home page"], 1, "Passing an error to next selects error-handling middleware."],
      ["Why should API input be validated?", ["To make requests faster", "To reject invalid data before using it", "To disable status codes", "To avoid routes"], 1, "Validation prevents malformed or unexpected input from entering application logic."]
    ])
  },
  {
    title: "MongoDB and Mongoose",
    technology: "MongoDB",
    careerTitles: ["Backend Developer", "Full Stack Developer", "MERN Stack Developer"],
    skills: ["MongoDB", "Databases"],
    topics: ["MongoDB and Mongoose", "Data modeling"],
    description: "Document database and schema modeling fundamentals.",
    questions: makeQuestions([
      ["How does MongoDB primarily store application records?", ["Rows in tables", "Documents in collections", "Files in folders", "Key-value pairs only"], 1, "MongoDB stores BSON documents grouped into collections."],
      ["What is a Mongoose schema used for?", ["Defining document shape and validation", "Rendering React elements", "Starting an HTTP server", "Styling a page"], 0, "A Mongoose schema describes fields, types and validation."],
      ["Which operation adds a new value only if it is not already in an array?", ["$set", "$addToSet", "$inc", "$unset"], 1, "$addToSet adds a value only when not already present."],
      ["Why index a frequently queried field?", ["To encrypt documents", "To speed up lookups", "To remove duplicates automatically", "To compress data"], 1, "Indexes can improve query performance for indexed fields."],
      ["What does a Mongoose reference commonly store?", ["A populated object only", "Another document's ObjectId", "A server URL", "A password hash"], 1, "References store the related document's ObjectId."]
    ])
  },
  {
    title: "Java and Object-Oriented Programming",
    technology: "Java",
    careerTitles: ["Java Developer", "Java Full Stack Developer"],
    skills: ["Java"],
    topics: ["Core Java", "OOP", "Object-oriented design"],
    description: "Java language fundamentals, classes and object-oriented design.",
    questions: makeQuestions([
      ["Which concept bundles data with the methods that operate on it?", ["Encapsulation", "Compilation", "Iteration", "Serialization"], 0, "Encapsulation groups state and behavior behind a type's interface."],
      ["Which Java keyword declares a class that cannot be subclassed?", ["static", "final", "const", "sealed"], 1, "A final class cannot be extended."],
      ["What does an interface primarily define?", ["A contract of methods and constants", "A database table", "A running thread", "A package manager"], 0, "An interface describes a contract that implementing types provide."],
      ["Which collection preserves insertion order and permits duplicate elements?", ["HashSet", "ArrayList", "TreeSet", "HashMap"], 1, "ArrayList is an ordered list and allows duplicate values."],
      ["What is method overloading?", ["Same method name with different parameter lists", "Replacing a superclass method", "Calling a method asynchronously", "Hiding a field"], 0, "Overloads share a name but have distinct parameter lists."]
    ])
  },
  {
    title: "SQL Fundamentals",
    technology: "SQL",
    careerTitles: ["Java Developer", "Java Full Stack Developer", "Data Analyst"],
    skills: ["SQL", "Databases"],
    topics: ["SQL", "SQL queries", "SQL and persistence"],
    description: "Queries, joins and aggregation for relational data.",
    questions: makeQuestions([
      ["Which clause filters rows before grouping?", ["WHERE", "HAVING", "ORDER BY", "LIMIT"], 0, "WHERE filters source rows before grouping and aggregation."],
      ["Which join returns matching rows from both tables?", ["INNER JOIN", "CROSS JOIN", "FULL JOIN", "LEFT JOIN"], 0, "INNER JOIN includes rows with matching join keys in both inputs."],
      ["Which function counts rows in a group?", ["SUM(*)", "COUNT(*)", "AVG(*)", "GROUP(*)"], 1, "COUNT(*) counts rows in each result group."],
      ["What does a primary key provide?", ["A unique row identifier", "A sorted table", "An encrypted column", "A backup copy"], 0, "A primary key uniquely identifies each row in a table."],
      ["Which clause sorts query results?", ["GROUP BY", "ORDER BY", "WHERE", "SELECT"], 1, "ORDER BY sorts the returned rows."]
    ])
  },
  {
    title: "Python Fundamentals",
    technology: "Python",
    careerTitles: ["Python Developer", "Data Analyst"],
    skills: ["Python"],
    topics: ["Python fundamentals", "Data cleaning with Python"],
    description: "Python syntax, collections, functions and practical data handling.",
    questions: makeQuestions([
      ["Which Python type is immutable?", ["list", "dict", "tuple", "set"], 2, "A tuple cannot be changed after it is created."],
      ["What does a dictionary store?", ["Ordered numeric indexes only", "Key-value pairs", "Unique values only", "Compiled functions"], 1, "Dictionaries map keys to values."],
      ["Which keyword defines a function?", ["func", "def", "function", "lambda"], 1, "The def statement defines a named function."],
      ["What does `with open(...) as file` help ensure?", ["The file is closed when the block exits", "The file is encrypted", "The file is compressed", "The file is copied"], 0, "A context manager closes the file when its block exits."],
      ["What does a list comprehension produce?", ["A new list", "A generator function", "A dictionary key", "A class"], 0, "A list comprehension constructs a list from an iterable."]
    ])
  },
  {
    title: "Statistics for Data Analysis",
    technology: "Statistics",
    careerTitles: ["Data Analyst"],
    skills: ["Statistics"],
    topics: ["Statistics"],
    description: "Descriptive statistics, distributions and interpreting evidence.",
    questions: makeQuestions([
      ["Which measure is the middle value of an ordered dataset?", ["Mean", "Median", "Range", "Variance"], 1, "The median is the central value after ordering observations."],
      ["What does standard deviation describe?", ["Spread around the mean", "The most common category", "The sample size", "A causal relationship"], 0, "Standard deviation summarizes dispersion around the mean."],
      ["What is a sample in statistics?", ["A subset of a population", "A chart title", "A guaranteed unbiased result", "A database schema"], 0, "A sample is a subset observed to learn about a population."],
      ["Does correlation alone establish causation?", ["Yes, always", "No", "Only for large samples", "Only for positive values"], 1, "Association by itself does not establish a causal relationship."],
      ["What does a histogram summarize?", ["A numeric distribution using bins", "A sequence of events", "A table relationship", "A geographic route"], 0, "Histograms show the distribution of numeric observations across bins."]
    ])
  },
  {
    title: "UX Research and Usability",
    technology: "UX Design",
    careerTitles: ["UI/UX Designer"],
    skills: ["UX Research", "Prototyping", "Accessibility"],
    topics: ["User research", "Prototyping", "Usability testing"],
    description: "Research methods, usability testing and accessible experience design.",
    questions: makeQuestions([
      ["What is a useful goal of a user interview?", ["Understand user needs and context", "Prove a design is perfect", "Measure server latency", "Choose a color palette by vote"], 0, "Interviews help explore users' needs, context and behaviors."],
      ["What should a usability test primarily observe?", ["Whether participants can complete representative tasks", "How quickly a page compiles", "The number of design layers", "The developer's preferred layout"], 0, "Usability testing observes users attempting representative tasks."],
      ["Why test a low-fidelity prototype early?", ["To learn about flow before investing in detail", "To replace user research", "To guarantee accessibility", "To measure production performance"], 0, "Early prototypes make it inexpensive to evaluate and revise concepts."],
      ["What is an accessible alternative for meaningful images?", ["Descriptive alternative text", "A longer filename", "A hover animation", "A decorative border"], 0, "Alternative text conveys meaningful image information to people using assistive technology."],
      ["What is information architecture concerned with?", ["Organizing and labeling content", "Optimizing database indexes", "Choosing a programming language", "Compressing image files"], 0, "Information architecture structures and labels content for findability."]
    ])
  }
];

module.exports = quizzes;
