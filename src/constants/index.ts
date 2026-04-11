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
  { value: 2, suffix: "+", label: "Years of Experience" },
  { value: 95, suffix: "%", label: "App performance" },
  { value: 99.9, suffix: "%", label: "Client Satisfaction Rate" },
  { value: 90, suffix: "%", label: "Client Retention Rate" },
];

const logoIconsList = [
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
    desc: "Delivering high-quality results while maintaining attention to every detail.I'm good at what I do so there is nothing to worry about",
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
    name: "Front-end Developer",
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

const tools = [
  "React.js", "TypeScript", "JavaScript", "Python", "C++", "HTML/CSS", "Java", "Node.js", "Express.js", "Git", "Docker", "Jira", "MySQL", "MongoDB"
]
const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Adomako demonstrated exceptional technical skills and automated critical system processes using Python scripts, ensuring high system reliability.",
    imgPath: "/images/exp1.png",
    company: "National Communications Authority (NCA)",
    from: "from-cyan-400",
    to: "to-sky-600",
    via: "via-cyan-500",
    logoPath: "/images/logo1.png",
    title: "IT Intern",
    date: "October 2025 - December 2025",
    responsibilities: [
      "Automated application maintenance using Python scripts.",
      "Supported server management; helped maintain 99% system uptime.",
      "Documented system processes and resolved 25+ technical incidents.",
    ],
  },
  {
    review:
      "Adomako is a highly efficient frontend developer who significantly improved our application performance and user experience.",
    imgPath: "/images/exp2.png",
    company: "Learnable",
    from: "from-pink-400",
    via: "via-purple-500",
    to: "to-indigo-600",
    logoPath: "/images/logo2.png",
    title: "Frontend Developer",
    date: "May 2025 - September 2025",
    responsibilities: [
      "Developed and released 4+ responsive interfaces using React.js and TypeScript.",
      "Optimized web application performance, decreasing load time by 30%.",
      "Integrated REST APIs and collaborated with designers on UX improvements.",
    ],
  },
  {
    review:
      "Adomako contributed significantly to our game development workflows and UI debugging, showing great adaptability in an agile environment.",
    imgPath: "/images/exp3.png",
    company: "OGames Studio",
    from: "from-green-400",
    via: "via-blue-500",
    to: "to-purple-600",
    logoPath: "/images/logo3.png",
    title: "Intern",
    date: "July 2024 - September 2024",
    responsibilities: [
      "Implemented and debugged UI features using HTML, CSS, and JavaScript.",
      "Collaborated on multimedia production and executed voice-over recordings for game content.",
      "Worked with an agile team to deliver features on schedule.",
    ],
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
  {
    name: "logo4",
    imgPath: "/images/logo4.png",
  },
];

const testimonials = [
  {
    name: "Ignatius Dogah-Bella",
    mentions: "@just.me",
    review:
      "I can’t say enough good things about Adomako. He was the master mind behind what we created  in the competition.He was the star of the show,sometimes I wonder how he implemented all those features we were seeing stars",
    imgPath: "/images/client1.png",
  },
  {
    name: "Gyan Appiah-Twene",
    mentions: "@appaih-twene",
    review:
      "Working with Adomako was a fantastic experience. He taught us how to build  a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any mobile app or web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Adam Nbangba",
    mentions: "@blackAdam",
    review:
      "Collaborating with Adomako was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adomako' enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adomako is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Eric Mensah",
    mentions: "@ericox",
    review:
      "Adomako was an experence I'll never forget. If you're looking for someone who can manage scalable applications then Adomako is the best choice.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Dr. Kwabena Owusu Agyemang",
    mentions: "",
    review:
      "Adomako’ expertise in mobile app development and web development is truly impressive. His work on scriven was very  expectional,Everyone was surprised by what he achieved wit his team in the code quest competition!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Peter Adabor",
    mentions: "",
    review:
      "His work ethics are crazy,The world really needs people like that . His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  {
    name: "insta",
    url: "https://www.instagram.com/",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    url: "https://www.facebook.com/",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    url: "https://www.x.com/",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/",
    imgPath: "/images/linkedin.png",
  },
];

const projects = [
  {
    title: "Ellis Couture",
    overline: "Luxury Fashion & Bespoke Tailoring",
    desc: "One of the premier e-commerce websites I've created. Offers luxury fashion, bespoke tailoring, with a focus on premium user experience and high-end aesthetics.",
    imgPath: "/images/elliscouture.png",
    aspectRatio: "wide",
  },
  {
    title: "Portfolio Website",
    overline: "Personal Space",
    desc: "Designed and deployed a personal portfolio website to showcase projects, technical skills, and professional experience.",
    imgPath: "/images/project2.png",
    aspectRatio: "tall",
  },
  {
    title: "Mojito Cocktails",
    overline: "Web Platform",
    desc: "A sleek promotional platform for exquisite mixed drinks and cocktails.",
    imgPath: "/images/project3.png",
    aspectRatio: "tall",
  }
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
  tools,
  projects
};