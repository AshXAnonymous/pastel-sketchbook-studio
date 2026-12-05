export const profile = {
  
  name: "ANSH VERMA",
  greeting: "Hey! I'm Ansh 👋",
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
    role: "Creative Frontend Developer",
    company: "Studio Pastel",
    date: "2024 — now",
    description: "Building playful marketing sites and interactive product pages for small brands.",
  },
  {
    role: "Full-Stack Developer",
    company: "Bubblewrap Labs",
    date: "2023 — 2024",
    description: "Shipped dashboards, APIs and a design system used across four products.",
  },
  {
    role: "Frontend Intern",
    company: "Tiny Tools Co.",
    date: "2022 — 2023",
    description: "Learned a lot, broke a little, fixed it, then documented all of it.",
  },
  {
    role: "Started drawing on computers",
    company: "My bedroom",
    date: "2020",
    description: "One HTML file, way too many colours, and absolutely no regrets.",
  },
];

export const services = [
  {
    index: "01",
    title: "MAKE IT PRETTY",
    icon: "✿",
    description: "UI/UX and visual design that feels considered, warm and easy to use.",
  },
  {
    index: "02",
    title: "BUILD IT",
    icon: "✦",
    description: "Modern website and application development, fast and maintainable.",
  },
  {
    index: "03",
    title: "MAKE IT MOVE",
    icon: "☁",
    description: "Interactive animations and creative frontend experiences with real polish.",
  },
  {
    index: "04",
    title: "MAKE IT YOURS",
    icon: "♡",
    description: "Custom digital solutions shaped around how you actually work.",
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
