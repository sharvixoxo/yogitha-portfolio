/**
 * Default editable data for Yogitha's 16-bit Retro Platformer Portfolio.
 * Everything here is persisted in localStorage once edited in Edit Mode,
 * and can be restored anytime with "Reset to Defaults".
 */
window.DEFAULT_PORTFOLIO_DATA = {
  identity: {
    name: "Yogitha",
    heroTitle: "YOGITHA'S PORTFOLIO",
    heroSubtitle: "BCA · AI & Machine Learning",
    heroTagline: "[Your One-Line Tagline Here — e.g. Building smart ML experiments & sleek web experiences]",
    customMascotId: "", // IndexedDB key when a custom PNG/GIF is uploaded
    customMascotName: ""
  },
  about: {
    heading: "About Me",
    paragraphs: [
      "[Your Bio Here — e.g. Hey! I'm Yogitha, a BCA student specializing in Artificial Intelligence & Machine Learning.]",
      "[Second Paragraph — share what excites you about ML, web dev, hackathons, or the kinds of internships/projects you're looking for.]"
    ],
    skills: [
      { id: "sk-1", label: "Python", category: "Languages" },
      { id: "sk-2", label: "JavaScript", category: "Languages" },
      { id: "sk-3", label: "SQL", category: "Languages" },
      { id: "sk-4", label: "NumPy & Pandas", category: "AI/ML" },
      { id: "sk-5", label: "Scikit-Learn", category: "AI/ML" },
      { id: "sk-6", label: "TensorFlow Basics", category: "AI/ML" },
      { id: "sk-7", label: "React & Tailwind", category: "Tools" },
      { id: "sk-8", label: "Git & GitHub", category: "Tools" }
    ],
    links: {
      github: "https://github.com/your-username",
      linkedin: "https://linkedin.com/in/your-username",
      email: "yogitha.dev@example.com"
    },
    resumeFileId: "",
    resumeFileName: ""
  },
  projects: [
    {
      id: "proj-1",
      title: "[Your Project Title #1]",
      description: "[Short 1–2 sentence summary of what this AI/ML or web project does and the problem it solves.]",
      tags: ["Python", "Scikit-Learn", "React"],
      githubUrl: "https://github.com/your-username/project-1",
      liveUrl: "https://example.com/project-1",
      thumbnailId: "",
      thumbnailName: "",
      accent: "#a855f7"
    },
    {
      id: "proj-2",
      title: "[Your Project Title #2]",
      description: "[Describe your model, dataset, or frontend build here — swap in real metrics if you have them.]",
      tags: ["TensorFlow", "NLP", "UI/UX"],
      githubUrl: "https://github.com/your-username/project-2",
      liveUrl: "",
      thumbnailId: "",
      thumbnailName: "",
      accent: "#22d3ee"
    },
    {
      id: "proj-3",
      title: "[Your Project Title #3]",
      description: "[Add a hackathon prototype, mini-project, or web app. Toggle Edit Mode to upload a screenshot.]",
      tags: ["JavaScript", "Tailwind CSS", "API"],
      githubUrl: "https://github.com/your-username/project-3",
      liveUrl: "https://example.com/project-3",
      thumbnailId: "",
      thumbnailName: "",
      accent: "#f472b6"
    }
  ],
  certificates: [
    {
      id: "cert-1",
      title: "[Certificate Title — e.g. Machine Learning Foundations]",
      issuer: "[Issuer Name]",
      year: "2026",
      credentialUrl: "https://example.com/verify/cert-1",
      fileId: "",
      fileName: ""
    },
    {
      id: "cert-2",
      title: "[Certificate Title — e.g. Python for Data Science]",
      issuer: "[Issuer Name]",
      year: "2025",
      credentialUrl: "",
      fileId: "",
      fileName: ""
    }
  ],
  experience: [
    {
      id: "exp-1",
      role: "[Role Title — e.g. AI/ML Club Core Member]",
      company: "[Organization / Hackathon / College]",
      duration: "2025 — Present",
      highlights: [
        "[Key contribution or achievement #1]",
        "[Key contribution or achievement #2]"
      ]
    },
    {
      id: "exp-2",
      role: "[Hackathon / Internship / Academic Project]",
      company: "[Event or Company Name]",
      duration: "2024",
      highlights: [
        "[What you built, the tools you used, or the outcome]"
      ]
    }
  ],
  contact: {
    intro: "[Your Contact Message — e.g. I'm open to AI/ML internships, collaborations, and interesting side projects. Say hi!]",
    email: "yogitha.dev@example.com",
    github: "https://github.com/your-username",
    linkedin: "https://linkedin.com/in/your-username"
  }
};
