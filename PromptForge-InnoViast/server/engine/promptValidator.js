const REQUIRED_FIELDS = [
  "role",
  "task",
  "context",
  "constraints",
  "examples",
  "outputFormat",
  "tone",
  "successCriteria",
  "negativeInstructions",
];

const GENERIC_TASK_PATTERNS = [
  /produce the requested deliverable/i,
  /complete the requested task/i,
  /perform the requested task/i,
  /produce the requested working solution/i,
  /produce the requested working website/i,
  /create the requested solution/i,
  /provide the requested output/i,
];

const STRICT_VALIDATION_DOMAINS = [
  "machine_learning",
  "artificial_intelligence",
  "data_science",
  "data_analysis",
  "software_development",
  "web_development",
  "mobile_development",
  "cybersecurity",
];

const PLAN_ONLY_PATTERNS = [
  /\bprovide (a|an) plan\b/i,
  /\bcreate (a|an) plan\b/i,
  /\bwrite (a|an) guide\b/i,
  /\bprovide (a|an) guide\b/i,
  /\bcreate (a|an) roadmap\b/i,
  /\bprovide (a|an) roadmap\b/i,
  /\bwrite (a|an) tutorial\b/i,
  /\bprovide (a|an) tutorial\b/i,
  /\bcreate (a|an) outline\b/i,
  /\bprovide (a|an) outline\b/i,
];

const BUILD_ACTION_PATTERN =
  /\b(build|create|develop|design|implement|make|code)\b/i;

const NUMERIC_PATTERN =
  /\b\d+(?:\.\d+)?(?:\s?%|\s?percent|\s?pages?|\s?words?|\s?days?|\s?weeks?|\s?months?|\s?factors?|\s?items?|\s?examples?|\s?records?)?\b/gi;

const INVENTED_SPECIFIC_PATTERNS = [
  /\bcifar-?10\b/i,
  /\bimagenet\b/i,
  /\bresnet\b/i,
  /\binception\b/i,
  /\bvgg-?\d*\b/i,
  /\bbootstrap\b/i,
  /\btailwind\b/i,
  /\bwcag\b/i,
  /\bhipaa\b/i,
  /\bgdpr\b/i,
  /\biso\s?\d+/i,
];

const OUTPUT_CATEGORIES = {
  web: [
    "website",
    "web app",
    "web application",
    "html",
    "css",
    "javascript",
    "frontend",
    "front-end",
    "landing page",
    "portfolio",
  ],

  python: [
    "python script",
    "python file",
    ".py",
    "jupyter notebook",
    "notebook",
  ],

  power_bi: [
    "power bi",
    "pbix",
  ],

  dashboard: [
    "dashboard",
  ],

  report: [
    "report",
    "document",
    "pdf",
  ],

  writing: [
    "article",
    "blog",
    "linkedin post",
    "caption",
    "email",
    "cover letter",
    "resume",
    "cv",
  ],

  machine_learning: [
    "machine learning model",
    "cnn",
    "neural network",
    "classification model",
    "regression model",
    "prediction model",
  ],

  api: [
    "api",
    "endpoint",
    "rest api",
  ],
};

function normalizeText(value) {
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }

        if (typeof item === "object" && item !== null) {
          return Object.values(item).join(" ");
        }

        return String(item ?? "");
      })
      .join(" ")
      .toLowerCase();
  }

  if (typeof value === "object" && value !== null) {
    return Object.values(value)
      .join(" ")
      .toLowerCase();
  }

  return String(value ?? "").toLowerCase();
}

function sectionHasContent(value) {
  if (Array.isArray(value)) {
    return value.some((item) => {
      if (typeof item === "string") {
        return item.trim().length > 0;
      }

      if (typeof item === "object" && item !== null) {
        return Object.values(item).some(
          (fieldValue) =>
            String(fieldValue ?? "").trim().length > 0
        );
      }

      return String(item ?? "").trim().length > 0;
    });
  }

  if (typeof value === "object" && value !== null) {
    return Object.values(value).some(
      (item) => String(item ?? "").trim().length > 0
    );
  }

  return String(value ?? "").trim().length > 0;
}

function ensureArray(value) {
  if (Array.isArray(value)) {
    return value.filter((item) => sectionHasContent(item));
  }

  if (!sectionHasContent(value)) {
    return [];
  }

  return [String(value).trim()];
}

function sanitizePromptShape(promptData) {
  const safePrompt =
    promptData && typeof promptData === "object"
      ? promptData
      : {};

  safePrompt.role = String(safePrompt.role ?? "").trim();
  safePrompt.task = String(safePrompt.task ?? "").trim();
  safePrompt.context = String(safePrompt.context ?? "").trim();
  safePrompt.tone = String(safePrompt.tone ?? "").trim();

  safePrompt.constraints = ensureArray(
    safePrompt.constraints
  );

  safePrompt.examples = ensureArray(safePrompt.examples);

  safePrompt.outputFormat = ensureArray(
    safePrompt.outputFormat
  );

  safePrompt.successCriteria = ensureArray(
    safePrompt.successCriteria
  );

  safePrompt.negativeInstructions = ensureArray(
    safePrompt.negativeInstructions
  );

  return safePrompt;
}

