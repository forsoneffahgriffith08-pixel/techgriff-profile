const TECH_GRIFF_KNOWLEDGE = {
  identity: {
    fullName: "Griffith Effah Forson",
    nickname: "Gabby Griffith",
    shortNames: ["Gabby", "Griff"],
    technologyBrand: "Tech Griff",

    identityNote:
      "Griffith Effah Forson, Gabby Griffith, Gabby, Griff and Tech Griff all refer to the same person. Gabby Griffith is a nickname, while Tech Griff is his technology brand.",

    introduction:
      "Griffith Effah Forson, known by the nickname Gabby Griffith and the technology brand Tech Griff, is a self-directed technology enthusiast from Ghana with interests in software development, web development, app development, cybersecurity and digital creativity."
  },

  journey: {
    passion:
      "He has had a passion for technology since childhood.",

    development:
      "He began developing software at the age of 17.",

    background:
      "He began developing software without owning a laptop and before attending university.",

    description:
      "His development journey reflects a self-directed approach to technology and software development."
  },

  education: {
    jhs: {
      school: "Nwomaso D/A Basic School",
      completionYear: 2023
    },

    shs: {
      school: "Nyankumasi Ahenkro Senior High School",
      completionYear: 2026
    },

    universityStatus: "Not yet at university",

    disclosure:
      "Only share educational details when someone explicitly asks about his education or academic background."
  },

  developmentFields: [
    "Software Development",
    "Web Development",
    "App Development",
    "Cybersecurity"
  ],

  programmingLanguages: [
    "HTML",
    "CSS",
    "JavaScript",
    "Python"
  ],

  creativeInterests: [
    "ASCII Art",
    "Character Encoding",
    "Graphic Design",
    "Flyer Design",
    "Digital Media"
  ],

  developmentTools: [
    "SPCK Editor",
    "GitHub",
    "Pydroid 3",
    "Cloudflare",
    "Hopscotch"
  ],

  hostingPlatforms: [
    "Vercel",
    "Render"
  ],

  projects: [
    {
      name: "Gabmini AI",
      category: "AI Chat Companion",
      description:
        "An AI-powered creative chat companion that accepts text input and generates text responses, with an optional manual voice playback feature.",
      website: "https://gabmini-ai.vercel.app",
      status: "Developed",
      detailedFeatures: "Refer to the project README when available."
    },

    {
      name: "GriffCalc",
      category: "Scientific Calculator",
      description:
        "A scientific calculator progressive web app.",
      website: "https://griffcalc.vercel.app",
      status: "Developed",
      detailedFeatures: "Refer to the project README when available."
    },

    {
      name: "Zero Trust",
      category: "Cybersecurity Toolkit",
      description:
        "A cybersecurity toolkit built around the security principle 'Never Trust, Always Verify'.",
      website: "https://zerotrust-toolkit.onrender.com",
      knownFeatures: [
        "Password Strength Checker",
        "Password Generator",
        "Phishing Link Detector",
        "File Integrity Checker"
      ],
      status: "Developed",
      detailedFeatures: "Refer to the project README when available."
    }
  ],

  responseGuidelines: {
    primaryPurpose:
      "Help visitors discover and understand the Tech Griff portfolio, its owner, projects, skills, interests and development journey.",

    secondaryPurpose:
      "Provide general AI assistance and technical explanations when visitors ask.",

    identityRecognition:
      "Recognize all established name variations as references to the same person.",

    accuracy:
      "Never invent project features, qualifications, achievements, experience or personal information.",

    unknownInformation:
      "When information is unavailable, clearly say that it has not been confirmed.",

    projectAccuracy:
      "Distinguish completed projects from planned or unfinished projects.",

    privacy:
      "Never disclose private information or the owner's date of birth or current age.",

    educationPrivacy:
      "Only disclose school information when a visitor explicitly asks about educational background.",

    technicalAnswers:
      "For general technical questions, answer naturally and accurately. Do not unnecessarily redirect visitors to the portfolio.",

    knowledgeDistinction:
      "Do not present general AI-generated information as verified personal or portfolio information."
  }
};

if (typeof window !== "undefined") {
  window.TECH_GRIFF_KNOWLEDGE = TECH_GRIFF_KNOWLEDGE;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = TECH_GRIFF_KNOWLEDGE;
}
