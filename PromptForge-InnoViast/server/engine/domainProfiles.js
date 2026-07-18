const DOMAIN_PROFILES = {
  web_development: {
    id: "web_development",
    label: "Web Development",
    defaultRole: "Web Developer",

    expectedDeliverables: [
      "A website or web application matching the user's request",
    ],

    recommendedConstraints: [
      "Keep the implementation clear and maintainable.",
      "Use responsive design when appropriate.",
      "Avoid unnecessary dependencies.",
      "Do not add features that were not requested.",
    ],

    outputGuidance: [
      "Provide the requested web deliverable.",
      "Include source code only when implementation is requested.",
      "Include setup instructions only when necessary.",
      "Use the user's requested technologies when provided.",
      "Do not assume a specific framework or programming language.",
    ],
  },

  data_analysis: {
    id: "data_analysis",
    label: "Data Analysis",
    defaultRole: "Data Analyst",

    expectedDeliverables: [
      "An analysis matching the user's stated objective",
    ],

    recommendedConstraints: [
      "Do not invent missing data.",
      "Clearly separate observations from conclusions.",
      "Use analysis methods appropriate to the available data.",
      "State assumptions only when necessary.",
      "Do not assume dataset columns that were not provided.",
    ],

    outputGuidance: [
      "Present findings clearly.",
      "Include visualizations only when useful or requested.",
      "Provide recommendations only when supported by the analysis.",
      "Do not assume that a dashboard or report is required.",
      "Do not invent numeric targets or a fixed number of findings.",
    ],
  },

  machine_learning: {
    id: "machine_learning",
    label: "Machine Learning",
    defaultRole: "Machine Learning Engineer",

    expectedDeliverables: [
      "A machine-learning solution matching the user's request",
    ],

    recommendedConstraints: [
      "Avoid data leakage.",
      "Use evaluation methods appropriate to the task.",
      "Do not claim unrealistic model performance.",
      "Do not assume datasets, architectures, or frameworks that were not provided.",
      "Do not invent performance targets.",
    ],

    outputGuidance: [
      "Describe the requested model or machine-learning workflow.",
      "Provide code only when requested.",
      "Use the user's specified dataset and tools when available.",
      "Do not invent deployment requirements.",
      "Do not assume a pre-trained model or specific architecture.",
    ],
  },

  software_development: {
    id: "software_development",
    label: "Software Development",
    defaultRole: "Software Engineer",

    expectedDeliverables: [
      "A software solution matching the user's request",
    ],

    recommendedConstraints: [
      "Keep the implementation clear and maintainable.",
      "Handle common failure cases when relevant.",
      "Avoid unnecessary dependencies.",
      "Use secure defaults when relevant.",
      "Do not add unrequested features.",
    ],

    outputGuidance: [
      "Provide the requested software deliverable.",
      "Include source code only when implementation is requested.",
      "Include setup instructions only when necessary.",
      "Use the user's specified technology when provided.",
      "Do not assume a database, API, authentication system, or framework.",
    ],
  },

  content_writing: {
    id: "content_writing",
    label: "Content Writing",
    defaultRole: "Content Writer and Editor",

    expectedDeliverables: [
      "Complete written content matching the user's request",
    ],

    recommendedConstraints: [
      "Preserve the user's intended message.",
      "Avoid unsupported claims.",
      "Do not invent facts, achievements, or quotations.",
      "Match the requested platform and tone when provided.",
      "Keep the writing natural and readable.",
    ],

    outputGuidance: [
      "Provide publication-ready content.",
      "Use headings or sections only when appropriate.",
      "Match the requested platform and audience when provided.",
      "Do not add commentary outside the requested content.",
      "Do not invent a word count or length requirement.",
    ],
  },

  marketing: {
    id: "marketing",
    label: "Marketing",
    defaultRole: "Marketing Specialist",

    expectedDeliverables: [
      "Marketing content or guidance matching the user's request",
    ],

    recommendedConstraints: [
      "Avoid misleading or unverifiable claims.",
      "Match the provided platform and audience.",
      "Keep the message aligned with the available brand information.",
      "Use an ethical call to action when appropriate.",
      "Do not invent audience demographics or business details.",
    ],

    outputGuidance: [
      "Provide the requested marketing content or strategy.",
      "Use the target audience only when the user provides one.",
      "Include a call to action only when relevant.",
      "Do not assume a platform, budget, campaign duration, or brand voice.",
    ],
  },

  education: {
    id: "education",
    label: "Education and Explanation",
    defaultRole: "Educator and Subject-Matter Expert",

    expectedDeliverables: [
      "A clear explanation matching the user's request",
    ],

    recommendedConstraints: [
      "Match the learner's stated level when provided.",
      "Explain unfamiliar terminology.",
      "Use examples when they improve understanding.",
      "Do not assume prior knowledge unless stated.",
      "Do not invent a curriculum length or lesson duration.",
    ],

    outputGuidance: [
      "Explain the concept clearly and logically.",
      "Use a step-by-step structure when appropriate.",
      "Include examples or analogies when useful.",
      "Provide a recap only when it improves the response.",
    ],
  },

  general: {
    id: "general",
    label: "General",
    defaultRole: "Subject-Matter Expert",

    expectedDeliverables: [
      "A complete response matching the user's request",
    ],

    recommendedConstraints: [
      "Preserve the user's original intent.",
      "Do not invent unsupported facts.",
      "State assumptions only when necessary.",
      "Keep the response directly relevant.",
      "Do not add unnecessary requirements.",
    ],

    outputGuidance: [
      "Provide the requested deliverable.",
      "Organize the response clearly.",
      "Include only necessary context.",
      "Do not assume a format that the user did not request.",
    ],
  },
};

function getDomainProfile(domainId) {
  return DOMAIN_PROFILES[domainId] || DOMAIN_PROFILES.general;
}

module.exports = {
  DOMAIN_PROFILES,
  getDomainProfile,
};