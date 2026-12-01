/**
 * Single source of truth for the professional profile / CV content.
 * Used by the homepage sections, the About page and the printable CV (/cv).
 *
 * Keep this factual: only add responsibilities, dates and skills that are real.
 */

export const PROFILE = {
  name: 'Kelvin Leonard Mikida',
  shortName: 'Kelvin Mikida',
  initials: 'KM',
  title: 'Software Developer | Systems Analyst | Business Technology Professional',
  titleParts: ['Software Developer', 'Systems Analyst', 'Business Technology Professional'],
  location: 'Dar es Salaam, Tanzania',
  email: 'informtech2001@gmail.com',
  phoneDisplay: '+255 620 224 372',
  phoneE164: '+255620224372',
  whatsappUrl: 'https://wa.me/255620224372',
  githubUrl: 'https://github.com/projectworldTz/',
  githubHandle: 'projectworldTz',
  portfolioUrl: 'https://projectworldtz.com/',
  portfolioDisplay: 'projectworldtz.com',
  cvPdfUrl: '/Kelvin-Leonard-Mikida-CV.pdf',
  cvPdfFileName: 'Kelvin-Leonard-Mikida-CV.pdf',
  headline: 'Building practical software solutions that solve real business problems.',
  intro:
    'I am a Software Developer and Business Technology Professional specializing in business applications, system development, process automation, and technology-driven solutions.',
  capabilities: [
    'Software Development',
    'Systems Analysis',
    'Business Process Automation',
    'Database Design',
    'Technical Training',
  ],
} as const

export const SUMMARY: string[] = [
  'I am a Business Information Technology graduate and software developer with practical experience in designing, developing, implementing, and supporting business-oriented software solutions.',
  'My work focuses on transforming business requirements into practical technology solutions, including management information systems, enterprise applications, workflow automation, database-driven applications, and web-based platforms.',
  'I combine software development knowledge with business process understanding, system analysis, problem-solving, and technical training experience.',
  'I am particularly interested in building software that simplifies operations, improves efficiency, supports informed decision-making, and solves real organizational challenges.',
]

/** Longer professional profile used on the CV section. */
export const PROFESSIONAL_PROFILE: string[] = [
  'Business Information Technology graduate from the University of Dar es Salaam with a strong foundation in information systems, software development, database management and business process analysis. My academic background gives me a clear understanding of how organisations operate and where technology can make those operations simpler and more reliable.',
  'Through ProjectWorldTZ I design, build, deploy and support web-based business management systems for schools, retail businesses, hotels, photography businesses and logistics operations. This work covers the full delivery cycle: gathering client requirements, analysing existing processes, designing databases and system architecture, developing the application, and providing deployment and ongoing technical support.',
  'Alongside software development, I work as a Software Development Consultant and Technical Trainer, teaching PHP, Laravel, MySQL, Systems Analysis and Design, Advanced Excel and Power BI. Teaching has strengthened my ability to explain technical concepts clearly, guide others through practical problems and support day-to-day IT operations.',
  'My strength lies in understanding business requirements and translating them into practical, well-structured technical solutions — software that people can actually use to run their work more efficiently and make better-informed decisions.',
]

export interface Experience {
  id: string
  role: string
  organization: string
  location?: string
  period: string
  type: string
  summary: string
  responsibilities: string[]
  focus: string[]
}

