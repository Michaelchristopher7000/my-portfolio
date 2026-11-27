export const profile = {
  name: "Michael",
  email: "mikec9613@gmail.com",
  links: [
    {
      label: "GitHub",
      href: "https://github.com/Michaelchristopher7000",
    },
    {
      label: "X",
      href: "https://x.com/lastborn7000",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/michael-nnazuo-b72648449?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/lastb_orn7000?bqrl=MWx4aGlsbnR0ZjA3NQ%3D%3D&utm_source=qr",
    },
  ],
};

const icon = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;

export const projects = [
  {
    id: "01",
    slug: "mxsmash",
    title: "Mxsmash",
    category: "Web Development",
    year: "2025",
    status: "Completed",

    description:
      "A responsive web platform built for a client, combining frontend development, backend functionality, and database integration.",

    overview:
      "Mxsmash is a client project developed to deliver a functional and responsive web experience. I worked across the frontend and backend, connecting the interface to server-side functionality and Supabase.",

    role: "Frontend & Backend Developer",
    duration: "July 2025",

    image: "/images/work/mxsmash.webp",
    liveUrl: "https://www.mxsmash.com/",
    githubUrl: null,

    technologies: [
      { name: "React", image: icon("react") },
      { name: "Node.js", image: icon("nodejs") },
      { name: "Express.js", image: icon("express") },
      { name: "Supabase", image: icon("supabase") },
    ],

    sections: [
      {
        title: "Project Overview",
        text:
          "Mxsmash was developed as a client project, with the goal of creating a responsive web experience supported by backend functionality and database integration.",
      },
      {
        title: "Development",
        text:
          "I used React for the frontend and Node.js with Express.js for backend functionality, integrating Supabase for data management.",
        image: "/images/work/mxsmash-dashboard.webp",
      },
      {
        title: "What I Learned",
        text:
          "This project strengthened my experience with client requirements, frontend and backend integration, and working with hosted database services.",
      },
    ],
  },

  {
    id: "02",
    slug: "kay-factory",
    title: "Kay Factory",
    category: "Web Application",
    year: "2026",
    status: "In Development",

    description:
      "A centralized management system for handling music artists, releases, contracts, distribution, and royalties.",

    overview:
      "Kay Factory is a music record label management system designed to organize important record label operations in one place, from artist management and music releases to contracts, distribution, and royalty records.",

    role: "Full-stack Developer",
    duration: "2026 – Present",

    image: "/images/work/kay-factory.webp",
    liveUrl: "https://kay-factory-music-1.onrender.com/staff/login",
    githubUrl: null,

    technologies: [
      { name: "Laravel", image: icon("laravel") },
      { name: "React", image: icon("react") },
      { name: "PostgreSQL", image: icon("postgresql") },
      { name: "Bootstrap", image: icon("bootstrap") },
    ],

    sections: [
      {
        title: "The Problem",
        text:
          "Managing artists, releases, contracts, distribution, and royalty information across separate tools can make record label operations difficult to organize.",
      },
      {
        title: "The Solution",
        text:
          "The system brings these operations into a centralized platform with role-based access and dedicated management features.",
        image: "/images/work/kay-factory-dashboard.webp",
      },
      {
        title: "Development",
        text:
          "The application is being developed with Laravel, React, and PostgreSQL. Development is ongoing.",
      },
    ],
  },

  {
    id: "03",
    slug: "sendnaw",
    title: "SendNaw",
    category: "Web Application",
    year: "2026",
    status: "In Development",

    description:
      "A web application built with React and PHP, backed by a MySQL database.",

    overview:
      "SendNaw is a web application project being developed with a React frontend, PHP backend, and MySQL database.",

    role: "Full-stack Developer",
    duration: "2026 – Present",

    image: "/images/work/sendnaw.webp",
    liveUrl: "https://sendnaw.vercel.app/",
    githubUrl: null,

    technologies: [
      { name: "React", image: icon("react") },
      { name: "PHP", image: icon("php") },
      { name: "MySQL", image: icon("mysql") },
    ],

    sections: [
      {
        title: "Project Overview",
        text:
          "SendNaw explores the development of a web application with a React frontend connected to backend services.",
      },
      {
        title: "Development",
        text:
          "The current stack includes React, PHP, and MySQL. Development is ongoing.",
        image: "/images/work/sendnaw-dashboard.webp",
      },
    ],
  },
];
