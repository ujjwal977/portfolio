import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  github,
  javascript,
  reactjs,
  tailwind,
  nodejs,
  python,
  postgresql,
  git,
  html,
  css,
  mongodb,
  figma,
  nexusai,
  coderise,
  sentinel,
  syncboard,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full-Stack Engineering",
    icon: web,
    kind: "webdev",
    description:
      "React, Next.js and TypeScript front ends backed by Node.js and Python services — designed, built and shipped end to end.",
  },
  {
    title: "AI & LLM Integration",
    icon: mobile,
    kind: "ai",
    description:
      "Retrieval-Augmented Generation, vector search and LLM features with citation-backed, production-ready answers.",
  },
  {
    title: "Backend & API Development",
    icon: backend,
    kind: "system-design",
    description:
      "Event-driven APIs and real-time systems with Kafka, Redis, WebSockets and PostgreSQL at production scale.",
  },
  {
    title: "Cloud & Enterprise Systems",
    icon: creator,
    kind: "cn",
    description:
      "Modern web development with responsive interfaces, REST APIs, and database-backed applications.",
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML5",
    icon: html,
  },
  {
    name: "CSS3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React.js",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Bootstrap",
    icon: css,
  },
  {
    name: "Node.js",
    icon: nodejs,
  },
  {
    name: "Express.js",
    icon: nodejs,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Flask",
    icon: python,
  },
  {
    name: "MySQL",
    icon: postgresql,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "REST APIs",
    icon: backend,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "GitHub",
    icon: github,
  },
  {
    name: "VS Code",
    icon: web,
  },
  {
    name: "Responsive Web Design",
    icon: mobile,
  },
  {
    name: "UI/UX Design",
    icon: figma,
  },
];

const experiences: TExperience[] = [
  {
    title: "Full Stack Developer Intern",
    companyName: "Codec Technology",
    icon: web,
    iconBg: "#FFFFFF",
    date: "45 Days · Online",
    points: [
      "Gained practical experience in full-stack web development.",
      "Worked with frontend and backend technologies.",
      "Learned web application development and database integration.",
      "Improved coding, debugging, and problem-solving skills.",
    ],
  },
  {
    title: "Full Stack Developer",
    companyName: "CCL",
    icon: backend,
    iconBg: "#FFFFFF",
    date: "Full Stack Developer Training · Offline",
    points: [
      "Participated in hands-on full-stack development training.",
      "Practiced frontend and backend development.",
      "Worked on database concepts and web application development.",
      "Strengthened practical development skills.",
    ],
  },
  {
    title: "Hackathon Participant",
    companyName: "Google Developer Groups (GDG)",
    icon: creator,
    iconBg: "#FFFFFF",
    date: "GDG Hackathon",
    points: [
      "Participated in a collaborative hackathon.",
      "Explored innovative technology-based solutions.",
      "Worked with a team on problem-solving and project development.",
      "Gained exposure to teamwork and technical collaboration.",
    ],
  },
];

const projects: TProject[] = [
  {
    name: "Cafeteria Booking System",
    kind: "web",
    description:
      "A 3D-themed cafeteria ordering and booking system for managing menu selections and food orders through an interactive web experience.",
    tags: [
      { name: "html-css", color: "blue-text-gradient" },
      { name: "javascript", color: "green-text-gradient" },
      { name: "web-ordering", color: "violet-text-gradient" },
    ],
    image: coderise,
    sourceCodeLink: "https://github.com/ujjwal977/ujjwal-cafe-3d-order",
  },
  {
    name: "Car Rental Booking System",
    kind: "web",
    description:
      "A responsive car rental booking interface for browsing vehicles and collecting rental booking information.",
    tags: [
      { name: "html-css", color: "blue-text-gradient" },
      { name: "javascript", color: "green-text-gradient" },
      { name: "booking-ui", color: "violet-text-gradient" },
    ],
    image: nexusai,
    sourceCodeLink: "https://github.com/ujjwal977",
  },
  {
    name: "Simon Says Game",
    kind: "game",
    description:
      "An interactive memory game that challenges users to remember and repeat an increasing sequence of colors.",
    tags: [
      { name: "html-css", color: "blue-text-gradient" },
      { name: "javascript", color: "green-text-gradient" },
      { name: "game-ui", color: "violet-text-gradient" },
    ],
    image: sentinel,
    sourceCodeLink: "https://github.com/ujjwal977",
  },
  {
    name: "Amazon Clone",
    kind: "web",
    description:
      "A responsive e-commerce storefront clone with product cards, navigation, promotional sections, and modern storefront styling.",
    tags: [
      { name: "html-css", color: "blue-text-gradient" },
      { name: "responsive-design", color: "green-text-gradient" },
      { name: "ui-clone", color: "violet-text-gradient" },
    ],
    image: syncboard,
    sourceCodeLink: "https://github.com/ujjwal977",
  },
];

// Testimonials section intentionally left empty — not rendered in app
const testimonials: TTestimonial[] = [];

export { services, technologies, experiences, testimonials, projects };
