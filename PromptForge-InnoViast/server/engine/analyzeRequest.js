const BUILD_ACTIONS = [
  "build",
  "create",
  "develop",
  "design",
  "implement",
  "make",
  "code",
];

const EXPLANATION_ACTIONS = [
  "explain",
  "teach",
  "describe",
  "summarize",
  "compare",
  "define",
  "understand",
];

const ANALYSIS_ACTIONS = [
  "analyze",
  "analyse",
  "visualize",
  "visualise",
  "dashboard",
  "insights",
  "forecast",
  "predict",
];

const WRITING_ACTIONS = [
  "write",
  "rewrite",
  "draft",
  "post",
  "caption",
  "article",
  "email",
  "resume",
  "cv",
];

const DOMAIN_KEYWORDS = {
  web_development: [
    "website",
    "web app",
    "web application",
    "react",
    "vue",
    "angular",
    "html",
    "css",
    "frontend",
    "front-end",
    "backend",
    "full stack",
    "portfolio",
    "landing page",
  ],

  data_analysis: [
    "data analysis",
    "analytics",
    "dashboard",
    "power bi",
    "tableau",
    "excel",
    "pandas",
    "dataset",
    "kpi",
    "visualization",
    "eda",
    "sql analysis",
  ],

  machine_learning: [
    "machine learning",
    "deep learning",
    "classification",
    "regression",
    "prediction model",
    "neural network",
    "cnn",
    "random forest",
    "logistic regression",
    "training model",
    "tensorflow",
    "pytorch",
    "scikit-learn",
  ],

  software_development: [
    "application",
    "software",
    "python script",
    "java program",
    "api",
    "automation",
    "chatbot",
    "desktop app",
    "mobile app",
    "node.js",
    "express",
    "database",
  ],

  content_writing: [
    "linkedin post",
    "blog",
    "article",
    "email",
    "cover letter",
    "resume",
    "cv",
    "caption",
    "description",
    "rewrite",
    "proofread",
  ],

  marketing: [
    "marketing",
    "campaign",
    "advertisement",
    "ad copy",
    "brand",
    "audience",
    "seo",
    "social media strategy",
    "promotion",
    "sales copy",
  ],

  education: [
    "explain",
    "teach",
    "lesson",
    "tutorial",
    "beginner guide",
    "study",
    "learn",
    "notes",
    "quiz",
    "curriculum",
  ],
};

const TECHNOLOGY_KEYWORDS = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express",
  "Python",
  "Django",
  "Flask",
  "FastAPI",
  "Java",
  "C++",
  "C#",
  ".NET",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Bootstrap",
  "SQL",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Power BI",
  "Tableau",
  "Excel",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "TensorFlow",
  "PyTorch",
  "Streamlit",
  "Ollama",
];

function containsKeyword(text, keyword) {
  return text.includes(keyword.toLowerCase());
}

function detectIntent(normalizedPrompt) {
  if (
    BUILD_ACTIONS.some((action) =>
      containsKeyword(normalizedPrompt, action)
    )
  ) {
    return {
      id: "build",
      label: "Build or Create",
      expectedAction:
        "Produce the actual deliverable requested by the user.",
    };
  }

  if (
    ANALYSIS_ACTIONS.some((action) =>
      containsKeyword(normalizedPrompt, action)
    )
  ) {
    return {
      id: "analyze",
      label: "Analyze",
      expectedAction:
        "Perform the requested analysis and present relevant findings.",
    };
  }

  if (
    WRITING_ACTIONS.some((action) =>
      containsKeyword(normalizedPrompt, action)
    )
  ) {
    return {
      id: "write",
      label: "Write",
      expectedAction:
        "Produce complete written content matching the user's request.",
    };
  }

  if (
    EXPLANATION_ACTIONS.some((action) =>
      containsKeyword(normalizedPrompt, action)
    )
  ) {
    return {
      id: "explain",
      label: "Explain or Teach",
      expectedAction:
        "Provide a clear explanation appropriate to the user's request.",
    };
  }

  return {
    id: "general",
    label: "General Request",
    expectedAction:
      "Produce the deliverable directly requested by the user.",
  };
}

function detectDomain(normalizedPrompt) {
  const scores = Object.entries(DOMAIN_KEYWORDS).map(
    ([domainId, keywords]) => {
      const score = keywords.reduce((total, keyword) => {
        return containsKeyword(normalizedPrompt, keyword)
          ? total + 1
          : total;
      }, 0);

      return {
        domainId,
        score,
      };
    }
  );

  scores.sort((first, second) => second.score - first.score);

  if (scores[0].score === 0) {
    return {
      id: "general",
      confidence: 0.4,
    };
  }

  const highestScore = scores[0].score;
  const secondHighestScore = scores[1]?.score || 0;

  const confidence = Math.min(
    0.98,
    0.62 +
      highestScore * 0.08 -
      secondHighestScore * 0.03
  );

  return {
    id: scores[0].domainId,
    confidence: Number(confidence.toFixed(2)),
  };
}

function detectTechnologies(userPrompt) {
  const normalizedPrompt = userPrompt.toLowerCase();

  const detectedTechnologies = TECHNOLOGY_KEYWORDS.filter(
    (technology) =>
      normalizedPrompt.includes(technology.toLowerCase())
  );

  return [...new Set(detectedTechnologies)];
}

function detectMissingInformation({
  userPrompt,
  domainId,
  technologies,
}) {
  const missing = [];
  const normalizedPrompt = userPrompt.toLowerCase();

  const audienceKeywords = [
    "beginner",
    "professional",
    "expert",
    "student",
    "audience",
    "customer",
    "client",
    "manager",
    "stakeholder",
  ];

  const outputKeywords = [
    "format",
    "file",
    "code",
    "report",
    "post",
    "script",
    "dashboard",
    "presentation",
    "document",
    "website",
    "application",
  ];

  const hasAudienceInformation = audienceKeywords.some(
    (keyword) => normalizedPrompt.includes(keyword)
  );

  const hasOutputInformation = outputKeywords.some(
    (keyword) => normalizedPrompt.includes(keyword)
  );

  if (!hasAudienceInformation) {
    missing.push("Target audience or experience level");
  }

  if (
    ["web_development", "software_development"].includes(
      domainId
    ) &&
    technologies.length === 0
  ) {
    missing.push("Preferred technology or framework");
  }

  if (!hasOutputInformation) {
    missing.push("Preferred output format");
  }

  return missing;
}

function analyzeRequest(userPrompt) {
  const safeUserPrompt = String(userPrompt || "").trim();
  const normalizedPrompt = safeUserPrompt.toLowerCase();

  const intent = detectIntent(normalizedPrompt);
  const domain = detectDomain(normalizedPrompt);
  const technologies = detectTechnologies(safeUserPrompt);

  const missingInformation = detectMissingInformation({
    userPrompt: safeUserPrompt,
    domainId: domain.id,
    technologies,
  });

  return {
    intent,
    domain,
    technologies,
    missingInformation,
    originalLength: safeUserPrompt.length,
  };
}

module.exports = {
  analyzeRequest,
};