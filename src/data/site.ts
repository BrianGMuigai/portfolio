export const site = {
  name: "Brian Muigai",
  url: "https://brianmuigai.vercel.app",
  email: "brianmuigai40@gmail.com",
  location: "Nairobi, Kenya",
  github: "https://github.com/BrianGMuigai",
  linkedin: "https://www.linkedin.com/in/brian-muigai/",
  description:
    "Backend engineer in Nairobi building reliable services and relational data layers with Java, Spring Boot, PostgreSQL and SQL Server.",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  greeting: "Hi, I'm Brian Muigai.",
  headline: "Backend engineer building reliable services and the data models behind them.",
  intro:
    "I design and ship Spring Boot services on PostgreSQL and SQL Server, with a focus on data integrity, concurrency and schemas that are safe to evolve. Java is my primary language; I also work in Python and C#.",
};

export const about = {
  paragraphs: [
    "I'm a backend engineer who owns the parts of a system that have to be right: the data model, the transaction boundaries, and the contracts between services.",
    "My primary stack is Java and Spring Boot on PostgreSQL and SQL Server, with Python or C# when the team calls for it. I read the query execution plan before I reach for a cache.",
  ],
  principles: [
    {
      lead: "Let the database enforce the rules.",
      body: "Strict constraints and foreign keys protect the data from every caller.",
    },
    {
      lead: "Use the lightest concurrency control that is correct.",
      body: "Optimistic versioning where conflicts are rare; explicit row locking where they aren't.",
    },
    {
      lead: "Measure before optimising.",
      body: "Start from the execution plan and the access pattern, then refine the query or index.",
    },
    {
      lead: "Make every change safe to ship and to undo.",
      body: "Versioned migrations and small, isolated changes.",
    },
  ],
};

export const skills = [
  { group: "Languages", items: ["Java (primary)", "Python", "C#", "SQL"] },
  { group: "Frameworks", items: ["Spring Boot", "FastAPI", "Flask",".NET "] },
  { group: "Data", items: ["PostgreSQL", "SQL Server", "MySQL", "Flyway", "Redis", "Kafka"] },
  { group: "Delivery", items: ["Docker", "Git", "GitHub Actions", "Maven", "Postman", "Linux"] },
];

export const experience = {
  title: "Software Engineering Attaché, Research and Development",
  company: "Attain Enterprise Solutions Ltd",
  place: "Nairobi, Kenya",
  period: "Oct 2026 – Dec 2026",
  summary:
    "I worked on the R&D team, building Java backend services and improving the concurrency, performance and portability of PostgreSQL and SQL Server data layers.",
  work: [
    {
      lead: "Service layer and transactions",
      body: "Built Java backend services with explicit transaction boundaries, so multi-step operations committed fully or rolled back cleanly.",
    },
    {
      lead: "API contracts and validation",
      body: "Validated input at the API boundary and returned structured error responses, rejecting invalid requests before they reached the database.",
    },
    {
      lead: "Concurrency on critical writes",
      body: "Resolved write-path race conditions with explicit row-level locking and tuned transaction isolation levels.",
    },
    {
      lead: "Cross-database portability",
      body: "Ported production schemas, constraints and DDL between PostgreSQL and SQL Server, resolving differences in data types and locking behaviour.",
    },
    {
      lead: "Versioned schema migrations",
      body: "Introduced Flyway migrations to give every environment a reproducible database state, with schema changes reviewed before release.",
    },
    {
      lead: "Query optimisation",
      body: "Analysed slow queries with EXPLAIN ANALYZE, then refactored multi-table joins and added composite indexes to improve read performance.",
    },
  ],
};

export const contact = {
  statement:
    "I'm open to backend roles where I can own services end to end, from data model to production. If you're hiring, or want to talk system design or data modelling, send me a message.",
};

/** Shown as the "API response" card in the hero. */
export const profile = {
  role: "Backend Engineer",
  location: "Nairobi, KE",
  stack: ["Java", "Spring Boot", "PostgreSQL", "SQL Server"],
  focus: ["data modelling", "transactions", "migrations"],
  status: "open to backend roles",
};

/** The engineering concerns I own, shown as a strip under the hero. */
export const stats = [
  { value: "Data integrity", label: "Constraints, lookup states and audit trails that reject bad data." },
  { value: "Concurrency", label: "Explicit locking and tuned isolation on critical write paths." },
  { value: "Schema evolution", label: "Versioned Flyway migrations across PostgreSQL and SQL Server." },
  { value: "Query performance", label: "Execution-plan-driven join refactors and index tuning." },
];