function addFallbackExamples(promptData) {
  if (sectionHasContent(promptData.examples)) {
    return;
  }

  promptData.examples = [
    {
      title: "Expected Result",
      description:
        "Provide a result that directly follows the task, constraints, and requested output format.",
    },
  ];
}

function addFallbackNegativeInstructions(promptData) {
  if (sectionHasContent(promptData.negativeInstructions)) {
    return;
  }

  promptData.negativeInstructions = [
    "Do not invent facts, technologies, requirements, or background details that were not provided.",
    "Do not add unnecessary features or complexity.",
    "Do not contradict the task, constraints, or requested output format.",
  ];
}

function stabilizeTask(promptData, userPrompt) {
  const originalRequest = String(userPrompt || "")
    .trim()
    .replace(/[.!?]+$/, "");

  if (!originalRequest) {
    return;
  }

  const currentTask = String(promptData.task || "").trim();

  const isGeneric =
    !currentTask ||
    GENERIC_TASK_PATTERNS.some((pattern) =>
      pattern.test(currentTask)
    );

  if (isGeneric) {
    promptData.task = `${originalRequest}.`;
  }
}

function getFallbackTone(analysis) {
  const domain = analysis?.domain;

  if (
    domain === "education" ||
    domain === "general_explanation"
  ) {
    return "Clear, friendly, and beginner-friendly.";
  }

  if (
    domain === "professional_writing" ||
    domain === "business"
  ) {
    return "Professional, clear, and concise.";
  }

  if (
    domain === "software_development" ||
    domain === "web_development" ||
    domain === "machine_learning" ||
    domain === "data_science" ||
    domain === "data_analysis"
  ) {
    return "Clear, precise, and technically accurate.";
  }

  return "Clear, helpful, and appropriate for the intended audience.";
}

function getFallbackOutputFormat(analysis) {
  const intent = analysis?.intent;

  if (intent === "explain") {
    return [
      "Provide a short introduction.",
      "Explain the main concept in simple language.",
      "Include relevant real-world examples.",
      "End with a brief summary.",
    ];
  }

  if (intent === "build" || intent === "create") {
    return [
      "Present the response in clearly labeled sections.",
      "Include the requested final deliverable.",
      "Provide concise implementation guidance where relevant.",
    ];
  }

  if (intent === "analyze") {
    return [
      "Present the analysis using clear headings.",
      "Explain the main findings.",
      "Include supporting observations.",
      "End with a concise conclusion.",
    ];
  }

  return [
    "Use clearly labeled sections.",
    "Present the response in a logical order.",
    "Keep the final answer easy to read.",
  ];
}

function stabilizeCoreFields({
  promptData,
  analysis,
  userPrompt,
}) {
  const stabilizedPrompt = {
    ...promptData,
  };

  if (
    !stabilizedPrompt.tone ||
    !String(stabilizedPrompt.tone).trim()
  ) {
    stabilizedPrompt.tone =
      "Clear, professional, and appropriate for the intended audience.";
  }

  if (
    !Array.isArray(stabilizedPrompt.outputFormat) ||
    stabilizedPrompt.outputFormat.length === 0
  ) {
    stabilizedPrompt.outputFormat = [
      "Present the response in a clear and well-structured format.",
    ];
  }

  if (
    !Array.isArray(stabilizedPrompt.examples) ||
    stabilizedPrompt.examples.length === 0
  ) {
    stabilizedPrompt.examples = [
      {
        example:
          "Follow the requested tone, structure, and purpose without adding unsupported details.",
        explanation:
          "This example demonstrates the expected style rather than introducing new requirements.",
      },
    ];
  }

  if (
    !Array.isArray(
      stabilizedPrompt.negativeInstructions
    ) ||
    stabilizedPrompt.negativeInstructions.length === 0
  ) {
    stabilizedPrompt.negativeInstructions = [
      "Do not invent facts, achievements, technologies, or background details that were not provided.",
      "Do not add unnecessary complexity.",
      "Do not contradict the requested task, tone, or output format.",
    ];
  }

  return stabilizedPrompt;
}

function getMissingFields(promptData) {
  return REQUIRED_FIELDS.filter(
    (field) => !sectionHasContent(promptData[field])
  );
}

function detectIntentDrift({
  promptData,
  analysis,
  userPrompt,
}) {
  const taskText = normalizeText(promptData.task);
  const originalText = normalizeText(userPrompt);

  const originalIsBuildRequest =
    analysis?.intent?.id === "build" ||
    BUILD_ACTION_PATTERN.test(originalText);

  if (!originalIsBuildRequest) {
    return false;
  }

  return PLAN_ONLY_PATTERNS.some((pattern) =>
    pattern.test(taskText)
  );
}

function detectOutputCategory(text) {
  const normalized = normalizeText(text);

  const scores = Object.entries(OUTPUT_CATEGORIES).map(
    ([category, keywords]) => {
      const score = keywords.reduce((total, keyword) => {
        return normalized.includes(keyword)
          ? total + 1
          : total;
      }, 0);

      return {
        category,
        score,
      };
    }
  );

  scores.sort((first, second) => second.score - first.score);

  if (!scores[0] || scores[0].score === 0) {
    return null;
  }

  return scores[0].category;
}