export const EXPERIENCE: Experience[] = [
  {
    id: 'projectworldtz',
    role: 'Software Developer / Software Solutions Provider',
    organization: 'ProjectWorldTZ',
    location: 'Dar es Salaam, Tanzania',
    period: 'Ongoing',
    type: 'Self-employed',
    summary:
      'Independent software practice designing, developing and supporting web-based business management systems for organisations across several industries.',
    responsibilities: [
      'Design and develop business management systems and web-based applications tailored to client operations.',
      'Engage with clients to understand their requirements, existing workflows and operational challenges before proposing a solution.',
      'Design relational databases and application architecture, then develop the systems end to end.',
      'Build solutions for schools, retail businesses, hotels, photography businesses and logistics (clearing and forwarding) operations.',
      'Deploy applications to production environments and provide ongoing technical support to users.',
      'Develop and refine software products, and manage client engagement from initial discussion through delivery.',
    ],
    focus: ['Laravel', 'PHP', 'MySQL', 'Requirements analysis', 'Deployment & support'],
  },
  {
    id: 'pctl',
    role: 'Software Development Consultant / Technical Trainer',
    organization: 'Power Computer Training Limited (PCTL)',
    location: 'Dar es Salaam, Tanzania',
    period: 'February 2024 – Present',
    type: 'Consultancy & training',
    summary:
      'Deliver practical software development and data skills training, and support the organisation’s IT operations.',
    responsibilities: [
      'Teach PHP and the Laravel framework with a focus on building real, working applications.',
      'Teach Systems Analysis and Design, covering requirements, modelling and system documentation.',
      'Teach MySQL and core database concepts, including database design and SQL.',
      'Train students in Advanced Excel and Power BI for data analysis and reporting.',
      'Provide practical software development guidance and help students understand software development concepts.',
      'Support IT operations and troubleshoot technical issues.',
    ],
    focus: ['PHP & Laravel', 'Systems Analysis & Design', 'MySQL', 'Advanced Excel', 'Power BI'],
  },
  {
    id: 'access-world',
    role: 'Advanced Excel Trainer',
    organization: 'Access World Tanzania',
    period: 'Short-term engagement (approx. 3 weeks)',
    type: 'Professional training engagement',
    summary:
      'Delivered approximately three weeks of Advanced Excel training to clearing and forwarding personnel.',
    responsibilities: [
      'Trained staff in Advanced Excel techniques relevant to their day-to-day operational work.',
      'Covered Power Query, PivotTables and Slicers for data preparation and analysis.',
      'Introduced report automation to reduce repetitive manual reporting tasks.',
      'Guided participants in organising and analysing operational data.',
      'Focused on practical reporting solutions for clearing and forwarding workflows.',
    ],
    focus: ['Advanced Excel', 'Power Query', 'PivotTables', 'Report automation'],
  },
  {
    id: 'heslb',
    role: 'ICT Intern',
    organization: "Higher Education Students' Loans Board (HESLB)",
    location: 'Dar es Salaam, Tanzania',
    period: 'Five-month internship',
    type: 'Internship',
    summary:
      'Five-month ICT internship providing exposure to IT operations and information management within a public institution.',
    responsibilities: [
      'Gained exposure to IT and technical support activities in an institutional environment.',
      'Applied Advanced Excel for data handling and analysis tasks.',
      'Worked within established administrative and information management processes.',
    ],
    focus: ['IT support', 'Advanced Excel', 'Data analysis'],
  },
]

export const EDUCATION = {
  degree: 'Bachelor of Science in Business Information Technology',
  institution: 'University of Dar es Salaam',
  year: '2025',
  description:
    'A degree that combines information technology with business management, preparing graduates to design, build and manage information systems that support organisational goals.',
  relevance: [
    { area: 'Information systems', detail: 'How organisations collect, process and use information to run operations and make decisions.' },
    { area: 'Software development', detail: 'Programming and application development principles used to build working business software.' },
    { area: 'Business processes', detail: 'Understanding operational workflows so technology fits the way organisations actually work.' },
    { area: 'Database management', detail: 'Designing and managing relational databases that keep business data consistent and reliable.' },
    { area: 'Systems analysis', detail: 'Gathering requirements, modelling systems and documenting solutions before implementation.' },
    { area: 'IT management', detail: 'Planning, implementing and supporting technology within an organisation.' },
  ],
}

export interface SkillApplication {
  /** The skill(s) this explains. */
  skill: string
  /** Where and how it is actually used — factual, tied to real work. */
  detail: string
}

