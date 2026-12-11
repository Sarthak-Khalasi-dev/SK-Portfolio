/**
 * portfolioData.js
 * ------------------------------------------------------------------
 * Every piece of content on the site lives here, separate from the UI.
 * All of it comes from Sarthak's previous portfolio source
 * (github.com/Sarthak-Khalasi-dev/portfolio) and his GitHub profile README.
 * Nothing here is invented — edit this file to update the site.
 * ------------------------------------------------------------------
 */
import mealExplorer from '../assets/images/meal-explorer.webp';
import stripeClone from '../assets/images/stripe-clone.webp';
import tissotClone from '../assets/images/tissot-clone.webp';
import profile from '../assets/images/profile.webp';

export const profileData = {
  firstName: 'Sarthak',
  lastName: 'Khalasi',
  fullName: 'Sarthak Khalasi',
  role: 'Frontend Developer & UI/UX Designer',
  location: 'Gujarat, India',
  timezone: 'Asia/Kolkata',
  status: 'Open to work',
  email: 'sarthakkhalasi1@gmail.com',
  resume: 'https://drive.google.com/file/d/1glv38S0foYU_XBmK3HJfzhjobf2NOxEz/view',
  image: profile,
  intro:
    'A Computer Science student building fast, responsive web apps with React and the MERN stack, with a designer’s eye for every detail.',
};

export const socials = [
  { label: 'GitHub', handle: 'Sarthak-Khalasi-dev', href: 'https://github.com/Sarthak-Khalasi-dev' },
  { label: 'LinkedIn', handle: 'Sarthak Khalasi', href: 'https://www.linkedin.com/in/sarthak-khalasi-73500439b/' },
  { label: 'X / Twitter', handle: '@sarthak_2655', href: 'https://x.com/sarthak_2655' },
  { label: 'LeetCode', handle: 'KHALASI01', href: 'https://leetcode.com/u/KHALASI01/' },
  { label: 'YouTube', handle: '@sarthakkhalasi5944', href: 'https://www.youtube.com/@sarthakkhalasi5944' },
];

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export const about = {
  statement:
    'I started with HTML, CSS and JavaScript — today I build complete web applications across the MERN stack, and I care just as much about how they feel as how they work.',
  bio: [
    'I am a first-year Computer Science student who started my journey in web development by learning HTML, CSS, and JavaScript.',
    'I have expanded my skills into the MERN stack, working with React.js, Node.js, and MongoDB to build modern web applications.',
    'I also have a strong foundation in C and C++, and I continuously practice problem-solving to improve my logic-building skills.',
  ],
  facts: [
    { label: 'Name', value: 'Sarthak Khalasi' },
    { label: 'Location', value: 'Gujarat, India' },
    { label: 'Expertise', value: 'MERN Stack, DSA' },
    { label: 'Interests', value: 'Data Science' },
  ],
  // "What I can do" — from the Capabilities section of the old portfolio
  approach: [
    {
      title: 'Frontend Development',
      text: 'Creating responsive, high-performance user interfaces using React.js and modern CSS frameworks like Tailwind.',
      tags: ['React', 'Framer Motion', 'Responsive Design'],
    },
    {
      title: 'Backend Solutions',
      text: 'Building robust server-side logic and RESTful APIs with Node.js, Express, and secure database management.',
      tags: ['Node.js', 'MongoDB', 'REST APIs'],
    },
    {
      title: 'Modern UI/UX',
      text: 'Implementing intuitive user experiences with a focus on smooth interactions, accessibility, and professional design.',
      tags: ['Interactive Design', 'Visual Polish', 'User Centric'],
    },
  ],
};

// Skills from the old portfolio's skill data + the Tech Stack in his GitHub README
export const skillGroups = [
  {
    title: 'Frontend Development',
    short: 'Frontend',
    skills: [
      { name: 'React', level: 'Advanced' },
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'HTML / CSS', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'TypeScript', level: 'Exploring' },
      { name: 'React Native', level: '' },
    ],
  },
  {
    title: 'Backend Development',
    short: 'Backend',
    skills: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'Express.js', level: '' },
      { name: 'MongoDB', level: 'Intermediate' },
      { name: 'Mongoose', level: '' },
      { name: 'REST APIs', level: '' },
    ],
  },
  {
    title: 'UI/UX Design',
    short: 'Design',
    skills: [
      { name: 'Figma', level: '' },
      { name: 'Responsive Design', level: '' },
      { name: 'Interactive Design', level: '' },
      { name: 'Framer Motion', level: '' },
      { name: 'Visual Polish', level: '' },
    ],
  },
  {
    title: 'Tools & Technologies',
    short: 'Tools',
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'GitHub', level: 'Advanced' },
      { name: 'Postman', level: 'Advanced' },
      { name: 'VS Code', level: '' },
      { name: 'Netlify / Vercel', level: '' },
      { name: 'C / C++', level: '' },
    ],
  },
];