function detectCodeContradiction(promptData) {
  const taskCategory = detectOutputCategory(
    promptData.task
  );

  const outputCategory = detectOutputCategory(
    promptData.outputFormat
  );

  if (!taskCategory || !outputCategory) {
    return false;
  }

  const compatiblePairs = [
    ["web", "web"],
    ["machine_learning", "python"],
    ["machine_learning", "machine_learning"],
    ["dashboard", "power_bi"],
    ["power_bi", "dashboard"],
    ["report", "dashboard"],
    ["dashboard", "report"],
    ["writing", "report"],
  ];

  const isCompatible = compatiblePairs.some(
    ([taskType, outputType]) =>
      taskCategory === taskType &&
      outputCategory === outputType
  );

  if (isCompatible) {
    return false;
  }

  const clearContradictions = [
    ["web", "python"],
    ["web", "power_bi"],
    ["web", "machine_learning"],
    ["writing", "python"],
    ["writing", "power_bi"],
    ["power_bi", "web"],
    ["machine_learning", "web"],
  ];

  return clearContradictions.some(
    ([taskType, outputType]) =>
      taskCategory === taskType &&
      outputCategory === outputType
  );
}

function extractNumericTokens(text) {
  const normalized = String(text || "").toLowerCase();
  const matches = normalized.match(NUMERIC_PATTERN) || [];

  return matches.map((item) =>
    item.replace(/\s+/g, " ").trim()
  );
}

function detectInventedNumbers({
  promptData,
  userPrompt,
}) {
  const originalNumbers = new Set(
    extractNumericTokens(userPrompt)
  );

  const generatedText = [
    promptData.task,
    promptData.context,
    promptData.constraints,
    promptData.examples,
    promptData.outputFormat,
    promptData.successCriteria,
    promptData.negativeInstructions,
  ]
    .map(normalizeText)
    .join(" ");

  const generatedNumbers =
    extractNumericTokens(generatedText);

  return generatedNumbers.some(
    (number) => !originalNumbers.has(number)
  );
}

function detectInventedSpecifics({
  promptData,
  userPrompt,
  analysis,
}) {
  if (
    !STRICT_VALIDATION_DOMAINS.includes(analysis?.domain)
  ) {
    return false;
  }

  const originalText = normalizeText(userPrompt);

  const generatedText = [
    promptData.role,
    promptData.task,
    promptData.context,
    promptData.constraints,
    promptData.examples,
    promptData.outputFormat,
    promptData.successCriteria,
    promptData.negativeInstructions,
  ]
    .map(normalizeText)
    .join(" ");

  const detectedTechnologies = Array.isArray(
    analysis?.technologies
  )
    ? analysis.technologies.map((item) =>
        item.toLowerCase()
      )
    : [];

  const hasInventedSpecificPattern =
    INVENTED_SPECIFIC_PATTERNS.some((pattern) => {
      const match = generatedText.match(pattern);

      if (!match) {
        return false;
      }

      const matchedText = match[0].toLowerCase();

      return (
        !originalText.includes(matchedText) &&
        !detectedTechnologies.some((technology) =>
          matchedText.includes(technology)
        )
      );
    });

  const hasInventedNumbers = detectInventedNumbers({
    promptData,
    userPrompt,
  });

  return (
    hasInventedSpecificPattern ||
    hasInventedNumbers
  );
}

function calculateQualityScore(issues) {
  let score = 100;

  score -= issues.missingFields.length * 13;

  if (issues.intentDrift) {
    score -= 20;
  }

  if (issues.codeContradiction) {
    score -= 20;
  }

  if (issues.inventedSpecifics) {
    score -= 13;
  }

  return Math.max(0, score);
}

function validatePrompt({
  promptData,
  analysis,
  userPrompt,
}) {
  const sanitizedPrompt = sanitizePromptShape(
    promptData
  );

  const stabilizedPrompt = stabilizeCoreFields({
    promptData: sanitizedPrompt,
    analysis,
    userPrompt,
  });

  const issues = {
    missingFields: getMissingFields(
      stabilizedPrompt
    ),

    intentDrift: detectIntentDrift({
      promptData: stabilizedPrompt,
      analysis,
      userPrompt,
    }),

    codeContradiction:
      detectCodeContradiction(stabilizedPrompt),

    inventedSpecifics: detectInventedSpecifics({
      promptData: stabilizedPrompt,
      userPrompt,
      analysis,
    }),
  };

  const qualityScore = calculateQualityScore(
    issues
  );

  const isValid =
    issues.missingFields.length === 0 &&
    !issues.intentDrift &&
    !issues.codeContradiction &&
    !issues.inventedSpecifics;

  return {
    isValid,
    requiresRepair: !isValid,
    issues,
    qualityScore,
    promptData: stabilizedPrompt,
  };
}

module.exports = {
  validatePrompt,
  sectionHasContent,
  sanitizePromptShape,
};