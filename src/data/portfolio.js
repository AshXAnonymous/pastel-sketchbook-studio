export const profile = {
  
  name: "ANSH VERMA",
  greeting: "Hey! I'm Ansh Verma👋",
  tagline: "creative developer • digital builder • curious creator",
  intro:
   "I build fun, thoughtful, and beautiful digital experiences with code, creativity, and lots of curiosity.",
  portrait: "/placeholder-ansh-portrait.png",
  email: "vermaansh30122005@gmail.com",
  location: "somewhere on the internet ☁",
}; 

export const facts = [
  { label: "based in", value: "India 📍" },
  { label: "coffee/day", value: "3 cups ☕" },
  { label: "currently", value: "learning 3D ✦" },
  { label: "loves", value: "tiny details ♡" },
];

export const bio = [
 "I’m Ansh, an IT student and freelance developer who thinks the internet should feel a little more handmade. I like taking ideas from my sketchbook into the browser and building things people can actually use, from a saree storefront for Vastramaya to mood check-ins for Saathi, a wellness app I’m building with friends.",
  "Frontend is where I play with ideas, backend is where I make them work, and design is why I’m still nudging things a few pixels at 2 a.m.",
];

export const skills = [
  { name: "Frontend Development", note: "React, Vite, Tailwind" },
  { name: "Backend Development", note: "APIs & databases" },
  { name: "React", note: "hooks all day" },
  { name: "JavaScript", note: "and TypeScript ♡" },
  { name: "Node.js", note: "servers & scripts" },
  { name: "UI/UX", note: "pixel fiddling" },
  { name: "Creative Development", note: "the fun stuff ✦" },
];

export const projects = [
  {
    id: "vastramaya",
    title: "Vastramaya",
    category: "E-commerce",
    color: "butter",
    description:
      "A modern saree marketplace bringing traditional weaves online with a premium shopping experience.",
    image: {
      src: "/projects/vastramaya.png",
      alt: "Vastramaya storefront with a floral saree and four collection tiles",
      width: 1021,
      height: 1003,
      crop: { left: 45, top: 258, width: 938, height: 442 },
    },
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Cloudinary"],
    liveUrl: "https://vastramaya.co.in/",
    secondary: {
      label: "GitHub",
      icon: "github",
      href: "https://github.com/DateOnVybe/Vastra.git",
    },
  },
  {
    id: "saathi",
    title: "Saathi",
    category: "Wellness platform",
    color: "lilac",
    description:
      "Your AI-powered companion for better mental health. Track your mood, understand yourself and grow daily.",
    image: {
      src: "/projects/saathi.png",
      alt: "Saathi onboarding screen titled Your Mind Matters",
      width: 977,
      height: 897,
      crop: { left: 47, top: 247, width: 892, height: 421 },
    },
    tags: ["React", "TensorFlow", "Tailwind CSS", "AI/ML", "Vite"],
    liveUrl: "https://saathi-wellness-hub.vercel.app/",
    secondary: {
      label: "GitHub",
      icon: "github",
      href: "https://github.com/AshXAnonymous/Saathi-WellnessHub",
    },
  },
  {
    id: "rashtra-bharti",
    title: "Rashtra Bharti Public Inter College",
    category: "Web development internship",
    color: "sky",
    description:
      "I rebuilt the school’s website during my June–July 2026 internship, improving accessibility and mobile responsiveness for 50+ monthly visitors.",
    image: {
      src: "/projects/rashtra-bharti.png",
      alt: "School homepage showing the Rashtra Bharti campus and admissions links",
      width: 1902,
      height: 1095,
      enhance: true,
    },
    tags: ["HTML", "CSS", "JavaScript", "Google Maps embed"],
    liveUrl: "https://www.rashtrabhartipublicintercollege.com/",
    secondary: {
      label: "GitHub",
      icon: "github",
      href: "https://github.com/AshXAnonymous/RashtraBharti",
    },
  },
];