export const marqueeWords = ['React', 'JavaScript', 'Node.js', 'MongoDB', 'UI / UX', 'Tailwind', 'Express', 'Figma'];

export const projects = [
  {
    title: 'Netflix Clone',
    description:
      'A full-featured clone of the Netflix streaming interface with dynamic content loading, immersive movie displays, and a sleek dark-mode UI.',
    tags: ['React', 'CSS', 'API Integration'],
    category: 'Clone',
    live: 'https://roaring-llama-9f6265.netlify.app/',
    github: 'https://github.com/Sarthak-Khalasi-dev/netflix-clone',
    image:
      'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776421507/Screenshot_2026-04-17_155313_mddf6b.png',
  },
  {
    title: 'Nike Clone',
    description:
      'A pixel-perfect UI clone of an electric Nike concept, featuring vibrant colors, smooth micro-interactions, and a premium aesthetic.',
    tags: ['React', 'CSS', 'UI/UX'],
    category: 'Clone',
    live: 'https://nikeclone01.netlify.app/',
    github: 'https://github.com/Sarthak-Khalasi-dev',
    image:
      'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776420243/Screenshot_2026-04-17_153335_kbyqij.png',
  },
  {
    title: 'Tissot Clone',
    description:
      'A meticulously crafted clone of the Tissot watch website, featuring a responsive design and smooth user interface.',
    tags: ['React', 'CSS', 'Frontend'],
    category: 'Clone',
    live: 'https://tissotc.netlify.app',
    github: 'https://github.com/Sarthak-Khalasi-dev/tissot',
    image: tissotClone,
  },
  {
    title: 'Stripe Clone',
    description:
      'A pixel-perfect replica of the Stripe platform that showcases advanced CSS techniques and intricate animations.',
    tags: ['React', 'Tailwind CSS', 'CSS Animations'],
    category: 'Clone',
    live: 'https://stripe-clown.netlify.app',
    github: 'https://github.com/Sarthak-Khalasi-dev/stripe-clone',
    image: stripeClone,
  },
  {
    title: 'Meal Explorer',
    description:
      'A dynamic recipe discovery app that fetches culinary data from an API. Search and explore diverse global cuisines.',
    tags: ['React', 'REST API', 'JavaScript'],
    category: 'Web App',
    live: 'https://mealexplorervlone.netlify.app',
    github: 'https://github.com/Sarthak-Khalasi-dev/Meal-Explorer',
    image: mealExplorer,
  },
];

export const experience = [
  {
    period: '2024 — Present',
    title: 'Aspiring Full Stack Developer',
    place: 'Learning & Building Journey',
    points: [
      'Learning and building projects using HTML, CSS, JavaScript, and React.js.',
      'Exploring backend development with Node.js and MongoDB.',
      'Practicing programming using C and C++.',
      'Focused on building real-world projects and improving problem-solving skills.',
    ],
  },
];

export const education = [
  {
    period: '2025 — 2029 (Expected)',
    title: 'B.Tech in Computer Science',
    place: 'Swaminarayan University',
    points: [
      'Currently in First Year (Semester 1 & 2)',
      'Subjects: C Programming, Mathematics for CS, Basic Electronics, Communication Skills',
      'Focus: Strengthening foundations in Logic Building & Professional Communication',
    ],
  },
  {
    period: 'Completed 2025',
    title: 'Higher Secondary (CBSE)',
    place: 'Lancers Army School',
    points: ['Focus: Science & Mathematics'],
  },
];

// Hackathons + certificates, shown as a hover-preview list
export const recognition = [
  {
    title: 'Odoo x Indus Hackathon ’26',
    meta: 'Hackathon · Participant · Offline',
    year: '2026',
    image:
      'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776416544/Screenshot_2026-04-06_110930_aoa3hm.png',
    href: 'https://github.com/dhyeyptl10/POS---INDUS',
  },
  {
    title: 'Hack Energy 2.0',
    meta: 'Hackathon · Qualifier · HackGyanVerse',
    year: '2026',
    image:
      'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776414446/Screenshot_2026-04-17_135634_krrvre.png',
    href: 'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776414446/Screenshot_2026-04-17_135634_krrvre.png',
  },
  {
    title: 'Web Development',
    meta: 'Certificate · Sololearn',
    year: '2026',
    image:
      'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776415274/webdevelop_certi_k9ftlp.jpg',
    href: 'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776415274/webdevelop_certi_k9ftlp.jpg',
  },
  {
    title: 'Prompt Engineering',
    meta: 'Certificate · Sololearn',
    year: '2026',
    image:
      'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776414969/Screenshot_2026-04-17_140516_zeyabw.png',
    href: 'https://res.cloudinary.com/dsrczav6p/image/upload/q_auto/f_auto/v1776414969/Screenshot_2026-04-17_140516_zeyabw.png',
  },
];
