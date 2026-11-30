// Centralized portfolio configuration.
// Real personal links, repositories, resume path, and certificate assets.

export const PROFILE = {
  brand: 'YASH YADUVANSHI',
  name: 'Yash Yaduvanshi',
  greeting: "HEY, I'M YASH.",
  heroLines: ['BUILDING', 'DIGITAL', 'EXPERIENCES.'],
  subtitle: 'Software Developer | Full Stack Developer',
  intro:
    'I build practical applications and modern digital experiences using code, creativity, and problem-solving.',
  avatarUrl: '/avatar-hero.png',
  aboutParagraphs: [
    "I'm a Computer Science Engineering student and aspiring Software Developer passionate about building practical applications, solving real-world problems, and exploring modern technologies.",
    'I enjoy working across frontend and backend development, creating responsive user interfaces, developing APIs, working with databases, and turning ideas into functional projects.',
    "Currently, I'm strengthening my skills in Java, Data Structures and Algorithms, React, Node.js, Express.js, and MySQL while preparing for software engineering opportunities.",
  ],
  aboutVideoUrl: '',
  aboutHighlights: [
    {
      index: '01',
      title: 'Clean Engineering',
      detail: 'Writing maintainable full-stack code across React, Node.js, and relational SQL databases.',
    },
    {
      index: '02',
      title: 'Backend Systems',
      detail: 'Designing structured REST APIs, authentication flows, and scalable data models.',
    },
    {
      index: '03',
      title: 'Problem Solving',
      detail: 'Strengthening Data Structures & Algorithms in Java and C alongside modern web builds.',
    },
  ],
  education: {
    degree: 'B.Tech Computer Science Engineering',
    graduation: 'July 2027',
    status: 'Undergraduate',
    highlights: [
      'Core coursework in Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks',
      'Full-stack web development using React, Node.js, Express.js, and MySQL',
      'Applied prototyping across Computer Vision, Machine Learning, and Arduino IoT',
    ],
  },
  contact: {
    email: 'yashyaduvanshi711@gmail.com',
    linkedin: 'https://www.linkedin.com/in/yash-yaduvanshi-40b0a2296/',
    github: 'https://github.com/Yashyaduvanshi123',
    resumeUrl: '/Yash_Yaduvanshi_Resume.pdf',
  },
};

export const TECH_STACK = [
  { name: 'Java', category: 'Language' },
  { name: 'C', category: 'Language' },
  { name: 'JavaScript', category: 'Language' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'MySQL', category: 'Database' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Git', category: 'Tools & Platforms' },
  { name: 'GitHub', category: 'Tools & Platforms' },
  { name: 'VS Code', category: 'Tools & Platforms' },
  { name: 'IntelliJ IDEA', category: 'Tools & Platforms' },
  { name: 'Postman', category: 'Tools & Platforms' },
  { name: 'Data Structures & Algorithms', category: 'Core CS' },
  { name: 'Object-Oriented Programming (OOP)', category: 'Core CS' },
  { name: 'DBMS', category: 'Core CS' },
  { name: 'Operating Systems', category: 'Core CS' },
  { name: 'Computer Networks', category: 'Core CS' },
];

export const ACHIEVEMENTS = [
  {
    id: 'leetcode-150',
    icon: 'terminal',
    title: '150+ LeetCode Problems',
    description:
      'Solved 150+ coding problems on LeetCode, strengthening problem-solving skills and proficiency in Data Structures and Algorithms.',
  },
  {
    id: 'ai-odyssey',
    icon: 'trophy',
    title: '3rd Position — AI Odyssey',
    description:
      'Secured 3rd position in the AI Odyssey competition organized by ITM University, demonstrating problem-solving and AI skills.',
  },
  {
    id: 'ieee-hacksagon',
    icon: 'medal',
    title: 'IEEE HACKSAGON 2025 — Finalist',
    description:
      'Selected as a finalist after successfully clearing Round 1 and Round 2.',
  },
  {
    id: 'ieee-yesist12',
    icon: 'award',
    title: 'IEEE YESIST12 2026 — Innovation Challenge',
    description:
      'Project abstract accepted and shortlisted among 2,000+ submissions for the Grand Finale.',
  },
];

export const CERTIFICATES = [
  {
    id: 'jpmorgan-forage',
    title: 'JPMorgan Chase & Co. — Software Engineering Job Simulation',
    platform: 'Forage',
    date: 'January 19, 2026',
    duration: null,
    fileUrl: '/certificates/jpmorgan-forage.jpg',
    fileName: 'JPMorgan_Software_Engineering_Simulation_Yash_Yaduvanshi.jpg',
  },
  {
    id: 'udemy-rdbms-sql',
    title: 'Database Management Systems (RDBMS) & Microsoft Fabric SQL',
    platform: 'Udemy',
    date: 'April 4, 2025',
    duration: '22.5 hours',
    fileUrl: '/certificates/udemy-rdbms-sql.jpg',
    fileName: 'Udemy_RDBMS_Microsoft_Fabric_SQL_Yash_Yaduvanshi.jpg',
  },
  {
    id: 'infosys-database-sql',
    title: 'Database and SQL',
    platform: 'Infosys Springboard',
    date: 'March 21, 2025',
    duration: null,
    fileUrl: '/certificates/infosys-database-sql.pdf',
    fileName: 'Infosys_Springboard_Database_and_SQL_Yash_Yaduvanshi.pdf',
  },
];

export const PROJECTS = [
  {
    id: 'smart-parking-system',
    sceneNumber: '01',
    visualMode: 'parking',
    title: 'Smart Parking System',
    category: 'Full-Stack Web Platform',
    description:
      'Full-stack smart parking management system featuring real-time slot status, reservations, QR verification, vehicle entry and exit tracking, automated fee calculation, and an admin dashboard.',
    tech: ['React', 'Node.js', 'Express.js', 'MySQL'],
    image: '/projects/smart-parking.svg',
    videoUrl: '',
    githubUrl: 'https://github.com/Yashyaduvanshi123/Smart-parking-system',
    userPortalUrl: 'https://smartparkingapi-0hx7.onrender.com/client',
    adminPortalUrl: 'https://smartparkingapi-0hx7.onrender.com/',
    liveUrl: '',
  },
  {
    id: 'campus-sell-buy',
    sceneNumber: '02',
    visualMode: 'campus',
    title: 'Campus Sell & Buy Portal',
    category: 'Student Marketplace',
    description:
      'A student-focused marketplace designed for university communities to list, discover, and trade textbooks, electronics, and campus essentials.',
    tech: ['React', 'JavaScript', 'Node.js', 'MySQL'],
    image: '/projects/campus-portal.svg',
    videoUrl: '',
    githubUrl: 'https://github.com/Yashyaduvanshi123/Campus-Sell-Buy-Portal',
    liveUrl: 'https://campus-sell-buy-portal.onrender.com',
  },
  {
    id: 'sentiment-emotion-analysis',
    sceneNumber: '03',
    visualMode: 'sentiment',
    title: 'Sentiment & Emotion Analysis',
    category: 'NLP & Machine Learning',
    description:
      'Web application for real-time text sentiment classification and emotion detection, deployed with an interactive interface for analyzing user input.',
    tech: ['Python', 'NLP', 'Machine Learning', 'Web App'],
    image: '/projects/vehicle-cv.svg',
    videoUrl: '',
    githubUrl: 'https://github.com/Yashyaduvanshi123/sentiment-emotion-analysis',
    liveUrl: 'https://sentiment-emotion-analysis-jrb3.onrender.com',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];
