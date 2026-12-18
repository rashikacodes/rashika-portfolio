export const STRIVER_PROFILE_URL = "";

export const personalInfo = {
  brand: "rashika.dev",
  branch: "main",
  terminalPrompt: "rashika@portfolio:~$ whoami",
  name: "Rashika Shah",
  shinyBadge: "Full-Stack & ML Developer",
  roles: [
    "Full-Stack Developer",
    "Backend Developer",
    "ML Enthusiast",
    "DSA Problem Solver",
  ],
  oneLiner:
    "Third-year B.Tech CSE student at KIIT building full-stack and AI-powered products.",
  aboutBio:
    "Third-year B.Tech Computer Science Engineering student at KIIT (CGPA: 9.62) with hands-on full-stack development experience and applied knowledge of Machine Learning, Deep Learning and NLP. Proficient in Java, JavaScript, TypeScript and Python with a strong foundation in DSA and object-oriented design. Solved 250+ problems on LeetCode; selected for JPMorgan Chase Code for Good Hackathon 2026.",

  quickStats: [
    { label: "CGPA", numericValue: 9.62, decimals: 2, suffix: "" },
    { label: "LeetCode problems", numericValue: 250, decimals: 0, suffix: "+" },
    { label: "Production projects", numericValue: 2, decimals: 0, suffix: "" },
    { label: "Hackathon", textValue: "JPMorgan Code for Good 2026" },
  ],

  education: {
    institution: "Kalinga Institute of Industrial Technology (KIIT)",
    location: "Bhubaneswar, Odisha",
    degree: "B.Tech in Computer Science Engineering",
    cgpa: "9.62",
    maxCgpa: "10.0",
    duration: "August 2024 – May 2028",
    campusInvolvement: [
      { org: "KIIT Sathi", role: "Web Developer" },
      { org: "eLabs", role: "Java Domain" },
    ],
  },

  leetcodeStats: {
    username: "rashika_codes",
    url: "https://leetcode.com/rashika_codes",
    problemsSolved: 250,
    suffix: "+",
    primaryLanguage: "Java",
  },

  githubStats: {
    username: "rashikacodes",
    url: "https://github.com/rashikacodes",
    featuredRepos: ["MAARG", "PulstriX"],
  },

  striverUrl: STRIVER_PROFILE_URL,

  socials: {
    github: {
      name: "GitHub",
      url: "https://github.com/rashikacodes",
      handle: "rashikacodes",
    },
    linkedin: {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/rashika-shah-659451343/",
      handle: "rashika-shah-659451343",
    },
    leetcode: {
      name: "LeetCode",
      url: "https://leetcode.com/rashika_codes",
      handle: "rashika_codes",
    },
    email: {
      name: "Email",
      url: "mailto:rashikashah0310@gmail.com",
      address: "rashikashah0310@gmail.com",
    },
  },

  contact: {
    email: "rashikashah0310@gmail.com",
    location: "Bhubaneswar, Odisha",
    availability: "Open to SWE / Backend / Full-Stack & ML Internships",
    emailjs: {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
    },
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || "",
  },

  resume: {
    fileUrl: "/resume.pdf",
    fileName: "Rashika_Shah_Resume.pdf",
  },
};
