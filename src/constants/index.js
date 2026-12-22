const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 100, suffix: "+", label: "Satisfied Clients" },
  { value: 78, suffix: "+", label: "Completed Projects" },
  { value: 90, suffix: "%", label: "Client Retention Rate" },
];

const logoIconsList = [
   {
    imgPath: "/images/logos/Compony-logo-12.png",
  },
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "Frontend Development",
    skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "Vue.js", "Angular", "HTML5", "CSS3", "Tailwind CSS", "shadcn/ui"],
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Development",
    skills: ["Node.js", "Express.js", "Laravel", "Django", "FastAPI", "Spring Boot", "REST APIs"],
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Databases & Services",
    skills: ["PostgreSQL", "MongoDB", "Supabase", "Appwrite", "Redis"],
    modelPath: "/models/database_l.glb",
    scale: 4,
    rotation: [0, -Math.PI / 4, 0],
  },
  {
    name: "Mobile & UI/UX Design",
    skills: ["Flutter", "React Native", "Ionic", "Figma", "Responsive Design", "User Experience", "Interface Design"],
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Tools & DevOps",
    skills: ["Git", "GitHub", "GitLab", "Docker", "Postman"],
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Engineering Manager contributing to the technical direction, development, and continuous improvement of Palm Access, a digital HR and recruitment platform.",
    imgPath: "/images/palm-access-logo.svg",
    imgClass: "h-10 w-auto",
    logoPath: "/images/palm-access-icon.svg",
    logoClass: "p-2",
    title: "Engineering Manager",
    company: "Palm Access",
    companyUrl: "https://palm-access.com/",
    employmentType: "Part-time",
    location: "Bujumbura, Burundi",
    date: "January 2026 - Present",
    responsibilities: [
      "Contributing to technical architecture and engineering decisions.",
      "Coordinating and overseeing software development activities.",
      "Managing technical implementation and feature development.",
      "Working across frontend, backend, APIs, and database systems.",
      "Improving application performance, reliability, and scalability.",
      "Contributing to product development and technical problem-solving.",
      "Ensuring code quality and maintainability.",
      "Supporting the development of modern digital solutions for recruitment and human resource management.",
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "APIs", "Docker"],
  },
  {
    review:
      "Full-Stack Developer contributing to the design, development, and maintenance of modern web and mobile applications at Mirego Africa.",
    imgPath: "/images/mirego-logo.png",
    imgClass: "h-20 w-auto rounded-lg",
    logoPath: "/images/mirego-logo.png",
    logoClass: "rounded-full p-1",
    title: "Full-Stack Engineer",
    company: "Mirego Africa",
    companyUrl: "https://mirego.bi/",
    location: "Bujumbura, Burundi",
    date: "April 2025 - Present",
    responsibilities: [
      "Developing responsive and modern web applications using React.js, Next.js, and TypeScript.",
      "Building backend services and APIs using Node.js and Express.js.",
      "Designing and integrating databases using MongoDB and Supabase.",
      "Creating user interfaces and improving user experiences with Figma.",
      "Integrating third-party APIs and external services.",
      "Working with real-time communication technologies such as WebSockets and Socket.io.",
      "Collaborating with team members using Git and GitHub.",
      "Participating in application architecture, debugging, testing, and continuous improvement.",
      "Contributing to the development of scalable and maintainable digital solutions.",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Supabase", "Figma", "Git", "GitHub", "Docker"],
  },
  {
    review:
      "Founder of Numedev, an initiative focused on digital skills development, technology education, and software development in Burundi.",
    imgPath: "/images/logos/Compony-logo-12.png",
    logoPath: "/images/numedev.svg",
    title: "Founder / IT Trainer & Software Developer",
    company: "Numedev",
    employmentType: "Self-employed",
    location: "Bujumbura, Burundi",
    date: "January 2022 - December 2026",
    responsibilities: [
      "Promoting digital literacy and technology education.",
      "Supporting digital training initiatives for young people in Burundi.",
      "Introducing learners to programming and modern digital technologies.",
      "Helping young people develop practical technology skills.",
      "Developing software solutions and exploring innovative technology projects.",
      "Encouraging innovation, creativity, and digital entrepreneurship.",
    ],
    technologies: ["Digital Education", "Programming", "Software Development", "Technology Training", "Innovation"],
    technologiesLabel: "Focus areas",
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "John Maneko",
    mentions: "@Johnmaneko",
    review:
      "I can’t say enough good things about Merveu. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/c4.png",
  },
  {
    name: "Mahoro Mha",
    mentions: "@mahoromha",
    review:
      "Working with Merveu was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/c3.png",
  },
  {
    name: "Merni",
    mentions: "@merni",
    review:
      "Collaborating with Merveu was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Merveu's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Merveu is the ideal partner.",
    imgPath: "/images/c5.png",
  },
  {
    name: "Jules Americain",
    mentions: "@juleamericain",
    review:
      "Merveu was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/c1.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Merveu’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/c2.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Merveu Bit was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/c7.png",
  },
];

const socialImgs = [
  {
    name: "insta",
    label: "Instagram",
    url:"https://www.instagram.com/merveubit/",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    label: "Facebook",
    url:"https://www.facebook.com/merveu.bitangimana.9",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    label: "X",
    url:"https://x.com/MerveuBit",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    label: "LinkedIn",
    url:"https://www.linkedin.com/in/merveu-bitangimana-6ab6a0342/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