export const experience = [
  {
    date: "2024-12",
    title: "Hello, world!",
    description:
      "I ran my first program, saw “Hello World” on the screen, and wanted to see what else I could make.",
    doodle: "laptop",
  },
  {
    date: "2025-01",
    title: "My first web pages",
    description:
      "I turned a blank file into my first interactive web pages with HTML, CSS, and JavaScript.",
    doodle: "note",
  },
  {
    date: "2025-06",
    title: "Beyond the browser",
    description:
      "I started learning how backends work and how to deploy a site so other people could use it.",
  },
  {
    date: "2025-08",
    title: "Building at hackathons",
    description: "I started competing in hackathons and placed in the top 10 several times.",
    doodle: "trophy",
  },
  {
    date: "2025-11",
    title: "My first freelance project",
    description:
      "I took on my first client project and turned someone else’s idea into a working website.",
  },
  {
    date: "2026-02",
    title: "Started Tantra Developers",
    description: "I formed and led a six-person team to take on real client projects together.",
  },
  {
    date: "2026-06",
    title: "My first internship and a new community",
    description:
      "I spent a month as a web development intern at Rashtra Bharti Public Inter College and was selected as a GeeksforGeeks Campus Ambassador.",
  },
  {
    date: "2026-08",
    title: "My first e-commerce client",
    description:
      "I built Vastramaya’s online saree storefront so customers could browse the collection at ",
    link: { href: "https://vastramaya.co.in", label: "vastramaya.co.in" },
  },
  {
    date: "2026-10",
    title: "My DSA journey begins",
    description:
      "I started practising data structures and algorithms in Java and discovered I enjoy breaking tricky problems into steps I can solve.",
    doodle: "tree",
  },
  {
    date: "2026-11",
    title: "Joined FreshMXN Labs",
    description:
      "I joined FreshMXN Labs as a technical support and campus ambassador intern, combining hands-on support with student outreach.",
  },
];

export const services = [
  {
    index: "01",
    title: "Make it pretty",
    icon: "✿",
    tint: "lilac",
    subtitle: "UI/UX and visual design",
    crop: { left: 84, top: 377, width: 361, height: 298 },
    details: ["UI/UX design", "wireframes and prototypes", "visual design"],
    backDoodle: "pen",
  },
  {
    index: "02",
    title: "Build it",
    icon: "✦",
    tint: "peach",
    subtitle: "Websites and web apps",
    crop: { left: 504, top: 377, width: 354, height: 296 },
    details: ["Responsive websites", "React apps", "API and backend integration"],
    backDoodle: "code",
  },
  {
    index: "03",
    title: "Make it move",
    icon: "☁",
    tint: "sky",
    subtitle: "Animation and interactions",
    image: "/services/make-it-move.jpg",
    details: ["Scroll reveals", "page transitions", "micro-interactions"],
    backDoodle: "paperPlane",
  },
  {
    index: "04",
    title: "Make it yours",
    icon: "♡",
    tint: "mint",
    subtitle: "Custom tools and workflows",
    crop: { left: 1326, top: 377, width: 366, height: 296 },
    details: ["Custom dashboards", "admin panels", "tailored workflows"],
    backDoodle: "branch",
  },
];

export const socials = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "✉" },
  {
    label: "LinkedIn",
    value: "/in/ansh-verma-9a54893b7",
    href: "https://www.linkedin.com/in/ansh-verma-9a54893b7",
    icon: "in",
  },
  { label: "GitHub", value: "@AshXAnonymous", href: "https://github.com/AshXAnonymous", icon: "★" },
  {
    label: "Instagram",
    value: "@ansh.verma_30",
    href: "https://www.instagram.com/ansh.verma_30/",
    icon: "◎",
  },
];

export const compliments = [
  "you're doing great! ✦",
  "one step at a time ☁",
  "you found a secret! ♡",
  "keep creating cool things ✿",
  "your ideas are worth building ★",
  "go drink some water, genius ☺",
  "small progress is still progress ✎",
];

export const sections = [
  { id: "about", label: "about me ✿" },
  { id: "work", label: "my little universe ✦" },
  { id: "milestones", label: "My Milestones" },
  { id: "progress", label: "progress" },
  { id: "contact", label: "say hello! ☁" },
];

export const moods = [
  { id: "strawberry", label: "🌸 Strawberry" },
  { id: "sky", label: "☁ Sky" },
  { id: "mint", label: "🌿 Mint" },
  { id: "lavender", label: "🌙 Lavender" },
];
