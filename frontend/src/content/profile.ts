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

export interface SkillGroup {
  title: string
  description: string
  skills: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming & Development',
    description: 'Building web applications from the database to the interface.',
    skills: ['PHP', 'Laravel', 'JavaScript', 'React', 'HTML5', 'CSS3'],
  },
  {
    title: 'Databases',
    description: 'Structuring business data so it stays accurate and easy to report on.',
    skills: ['MySQL', 'Database Design', 'SQL'],
  },
  {
    title: 'Business Intelligence & Productivity',
    description: 'Turning operational data into reports people can act on.',
    skills: ['Advanced Microsoft Excel', 'Power Query', 'PivotTables', 'Power BI', 'Report Automation'],
  },
  {
    title: 'Systems & Analysis',
    description: 'Understanding the problem properly before building the solution.',
    skills: [
      'Systems Analysis and Design',
      'Requirements Gathering',
      'Business Process Analysis',
      'Software Documentation',
      'System Implementation',
      'Software Testing',
    ],
  },
  {
    title: 'Professional Skills',
    description: 'Working effectively with clients, users and learners.',
    skills: ['Technical Training', 'IT Support', 'Problem Solving', 'Technical Communication', 'Client Requirements Analysis'],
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

/**
 * The business problem each product addresses, keyed by project slug.
 * Feature lists, links and screenshots come from the live project records.
 */
export const PROJECT_PROBLEMS: Record<string, string> = {
  'school-management-system':
    'Schools often manage students, fees, examinations and attendance across paper records and disconnected spreadsheets. SchoolHub brings these processes into one platform and automates routine academic work.',
  'dukani-software-pos':
    'Retail shops need accurate sales records and stock levels without manual counting. Dukani handles cashier operations, inventory and reporting in one system with role-based access.',
  photohub:
    'Photography businesses juggle bookings, client communication and photo delivery across separate tools. PhotoHub manages the studio’s operations and delivers galleries to clients digitally.',
  'multi-hotel-system':
    'Hotel operators need a clear view of rooms, reservations and guests — especially across several properties. This system centralises hotel operations in one dashboard.',
  'clearing-and-forwarding-company':
    'Clearing and forwarding operations involve many parties, documents and job files. This system organises those workflows and the records behind them in one place.',
}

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
