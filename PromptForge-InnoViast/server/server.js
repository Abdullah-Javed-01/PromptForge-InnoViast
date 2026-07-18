const express = require("express");
const cors = require("cors");

const { analyzeRequest } = require(
  "./engine/analyzeRequest"
);

const { getDomainProfile } = require(
  "./engine/domainProfiles"
);

const {
  createBaseInstruction,
  createRepairInstruction,
  formatStructuredPrompt,
} = require("./engine/promptBuilder");

const {
  validatePrompt,
} = require("./engine/promptValidator");

const {
  MODEL_NAME,
  generateJson,
} = require("./ollamaClient");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (request, response) => {
  response.json({
    message: "PromptForge intelligence engine is running.",
    model: MODEL_NAME,
    pipeline: [
      "Intent detection",
      "Domain classification",
      "Technology detection",
      "Template selection",
      "LLM refinement",
      "Prompt validation",
      "Automatic repair",
    ],
  });
});

app.post("/api/analyze-prompt", (request, response) => {
  const userPrompt = request.body.userPrompt?.trim();

  if (!userPrompt) {
    return response.status(400).json({
      error: "Please enter a prompt to analyze.",
    });
  }

  const analysis = analyzeRequest(userPrompt);
  const profile = getDomainProfile(analysis.domain.id);

  return response.json({
    analysis: {
      ...analysis,
      domain: {
        ...analysis.domain,
        label: profile.label,
      },
    },
  });
});

app.post(
  "/api/generate-prompt",
  async (request, response) => {
    const userPrompt = request.body.userPrompt?.trim();

    if (!userPrompt) {
      return response.status(400).json({
        error: "Please enter a basic prompt.",
      });
    }

    if (userPrompt.length < 5) {
      return response.status(400).json({
        error:
          "Please provide a little more detail in your request.",
      });
    }

    if (userPrompt.length > 5000) {
      return response.status(400).json({
        error:
          "Please keep your request below 5,000 characters.",
      });
    }

    try {
      const analysis = analyzeRequest(userPrompt);

      const profile = getDomainProfile(
        analysis.domain.id
      );

      const generationInstruction =
        createBaseInstruction({
          userPrompt,
          analysis,
          profile,
        });

      let promptData = await generateJson({
        prompt: generationInstruction,
        temperature: 0.1,
      });

      let validation = validatePrompt({
        promptData,
        analysis,
        userPrompt,
      });

      promptData = validation.promptData;

      let repaired = false;

      if (validation.requiresRepair) {
        console.log(
          "Prompt failed validation. Running repair pass."
        );

        const repairInstruction =
          createRepairInstruction({
            userPrompt,
            analysis,
            profile,
            promptData,
            validation,
          });

        promptData = await generateJson({
          prompt: repairInstruction,
          temperature: 0.05,
        });

        repaired = true;

        validation = validatePrompt({
          promptData,
          analysis,
          userPrompt,
        });
        promptData = validation.promptData;
      }

      if (!validation.isValid) {
        console.error(
          "Prompt remained invalid after repair:",
          validation
        );

        return response.status(502).json({
          error:
            "The local AI could not produce a consistent prompt. Add more detail to your request and try again.",
          validation,
        });
      }

      return response.json({
        originalPrompt: userPrompt,

        optimizedPrompt:
          formatStructuredPrompt(promptData),

        sections: promptData,

        intelligence: {
          intent:
            analysis.intent?.label ||
            analysis.intent?.action ||
            analysis.intent?.id ||
            "Not detected",

          domain:
            profile.label ||
            analysis.domain?.label ||
            analysis.domain?.id ||
            "Not detected",

          confidence:
            analysis.intent?.confidence ??
            analysis.domain?.confidence ??
            null,

          technologies: Array.isArray(
            analysis.technologies
          )
            ? analysis.technologies
            : [],

          missingInformation: Array.isArray(
            analysis.missingInformation
          )
            ? analysis.missingInformation
            : [],

          selectedRole:
            promptData.role ||
            profile.defaultRole,

          repaired,

          qualityScore:
            validation.qualityScore,
        },

        validation,
      });
    } catch (error) {
      console.error(
        "Prompt generation failed:",
        error
      );

      return response.status(500).json({
        error:
          "Unable to generate the prompt. Confirm Ollama is running and the configured model is installed.",
      });
    }
  }
);

app.listen(PORT, () => {
  console.log(
    `PromptForge intelligence engine running at http://localhost:${PORT}`
  );

  console.log(`Using Ollama model: ${MODEL_NAME}`);
});