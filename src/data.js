// Edit this file to update the portfolio content.

export const profile = {
  name: "Vaishnavi Deshmukh",
  fullName: "Vaishnavi Gajanan Deshmukh",
  headline: "React Native & React JS developer",
  summary:
    "Full-Stack & AI Integration Developer based in Pune with 2+ years of experience building React Native apps, Laravel and Node.js backends, and LLM-powered systems. I built an MCP server that lets ChatGPT, Claude and other AI assistants work with a production payroll product.",
  email: "vaishnavi.deshmukh201@gmail.com",
  phone: "+91 94049 24855",
  phoneLink: "tel:+919404924855",
  location: "Pune, Maharashtra",
  // Add your profile URLs here; they appear in the Contact section when filled in.
  linkedin: "",
  github: "",
};

export const stats = [
  ["2+ yrs", "Professional experience"],
  ["10K+", "Users on apps I shipped"],
  ["9.40", "B.Tech CGPA"],
  ["MCP", "AI assistants integration"],
];

export const skills = [
  ["Mobile & Frontend", ["React Native CLI", "React JS", "JavaScript", "HTML5", "CSS3", "Responsive Design"]],
  ["AI & Agents", ["MCP", "AI Agents", "Tool Calling", "Generative AI", "LLMs", "Prompt Engineering", "Text-to-SQL"]],
  ["Backend", ["Laravel", "PHP", "Node.js", "Python", "Java", "REST APIs", "MVC", "OOP"]],
  ["Integrations & Security", ["OAuth 2.0", "Microsoft Graph", "Webhooks", "Razorpay", "WhatsApp API", "Google Maps API", "Spatie RBAC"]],
  ["Database & Tools", ["MySQL", "Query Optimization", "Git", "GitHub", "Postman", "Agile"]],
];

export const jobs = [
  {
    role: "Software Developer",
    company: "Apothem IT Solutions LLP, Pune",
    date: "Mar 2026 – Present",
    points: [
      "Built an MCP server for RozFlow so AI assistants like ChatGPT and Claude can create, update and fetch attendance, labour and payout records with authenticated, permission-checked access.",
      "Added an in-app AI assistant that turns multi-step data entry into a single natural-language command.",
      "Designed and developed React Native CLI apps, including RozFlow (attendance and payroll for contractors) and Saraswati Electricals.",
      "Developed a Generative AI Text-to-SQL assistant that converts plain language into validated SQL and returns structured insights.",
      "Integrated Microsoft Graph API and OAuth 2.0 for mailbox monitoring, webhook processing and email dispatch.",
      "Engineered real-time biometric attendance sync with cloud infrastructure and built modular Laravel backends with Spatie RBAC.",
    ],
  },
  {
    role: "Junior Full Stack Developer",
    company: "Techhomage Technologies, Chh. Sambhaji Nagar",
    date: "Nov 2024 – Feb 2026",
    points: [
      "Built web applications with Laravel, Node.js, MVC and REST APIs: a food delivery app, e-commerce site, manufacturing ERP/CRM and a hospital management portal.",
      "Owned the full lifecycle from requirements and design to deployment and post-deployment support.",
      "Wrote technical documentation for every project and ran knowledge-transfer sessions for new joiners.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Clocktos Infotech, Chennai",
    date: "Feb 2023 – Aug 2023",
    points: [
      "Upgraded an Educational ERP system using HTML, CSS, JavaScript and ASP.NET.",
      "Built responsive frontend code and delivered design and knowledge-transfer documents.",
    ],
  },
];

export const projects = [
  {
    name: "RozFlow",
    stack: ["React Native", "Node.js/Laravel", "MCP"],
    reactNative: true,
    desc: "Attendance and payroll for contractors. Mark daily hajeri; wages, kharchi, advances and carried-forward balances are calculated automatically, with payslips and Excel/PDF reports. Includes an MCP server and in-app AI assistant for plain-language record management.",
  },
  {
    name: "Saraswati Electricals",
    stack: ["React Native"],
    reactNative: true,
    desc: "A React Native CLI mobile app built at Apothem IT Solutions.",
  },
  {
    name: "Text-to-SQL Query Assistant",
    stack: ["LLMs", "Python/Node.js", "MySQL"],
    desc: "Translates natural language into SQL using schema context, constraints and automated validation, then runs the query and summarises results for non-technical users.",
  },
  {
    name: "Workforce & Project Management",
    stack: ["Laravel", "Microsoft 365"],
    desc: "Email sync and webhooks via Microsoft 365, biometric attendance with background workers, payroll and timesheet automation, RBAC and multi-tenant access.",
  },
  {
    name: "Food Delivery App",
    stack: ["Laravel", "Razorpay", "WhatsApp API"],
    desc: "Ordering, payment and notification flows for an app serving 10K+ active users, with a mobile-first UI.",
  },
  {
    name: "Custom ERP/CRM",
    stack: ["Laravel", "Google Maps API"],
    desc: "Leads, quotations, orders, inventory, invoicing and role management with real-time dashboards and live field-employee tracking.",
  },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "Maharashtra Institute of Technology, Aurangabad · 2023 · CGPA 9.40/10",
  certifications: [
    "Python for Everybody, Coursera",
    "HTML5 & Responsive Web Design, Coursera",
    "Technical Support Fundamentals, Google/Coursera",
  ],
  languages: "English, Hindi, Marathi",
};