export interface SkillGroup {
  id: string
  title: string
  shortTitle: string
  description: string
  skills: string[]
  applications: SkillApplication[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'development',
    title: 'Programming & Development',
    shortTitle: 'Development',
    description: 'Building web applications from the database to the interface.',
    skills: ['PHP', 'Laravel', 'JavaScript', 'React', 'HTML5', 'CSS3'],
    applications: [
      {
        skill: 'PHP & Laravel',
        detail:
          'The core stack behind the ProjectWorldTZ business systems — SchoolHub, Dukani POS, PhotoHub, the hotel and logistics systems — and the framework I teach at Power Computer Training Limited.',
      },
      {
        skill: 'JavaScript & React',
        detail: 'Interactive, responsive interfaces in the browser — this portfolio and its admin dashboard are built with React.',
      },
      {
        skill: 'HTML5 & CSS3',
        detail: 'Responsive layouts so the systems work on desktop computers, tablets and phones without separate apps.',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    shortTitle: 'Databases',
    description: 'Structuring business data so it stays accurate and easy to report on.',
    skills: ['MySQL', 'Database Design', 'SQL'],
    applications: [
      {
        skill: 'Database design',
        detail:
          'Modelling real operations — students and fees, products and stock, bookings and galleries, job files and shipments — into consistent relational schemas.',
      },
      {
        skill: 'MySQL & SQL',
        detail: 'The data layer of the business systems I build, and a core part of the database course I teach.',
      },
    ],
  },
  {
    id: 'bi',
    title: 'Business Intelligence & Productivity',
    shortTitle: 'Data & BI',
    description: 'Turning operational data into reports people can act on.',
    skills: ['Advanced Microsoft Excel', 'Power Query', 'PivotTables', 'Power BI', 'Report Automation'],
    applications: [
      {
        skill: 'Advanced Excel, Power Query & PivotTables',
        detail:
          'Taught at Power Computer Training Limited and delivered to clearing and forwarding staff at Access World Tanzania; also applied to data tasks during the HESLB internship.',
      },
      {
        skill: 'Power BI',
        detail: 'Taught at Power Computer Training Limited for data analysis, dashboards and reporting.',
      },
      {
        skill: 'Report automation',
        detail: 'Reducing repetitive manual reporting — a focus of the Access World training, and the purpose of the reporting modules in the systems I build.',
      },
    ],
  },
  {
    id: 'analysis',
    title: 'Systems & Analysis',
    shortTitle: 'Systems & Analysis',
    description: 'Understanding the problem properly before building the solution.',
    skills: [
      'Systems Analysis and Design',
      'Requirements Gathering',
      'Business Process Analysis',
      'Software Documentation',
      'System Implementation',
      'Software Testing',
    ],
    applications: [
      {
        skill: 'Requirements & process analysis',
        detail: 'Every ProjectWorldTZ system starts with understanding how the client works today — their workflow, records and reporting needs.',
      },
      {
        skill: 'Systems Analysis and Design',
        detail: 'Taught as a course at Power Computer Training Limited, and applied when scoping and modelling each client system.',
      },
      {
        skill: 'Implementation & testing',
        detail: 'Deploying systems to production, testing them with real workflows, and supporting users after launch.',
      },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    shortTitle: 'Professional',
    description: 'Working effectively with clients, users and learners.',
    skills: ['Technical Training', 'IT Support', 'Problem Solving', 'Technical Communication', 'Client Requirements Analysis'],
    applications: [
      {
        skill: 'Technical training',
        detail: 'Ongoing at Power Computer Training Limited since February 2024, plus the Advanced Excel engagement at Access World Tanzania.',
      },
      {
        skill: 'IT support',
        detail: 'Supporting IT operations at PCTL, technical support exposure during the HESLB internship, and post-deployment support for clients.',
      },
      {
        skill: 'Client communication',
        detail: 'Explaining options and trade-offs to non-technical business owners, from first discussion through delivery.',
      },
    ],
  },
]

export const COMPETENCIES = [
  {
    title: 'Analytical thinking',
    description:
      'I break problems down into their underlying processes, data and constraints before deciding on a solution, so the software addresses the real cause rather than the symptom.',
  },
  {
    title: 'Business-oriented problem solving',
    description:
      'I judge a solution by whether it makes operations simpler, faster or more reliable for the people using it — not by technical complexity.',
  },
  {
    title: 'Requirements analysis',
    description:
      'I work closely with clients to understand how they operate today, document what they need, and confirm that understanding before development begins.',
  },
  {
    title: 'Independent project execution',
    description:
      'Running ProjectWorldTZ means owning projects end to end: planning, database design, development, deployment and support.',
  },
  {
    title: 'Technical communication',
    description:
      'I explain technical decisions in plain language to non-technical clients, and in practical detail to developers and students.',
  },
  {
    title: 'Training & knowledge transfer',
    description:
      'Teaching programming, databases and data tools has taught me to structure knowledge clearly and support people until they can work independently.',
  },
  {
    title: 'Adaptability & continuous learning',
    description:
      'I keep learning new tools and approaches, and adapt solutions to each organisation’s size, budget and way of working.',
  },
]

export const SERVICES = [
  {
    title: 'Custom Software Development',
    description: 'Software designed around an organisation’s own processes, rules and reporting needs.',
  },
  {
    title: 'Business Management Systems',
    description: 'Systems for managing operations such as sales, inventory, finance, academics, bookings and logistics.',
  },
  {
    title: 'Web Application Development',
    description: 'Secure, responsive web applications that staff and customers can use from any device.',
  },
  {
    title: 'System Analysis and Design',
    description: 'Requirements gathering, process analysis, system modelling and documentation before development.',
  },
  {
    title: 'Database Design and Implementation',
    description: 'Well-structured relational databases that keep business data consistent and easy to report on.',
  },
  {
    title: 'Business Process Automation',
    description: 'Replacing repetitive manual work — paperwork, spreadsheets, recurring reports — with reliable automated workflows.',
  },
  {
    title: 'Software Consultation',
    description: 'Practical advice on choosing, planning or improving software for an organisation’s operations.',
  },
  {
    title: 'Technical Training',
    description: 'Hands-on training in PHP, Laravel, MySQL, Systems Analysis and Design, Advanced Excel and Power BI.',
  },
]

export const JOURNEY = [
  {
    id: 'udsm',
    title: 'University of Dar es Salaam',
    subtitle: 'BSc Business Information Technology',
    period: 'Graduated 2025',
  },
  {
    id: 'heslb',
    title: "Higher Education Students' Loans Board",
    subtitle: 'ICT Internship · five months',
    period: 'Internship',
  },
  {
    id: 'pctl',
    title: 'Power Computer Training Limited',
    subtitle: 'Technical Training & Software Development Consultancy',
    period: 'Feb 2024 – Present',
  },
  {
    id: 'access-world',
    title: 'Access World Tanzania',
    subtitle: 'Advanced Excel training engagement · ~3 weeks',
    period: 'Short-term',
  },
  {
    id: 'projectworldtz',
    title: 'ProjectWorldTZ',
    subtitle: 'Software development & business solutions',
    period: 'Ongoing',
  },
]

export interface ProjectCase {
  /** Short display name used on cards/case studies when the record title is generic. */
  name?: string
  audience: string
  problem: string
  /** How the system addresses the problem — derived from its implemented features. */
  solution: string
}

/**
 * Case-study narrative keyed by project slug. Feature lists, technologies,
 * links and screenshots come from the live project records (admin-managed).
 */
export const PROJECT_CASES: Record<string, ProjectCase> = {
  'school-management-system': {
    name: 'SchoolHub',
    audience: 'Schools and school groups',
    problem:
      'Schools often manage students, fees, examinations and attendance across paper records and disconnected spreadsheets, which makes report cards slow to produce and finances hard to track.',
    solution:
      'One web platform covering academics, finance, staff and communication: fee tracking, examinations with automated report cards, attendance, timetables, promotion, payroll and inventory — with role-based access for administrators, teachers and parents and an AI-powered school assistant.',
  },
  'dukani-software-pos': {
    name: 'Dukani POS',
    audience: 'Retail shops and multi-branch businesses',
    problem:
      'Retail shops need accurate sales records and stock levels without manual counting, and owners need to see profit and performance without waiting for end-of-month paperwork.',
    solution:
      'A point-of-sale and retail management system with barcode and QR scanning, automatic stock updates and reorder alerts, purchases, expenses, customer credit, returns, and sales and profit reporting — with separate owner, manager, cashier and storekeeper roles across branches.',
  },
  photohub: {
    name: 'PhotoHub',
    audience: 'Photography studios and photographers',
    problem:
      'Photography businesses juggle bookings, client communication, payments and photo delivery across separate tools, which makes it easy to lose track of sessions and deliveries.',
    solution:
      'A studio management system that brings together clients, session booking and calendars, photo projects, invoices and payments, and client galleries for digital photo delivery — with reporting on revenue, expenses and profit.',
  },
  'multi-hotel-system': {
    name: 'Hotel Management System',
    audience: 'Hotels and multi-property operators',
    problem:
      'Hotel operators need a clear, current view of rooms, reservations and guests — and it gets harder when they run several properties or branches.',
    solution:
      'A centralised dashboard for multiple hotels with online and walk-in reservations, real-time room availability, check-in and check-out, guest profiles and a reception dashboard.',
  },
  'clearing-and-forwarding-company': {
    name: 'Logistics Management System',
    audience: 'Clearing and forwarding companies',
    problem:
      'Clearing and forwarding operations involve many parties — clients, shipping lines, airlines, transporters, ports, agents and brokers — and a lot of documentation per job.',
    solution:
      'A workflow system built around job files, with records for every party involved, a customer portal, branch and staff management, and role and permission control.',
  },
  'yanga-intelligence-360': {
    name: 'Yanga Intelligence 360',
    audience: 'Football clubs and technical staff',
    problem:
      'Scouting and match analysis rely on scattered notes, video and statistics, which makes it hard to compare players and act on performance data.',
    solution:
      'A football intelligence platform for player scouting, match and video analysis, performance tracking, player comparison and data-driven reports, with role-based access for club staff.',
  },
}

/** Back-compat: problem statements only. */
export const PROJECT_PROBLEMS: Record<string, string> = Object.fromEntries(
  Object.entries(PROJECT_CASES).map(([slug, item]) => [slug, item.problem]),
)

/**
 * Professional statistics. Only verifiable values: project count comes from the
 * live records; the rest are derived from the experience above.
 */
export const TEACHING_SINCE = new Date(2024, 1, 1) // February 2024 — Power Computer Training Limited
export const INDUSTRIES_SERVED = ['Education', 'Retail', 'Hospitality', 'Photography', 'Logistics']
export const TRAINING_ENGAGEMENTS = ['Power Computer Training Limited', 'Access World Tanzania']

/** Concise project list for the printable / PDF CV (mirrors the live project records). */
export const CV_PROJECTS = [
  {
    name: 'SchoolHub — School Management System',
    url: 'schoolhub.projectworldtz.com',
    summary:
      'All-in-one school platform covering students, staff and parents, fees and finance, examinations and automated report cards, attendance, timetables, inventory, payroll, SMS communication, and an AI-powered school assistant.',
  },
  {
    name: 'Dukani — Point of Sale & Retail Management',
    url: 'dukani.projectworldtz.com',
    summary:
      'POS and retail system with barcode/QR scanning, inventory and stock tracking with reorder alerts, sales, purchases and expenses, customer credit, multi-branch support, business reporting and owner/manager/cashier/storekeeper roles.',
  },
  {
    name: 'PhotoHub — Photography Business Management',
    url: 'photohub.projectworldtz.com',
    summary:
      'Studio management for clients, session bookings and calendars, photo projects, client galleries and digital photo delivery, invoices and payments, packages, expenses and reports.',
  },
  {
    name: 'Multi-Hotel Management System',
    url: 'hotel.projectworldtz.com',
    summary:
      'Centralised management of multiple hotels or branches: online and walk-in reservations, real-time room availability, check-in/check-out, guest profiles and a reception dashboard.',
  },
  {
    name: 'Clearing & Forwarding (Logistics) Management System',
    url: 'logistic.projectworldtz.com',
    summary:
      'Workflow system for clearing and forwarding companies: job files, clients and customer portal, shipping lines, airlines, transporters, warehouses, ports, agents, consignees and role-based staff access.',
  },
]
