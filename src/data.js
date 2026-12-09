
// data.js

export const profile = {
  name: "Vaishnavi Deshmukh",
  fullName: "Vaishnavi Gajanan Deshmukh",
  headline: "Full-Stack Developer | AI & MCP Integration",
  summary:
    "Full-Stack & AI Integration Developer with 2+ years of experience building React Native applications, Laravel and Node.js backends, and LLM-powered systems. I build AI integrations using Model Context Protocol (MCP), enabling assistants like ChatGPT and Claude to securely interact with production applications.",
  email: "vaishnavi.deshmukh201@gmail.com",
  phone: "+91 94049 24855",
  phoneLink: "tel:+919404924855",
  location: "Pune, Maharashtra, India",
  linkedin: "",
  github: "",
};

export const stats = [
  ["2+", "Years of experience"],
  ["10K+", "Users on applications shipped"],
  ["9.40/10", "B.Tech CGPA"],
  ["MCP", "AI assistant integrations"],
];

export const skills = [
  [
    "Mobile & Frontend Development",
    [
      "React Native CLI",
      "React JS",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "UI/UX Optimization",
    ],
  ],
  [
    "Backend Development",
    [
      "Laravel",
      "PHP",
      "Node.js",
      "Python",
      "Java",
      "REST APIs",
      "MVC Architecture",
      "OOP",
    ],
  ],
  [
    "AI, LLMs & Agent Development",
    [
      "Model Context Protocol (MCP)",
      "AI Agents",
      "Tool / Function Calling",
      "Generative AI",
      "LLMs",
      "Prompt Engineering",
      "Text-to-SQL",
      "AI Query Generation",
    ],
  ],
  [
    "API Integrations & Security",
    [
      "OAuth 2.0",
      "Microsoft Graph API",
      "Webhooks",
      "Razorpay",
      "WhatsApp API",
      "Google Maps API",
      "Spatie RBAC",
    ],
  ],
  [
    "Database & Development Tools",
    [
      "MySQL",
      "Query Optimization",
      "Git",
      "GitHub",
      "Postman",
      "Agile Development",
    ],
  ],
];

export const jobs = [
  {
    role: "Software Developer",
    company: "Apothem IT Solutions LLP, Pune",
    date: "Mar 2026 – Present",
    points: [
      "Developed a custom Model Context Protocol (MCP) server for RozFlow, enabling AI assistants like ChatGPT and Claude to securely create, retrieve and update attendance, labour and payout records through authenticated, permission-controlled tools.",
      "Built an in-app AI assistant that transforms multi-step workforce and payroll data entry into natural-language commands.",
      "Designed and developed React Native CLI applications, including RozFlow workforce management and Saraswati Electricals.",
      "Developed a Generative AI Text-to-SQL assistant that converts natural-language questions into validated SQL queries and structured database insights.",
      "Integrated Microsoft Graph API and OAuth 2.0 for automated mailbox monitoring, webhook processing and email dispatch.",
      "Engineered real-time biometric attendance synchronization using cloud infrastructure and background processing.",
      "Developed modular Laravel backends with Spatie RBAC, secure role-based access, optimized Eloquent queries and database indexing.",
    ],
  },
  {
    role: "Junior Full Stack Developer",
    company: "Techhomage Technologies, Chh. Sambhaji Nagar",
    date: "Nov 2024 – Feb 2026",
    points: [
      "Developed and maintained full-stack web applications using Laravel, Node.js, MVC architecture and REST APIs.",
      "Contributed to multiple projects, including food delivery, e-commerce, manufacturing ERP/CRM and hospital management systems.",
      "Handled end-to-end development, from requirement gathering and system design to deployment and post-deployment support.",
      "Created technical documentation and conducted knowledge-transfer sessions for new team members.",
      "Focused on code optimization, application performance, scalability and maintainability.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Clocktos Infotech, Chennai",
    date: "Feb 2023 – Aug 2023",
    points: [
      "Enhanced an Educational ERP system using HTML, CSS, JavaScript and ASP.NET Framework.",
      "Developed responsive frontend components and improved existing application interfaces.",
      "Prepared technical documentation, including design and knowledge-transfer documents.",
    ],
  },
];

export const projects = [
  {
    name: "RozFlow – Workforce & Payroll Platform",
    stack: [
      "React Native",
      "Laravel",
      "Node.js",
      "MySQL",
      "MCP",
      "OAuth 2.0",
      "Razorpay",
    ],
    reactNative: true,
    desc:
      "A multi-tenant workforce and payroll platform for contractors. Features worker management, daily attendance (Hajeri), wage calculations, advances, expenses, payouts, payslips and Excel/PDF reporting. Integrated a custom MCP server and an in-app AI assistant, allowing ChatGPT, Claude and other AI agents to interact securely with production business data.",
  },
  {
    name: "Generative AI – Text-to-SQL Assistant",
    stack: [
      "Generative AI",
      "LLMs",
      "Python",
      "Node.js",
      "MySQL",
    ],
    desc:
      "An AI-powered query assistant that translates natural-language questions into SQL. Uses database schema context, query constraints and automated validation to generate reliable queries, retrieve database insights and present structured summaries to non-technical users.",
  },
  {
    name: "Enterprise Workforce & Project Management",
    stack: [
      "Laravel",
      "MySQL",
      "Microsoft Graph API",
      "OAuth 2.0",
      "Webhooks",
      "Spatie RBAC",
    ],
    desc:
      "An enterprise management platform integrating Microsoft 365 email synchronization, webhook processing, biometric attendance, automated timesheets, payroll calculations and performance tracking. Includes multi-tenant access, role-based permissions and automated PDF/Excel reporting.",
  },
  {
    name: "Import / PMS / Export – Data Management",
    stack: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "RBAC",
    ],
    desc:
      "Redesigned and optimized Import, Export and Price Management modules with dynamic forms, real-time data fetching, filtering, pricing logic and historical tracking. Improved workflow efficiency, auditability and application maintainability.",
  },
  {
    name: "Food Delivery Application",
    stack: [
      "Laravel",
      "REST APIs",
      "Razorpay",
      "WhatsApp API",
    ],
    desc:
      "Developed a food delivery platform with responsive restaurant interfaces, online menus and ordering workflows. Integrated Razorpay payment webhooks and WhatsApp notifications. The application serves over 10K users.",
  },
  {
    name: "Custom ERP / CRM System",
    stack: [
      "Laravel",
      "MySQL",
      "Google Maps API",
      "REST APIs",
    ],
    desc:
      "Developed a manufacturing ERP/CRM platform covering lead management, quotations, orders, inventory, invoicing and role-based access. Includes dashboards and live field-employee tracking using Google Maps API.",
  },
  {
    name: "Saraswati Electricals",
    stack: [
      "React Native CLI",
      "JavaScript",
      "REST APIs",
    ],
    reactNative: true,
    desc:
      "A React Native CLI mobile application developed at Apothem IT Solutions, focused on delivering a mobile-first application experience.",
  },
  {
    name: "E-Commerce & Hospital Management Systems",
    stack: [
      "Laravel",
      "Node.js",
      "MySQL",
      "REST APIs",
    ],
    desc:
      "Contributed to the development of e-commerce and hospital management applications, building backend functionality, application workflows and REST API integrations.",
  },
];

export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  school:
    "Maharashtra Institute of Technology, Aurangabad · 2023 · CGPA 9.40/10",
  certifications: [
    "Python for Everybody – Coursera",
    "HTML5 & Responsive Web Design – Coursera",
    "Technical Support Fundamentals – Google / Coursera",
  ],
  languages: "English, Hindi, Marathi, Sanskrit, German",
};
