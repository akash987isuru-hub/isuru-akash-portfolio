const originalProjects = [
  {
    id: 1,
    number: "01",
    title: "GlobeTrek",
    subtitle: "Travel Booking System",
    type: "Full Stack Web Application",

    description:
      "A travel booking and package management system designed to provide users with a convenient platform to explore travel packages, manage bookings, and access travel-related services.",

    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],

    github:
      "https://github.com/akash987isuru-hub/GlobeTrek-Travel-Booking-System",

    status: "Completed",

    visual: "GT",
  },

  {
    id: 2,
    number: "02",
    title: "PrintXpress",
    subtitle: "Printing Service Mobile App",
    type: "Android Mobile Application",

    description:
      "A mobile application developed for a printing service that allows customers to manage printing orders, upload designs, and interact with printing-related services through a convenient mobile interface.",

    technologies: ["Java", "XML", "Firebase", "Android Studio"],

    github:
      "https://github.com/akash987isuru-hub/PrintXpress-Printing-Service-Mobile-App",

    status: "Completed",

    visual: "PX",
  },

  {
    id: 3,
    number: "03",
    title: "KMC Event Management System",
    subtitle: "Event Management Platform",
    type: "Service-Oriented Web Application",

    description:
      "An event management platform developed for Kandy Municipal Council with event management, participant registration, event search, payments, ticketing, and integration with an external organizer system.",

    technologies: ["ASP.NET Core MVC", "Web API", "C#", "SQL Server", "JWT"],

    github: "https://github.com/akash987isuru-hub/KMCEventPlatform",

    status: "Completed",

    visual: "KMC",
  },

  {
    id: 4,
    number: "04",
    title: "SiteVision",
    subtitle: "Construction Management System",
    type: "Full Stack Web Application",

    description:
      "A construction management system designed to connect construction companies, clients, suppliers, and administrators in one platform. The system supports project management, milestone tracking, materials, workers, payments, messaging, and role-based dashboards",

    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
    ],

    github: "https://github.com/akash987isuru-hub/SiteVision",

    status: "Completed",

    visual: "SV",
  },
];

const images = { GT: 'globetrek-cover.webp', PX: 'printxpress-cover.webp', KMC: 'kmc-cover.webp', SV: 'sitevision-cover.webp' };
const projects = [
  ...[...originalProjects].reverse().map(p => ({ ...p, image: `images/${images[p.visual]}`, category: p.visual === 'PX' ? 'Mobile' : 'Web', imageLabel: 'Project mockup' })),
  { id: 5, title: 'Datheon FDE Internship', subtitle: 'Vector ETL & Semantic Search', type: 'AI Engineering Project', category: 'AI', description: 'A Python document ingestion pipeline for PDF, CSV and Markdown, with metadata-aware semantic chunking, vector indexing, similarity search and ingestion benchmarks.', technologies: ['Python', 'Vector ETL', 'Semantic Search', 'Metadata'], github: 'https://github.com/akash987isuru-hub/Datheon-FDE-Internship', status: 'Under training', image: 'images/datheon-cover.webp', imageLabel: 'Project mockup' },
  { id: 6, title: 'Personal Portfolio', subtitle: 'Developer Portfolio Website', type: 'Frontend Web Application', category: 'Web', description: 'A responsive developer portfolio with project showcases, keyboard navigation, a downloadable CV and EmailJS contact integration.', technologies: ['React', 'Vite', 'Tailwind CSS', 'EmailJS'], github: 'https://github.com/akash987isuru-hub/isuru-akash-portfolio', status: 'Updated', image: 'images/portfolio-cover.webp', imageLabel: 'Project mockup' },
];
export default projects;
