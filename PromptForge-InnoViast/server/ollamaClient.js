const OLLAMA_URL =
  process.env.OLLAMA_URL ||
  "http://127.0.0.1:11434/api/generate";

const MODEL_NAME =
  process.env.OLLAMA_MODEL || "gemma3:1b";

function removeCodeFences(value) {
  return String(value || "")
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function extractJson(value) {
  const cleanedValue = removeCodeFences(value);

  try {
    return JSON.parse(cleanedValue);
  } catch {
    const firstBrace = cleanedValue.indexOf("{");
    const lastBrace = cleanedValue.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1) {
      throw new Error(
        "The model response did not contain a JSON object."
      );
    }

    return JSON.parse(
      cleanedValue.slice(firstBrace, lastBrace + 1)
    );
  }
}

async function generateJson({
  prompt,
  temperature = 0.1,
}) {
  const ollamaResponse = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL_NAME,
      stream: false,
      format: "json",
      options: {
        temperature,
        top_p: 0.82,
        num_predict: 1700,
      },
      prompt,
    }),
  });

  if (!ollamaResponse.ok) {
    const errorText = await ollamaResponse.text();

    throw new Error(
      `Ollama returned ${ollamaResponse.status}: ${errorText}`
    );
  }

  const data = await ollamaResponse.json();

  if (!data.response?.trim()) {
    throw new Error("Ollama returned an empty response.");
  }

  return extractJson(data.response);
}

module.exports = {
  MODEL_NAME,
  generateJson,
};