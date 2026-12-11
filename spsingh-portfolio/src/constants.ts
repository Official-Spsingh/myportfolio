
import { Experience, Education, Certification, Award, Project, SkillCategory, ResumeData } from './types';
import pImage from './media/aboutimg2.webp';
import SpPdf from './media/sps.pdf'
import SimillimumPro from './media/SimillimumPro.png'
import Iterion from './media/Iterion.png'
import lumenore from './media/lumenore.webp'

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/shubhampratapsingh/",
  github: "https://github.com/Official-Spsingh",
  youtube: "https://www.youtube.com/channel/UCmouOiVcog-OmL999zHUhvg",
  instagram: "https://www.instagram.com/official_spsingh/"
};

export const CONTACT_INFO = {
  phone: "+91-8109452048",
  email: "shubhampratpsingh@gmail.com",
  location: "Bhopal, India"
};

export const PROFILE_IMAGE = pImage;

export const RESUME = SpPdf;

export const CAREER_HISTORY: Experience[] = [
  {
    role: "Technical Lead",
    company: "Lumenore | Netlink Software Pvt. Ltd.",
    department: "Full Stack Development",
    period: "Aug 2025 - Present",
    highlights: [
      "Drive product architecture, system design, and technical strategy across enterprise BI modules, leading and mentoring a team of 10+ developers.",
      "Establish engineering standards, code review practices, and release governance across frontend and backend teams.",
      "Led end-to-end delivery of the core BI product suite, including self-service dashboards, AI-powered dashboard generation, and Ask Me (agentic analytics chat agent).",
      "Spearheaded the transformation of App Creator into Lumenore Studio and architected Instant (AI natural-language app builder) and Workflow (node-based automation builder)."
    ]
  },
  {
    role: "Senior Software Engineer",
    company: "Lumenore | Netlink Software Pvt. Ltd.",
    department: "Full Stack Development",
    period: "Apr 2023 - Jul 2025",
    highlights: [
      "Transitioned a monolithic enterprise application to a micro-frontend architecture, enabling independent module deployments and long-term maintainability.",
      "Migrated shared modules and common libraries to micro-frontends, achieving a 40% performance improvement and 25% higher user engagement.",
      "Collaborated with product and backend architects on API contracts, performance profiling, and sprint planning across core analytics releases."
    ]
  },
  {
    role: "Software Engineer",
    company: "Lumenore | Netlink Software Pvt. Ltd.",
    department: "Full Stack Development",
    period: "Apr 2021 - Mar 2023",
    highlights: [
      "Migrated legacy product modules from Polymer to React.js, enhancing UX and reducing page load times by 35%.",
      "Engineered core enterprise modules (self-service, sharing, alerts, export, localization, and examiners) while maintaining REST APIs and microservices."
    ]
  },
  {
    role: "Associate Software Engineer",
    company: "Lumenore | Netlink Software Pvt. Ltd.",
    department: "Full Stack Development",
    period: "Aug 2019 - Mar 2021",
    highlights: [
      "Built modular self-service visualization components with Highcharts, AG Grid, and Leaflet.",
      "Integrated micro-frontends with Node.js REST backends and contributed across core analytics workflows."
    ]
  },
  {
    role: "Internship",
    company: "Lumenore | Netlink Software Pvt. Ltd.",
    department: "Full Stack Development",
    period: "Jan 2019 - Jun 2019",
    highlights: [
      "Developed frontend modules using React.js, JavaScript, HTML, and CSS.",
      "Integrated Firebase cloud services and built Node.js REST APIs."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor Of Engineering (CSE)",
    institution: "RGPV",
    location: "RITS Bhopal",
    score: "8.58 CGPA",
    period: "2016 - 2020"
  },
  {
    degree: "Senior Secondary",
    institution: "BSEB",
    location: "N.L.S College, Saran",
    score: "67%",
    period: "2014 - 2016"
  },
  {
    degree: "Higher Secondary",
    institution: "CBSE",
    location: "S.S Academy, Ami Saran",
    score: "9.2 CGPA",
    period: "2013 - 2014"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Generative AI Engineer Associate",
    issuer: "Databricks Certified",
    date: "Oct 2026",
    details: "RAG Pipelines · Vector Search · Agentic Systems · MLflow & Model Governance"
  }
];

export const AWARDS: Award[] = [
  { title: "Best Performer of the Quarter", date: "Apr - Jun 2026" },
  { title: "Pinnacle Performer Award", date: "Jun 2022" },
  { title: "Team Excellence Award", date: "Feb 2022" },
  { title: "Certificate of Appreciation", date: "Oct 2019" }
];

export const PROJECTS: Project[] = [
  {
    title: "Lumenore",
    description: "Enterprise BI & Agentic Analytics Platform, plus Lumenore Studio. Engineered automated AI dashboard generation pipelines, Ask Me agentic conversational workflows (LLM intent resolution into visual insights), Instant (AI-assisted prompt-driven app builder), and a node-based visual Workflow engine with Highcharts, AG Grid, and Leaflet.",
    image: lumenore,
    link: "https://lumenore.com",
    tags: ["ReactJS", "Typescript", "Micro-frontend", "GenAI"]
  },
  {
    title: "Iterion",
    description: "Iterion is an enterprise-grade Agile Delivery & Team Operations Platform designed to bridge the gap between high-level strategic initiatives and granular technical execution.",
    image: Iterion,
    link: "https://github.com/Official-Spsingh/Iterion",
    tags: ["ReactJS", "Typescript", "Tailwind"]
  },
  {
    title: "SimillimumPro",
    description: "Professional Homeopathic Decision Support System (HDSS). It is designed specifically for clinical practitioners to bridge the gap between patient case-taking and classical repertory analysis. By utilizing the Gemini 3 Pro model, it acts as an intelligent bridge between the raw patient narrative and the structured data within Kent's Repertory (1900) and Boericke's Materia Medica (1927).",
    image: SimillimumPro,
    link: "https://github.com/Official-Spsingh/SimillimumPro",
    tags: ["ReactJS", "Typescript", "GenAI", "Vite"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3/SASS"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Microservices"]
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL", "Firebase"]
  },
  {
    title: "Architecture & GenAI",
    skills: ["System Design", "Micro-frontends", "Generative AI", "Agentic Workflows", "RAG Pipelines", "Vector Search", "LLM Integration", "Prompt Engineering", "Data Structures & Algorithms"]
  },
  {
    title: "Cloud & Devops",
    skills: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD", "Jenkins", "Git", "Jira"]
  },
  {
    title: "Libraries & Testing",
    skills: ["Highcharts", "AG Grid", "Leaflet", "Jest/RTL", "Postman"]
  },
  {
    title: "Leadership & Governance",
    skills: ["Technical Mentorship", "Architecture Reviews", "Code Quality Standards", "Agile Delivery", "Stakeholder Alignment"]
  }
];

export const RESUME_DATA: ResumeData = {
  name: "Shubham Pratap Singh",
  contact: {
    phone: CONTACT_INFO.phone,
    email: CONTACT_INFO.email,
    links: {
      linkedin: SOCIAL_LINKS.linkedin,
      portfolio: "https://officialspsingh-c9206.firebaseapp.com/",
      github: SOCIAL_LINKS.github
    }
  },
  summary: "Technical Lead and Full Stack Engineer with 7+ years of experience architecting scalable MERN applications, micro-frontends, and enterprise BI platforms. Proven track record leading cross-functional teams of 10+ developers and shipping Generative AI products, agentic analytics systems, and no-code app builders. Databricks Certified Generative AI Engineer Associate.",
  experience: [
    {
      company: "NETLINK SOFTWARE PVT LTD",
      role: "Technical Lead",
      period: "Aug 2025 - Present",
      location: "Bhopal, M.P",
      points: [
        "Drive product architecture, system design, and technical strategy across enterprise BI modules, leading and mentoring a team of 10+ developers.",
        "Establish engineering standards, code review practices, and release governance across frontend and backend teams to ensure scalable, maintainable delivery.",
        "Led end-to-end delivery of the core BI product suite, encompassing self-service dashboards, AI-powered dashboard generation, and Ask Me (an agentic analytics chat agent).",
        "Spearheaded the transformation of App Creator into Lumenore Studio, revamping the no-code UI and visual workflow engine with Generative AI capabilities.",
        "Architected and led engineering for Instant (an AI-assisted natural-language app builder) and Workflow (a node-based workflow automation builder)."
      ]
    },
    {
      company: "NETLINK SOFTWARE PVT LTD",
      role: "Senior Software Engineer",
      period: "Apr 2023 - Jul 2025",
      location: "Bhopal, M.P",
      points: [
        "Transitioned a monolithic application to a micro-frontend architecture, enabling independent module deployments and improving long-term maintainability.",
        "Migrated shared modules and common libraries to micro-frontends, achieving a 40% performance improvement and 25% higher user engagement.",
        "Collaborated with product and backend architects on API contracts, performance profiling, and sprint planning across core analytics releases."
      ]
    },
    {
      company: "NETLINK SOFTWARE PVT LTD",
      role: "Software Engineer",
      period: "Aug 2019 - Mar 2023",
      location: "Bhopal, M.P",
      points: [
        "Migrated legacy product modules from Polymer to React.js, enhancing UX and reducing page load times by 35%.",
        "Engineered core enterprise modules (self-service, sharing, alerts, export, localization, and examiners) while maintaining REST APIs and microservices."
      ]
    },
    {
      company: "NETLINK SOFTWARE PVT LTD",
      role: "Software Engineer Intern",
      period: "Jan 2019 - Jun 2019",
      location: "Bhopal, M.P",
      points: [
        "Developed frontend modules using React.js, JavaScript, HTML, and CSS; integrated Firebase cloud services and built Node.js REST APIs."
      ]
    }
  ],
  projects: [
    {
      title: "LUMENORE | Enterprise BI & Agentic Analytics Platform",
      category: "Technical Lead / Enterprise BI & GenAI",
      points: [
        "Architected modular self-service visualization components using Highcharts, AG Grid, and Leaflet, integrating micro-frontends with Node.js REST backends.",
        "Engineered automated AI dashboard generation pipelines that profile uploaded datasets to recommend optimal KPIs, metrics, and chart layouts.",
        "Built Ask Me agentic conversational workflows, orchestrating LLM intent resolution and natural-language queries into interactive visual insights."
      ]
    },
    {
      title: "LUMENORE STUDIO | No-Code & AI-Powered App Creation Platform",
      category: "No-Code & AI App Creation",
      points: [
        "Designed the micro-frontend architecture powering a no-code drag-and-drop UI builder and node-based visual workflow engine for custom business logic.",
        "Built Instant, enabling AI-assisted application scaffolding, prompt-driven UI generation, and automated multi-step workflow execution."
      ]
    }
  ],
  skills: {
    programming: {
      primary: ["MERN Stack", "Generative AI", "Agentic Workflows"],
      highVolume: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3/SASS"],
      standardVolume: ["Node.js", "Express.js", "REST APIs", "Microservices", "MongoDB", "MySQL", "Firebase"],
      familiar: ["System Design", "Micro-frontends", "RAG Pipelines", "Vector Search", "LLM Integration", "Prompt Engineering", "Highcharts", "AG Grid", "Leaflet", "Jest/RTL"]
    },
    tools: ["Jenkins", "Git", "Jira", "Postman", "CI/CD", "AWS", "Azure", "Docker", "Kubernetes"]
  },
  education: [
    {
      school: "RGPV (RITS)",
      degree: "B.E. | Computer Science",
      period: "2016-2020",
      score: "CGPA: 8.58"
    },
    {
      school: "BSEB (N.L.S College)",
      degree: "Senior Secondary",
      period: "2014-2016",
      score: "Percentage: 67"
    },
    {
      school: "CBSE (S. S. Academy)",
      degree: "Higher Secondary",
      period: "2013-2014",
      score: "CGPA: 9.2"
    }
  ],
  awards: AWARDS,
  certifications: CERTIFICATIONS
};
