function PromptPreview({
  originalPrompt,
  optimizedPrompt,
  promptSections,
  intelligence,
  validation,
  savePrompt,
  isEditing,
  isGenerating,
  loadingMessage,
  aiError,
}) {
  
  function formatLabel(value) {
    const sectionLabels = {
      role: "Role",
      task: "Task",
      context: "Context",
      constraints: "Constraints",
      examples: "Examples",
      outputFormat: "Output Format",
      tone: "Tone",
      successCriteria: "Success Criteria",
      negativeInstructions: "Negative Instructions",
    };

    if (!value) {
      return "Not detected";
    }

    if (sectionLabels[value]) {
      return sectionLabels[value];
    }

    return String(value)
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      );
  }

  function formatTechnologies(technologies) {
    if (!technologies) {
      return "None detected";
    }

    if (Array.isArray(technologies)) {
      return technologies.length > 0
        ? technologies.join(", ")
        : "None detected";
    }

    return String(technologies);
  }

  function getQualityScore() {
    const score =
      validation?.qualityScore ??
      validation?.score ??
      intelligence?.qualityScore;

    if (score === undefined || score === null) {
      return null;
    }

    const numericScore = Number(score);

    if (Number.isNaN(numericScore)) {
      return null;
    }

    return Math.round(numericScore);
  }

  function getConfidence() {
    const confidence =
      intelligence?.confidence ??
      validation?.confidence;

    if (confidence === undefined || confidence === null) {
      return null;
    }

    const numericConfidence = Number(confidence);

    if (Number.isNaN(numericConfidence)) {
      return null;
    }

    if (numericConfidence <= 1) {
      return `${Math.round(numericConfidence * 100)}%`;
    }

    return `${Math.round(numericConfidence)}%`;
  }

  function getValidationStatus() {
    if (
      validation?.passed === true ||
      validation?.isValid === true ||
      validation?.valid === true
    ) {
      return "Passed";
    }

    if (
      validation?.passed === false ||
      validation?.isValid === false ||
      validation?.valid === false
    ) {
      return "Failed";
    }

    return "Completed";
  }

  function getRepairStatus() {
    const repaired =
      validation?.repaired ??
      validation?.repairApplied ??
      intelligence?.repaired;

    return repaired ? "Applied" : "Not required";
  }

  function getScoreClass(score) {
    if (score === null) {
      return "";
    }

    if (score >= 85) {
      return "score-excellent";
    }

    if (score >= 70) {
      return "score-good";
    }

    return "score-warning";
  }

  async function copyOptimizedPrompt() {
    if (!optimizedPrompt) {
      return;
    }

    try {
      await navigator.clipboard.writeText(optimizedPrompt);
      alert("Optimized prompt copied to clipboard.");
    } catch (error) {
      console.error("Unable to copy prompt:", error);
      alert("Copy failed. Please copy the prompt manually.");
    }
  }

  async function copyOriginalPrompt() {
    if (!originalPrompt) {
      return;
    }

    try {
      await navigator.clipboard.writeText(originalPrompt);
      alert("Original request copied to clipboard.");
    } catch (error) {
      console.error("Unable to copy request:", error);
      alert("Copy failed. Please copy the request manually.");
    }
  }

  function downloadOptimizedPrompt() {
    if (!optimizedPrompt) {
      return;
    }

    const fileContent = [
      "PROMPTFORGE - OPTIMIZED PROMPT",
      "================================",
      "",
      "ORIGINAL REQUEST",
      originalPrompt || "Not available",
      "",
      "OPTIMIZED PROMPT",
      optimizedPrompt,
    ].join("\n");

    const blob = new Blob([fileContent], {
      type: "text/plain;charset=utf-8",
    });

    const fileUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = fileUrl;
    link.download = "promptforge-optimized-prompt.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(fileUrl);
  }

  const qualityScore = getQualityScore();
  const confidence = getConfidence();
  const validationStatus = getValidationStatus();
  const repairStatus = getRepairStatus();

  const intent =
    intelligence?.intent ??
    intelligence?.detectedIntent ??
    "Not detected";

  const domain =
    intelligence?.domain ??
    intelligence?.detectedDomain ??
    "Not detected";

  const technologies =
    intelligence?.technologies ??
    intelligence?.technology ??
    intelligence?.detectedTechnologies;

  return (
    <section className="panel preview-panel chatbot-preview">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">AI Response</p>
          <h2>Optimized Prompt</h2>
        </div>

        <span className="step-badge">Step 2</span>
      </div>

      {aiError && (
        <div className="ai-error" role="alert">
          <strong>Prompt generation failed</strong>
          <p>{aiError}</p>
        </div>
      )}

      {isGenerating ? (
        <div className="generating-state">
          <div className="loading-spinner" />

          <h3>Engineering your prompt</h3>

          <p>
            {loadingMessage ||
              "Gemma is analyzing your request and creating a complete structured prompt."}
          </p>

          <div className="loading-lines">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      ) : optimizedPrompt ? (
        <>
          <div className="prompt-intelligence">
            <div className="intelligence-heading">
              <div>
                <p className="eyebrow">Prompt Intelligence</p>
                <h3>Generation Analysis</h3>
              </div>

              <div className="intelligence-badges">
                {qualityScore !== null && (
                  <span
                    className={`quality-score-badge ${getScoreClass(
                      qualityScore
                    )}`}
                  >
                    {qualityScore}/100
                  </span>
                )}

                <span
                  className={`validation-badge ${
                    validationStatus === "Passed"
                      ? "validation-passed"
                      : validationStatus === "Failed"
                        ? "validation-failed"
                        : ""
                  }`}
                >
                  {validationStatus}
                </span>

                {repairStatus === "Applied" && (
                  <span className="repair-badge">
                    Repair Applied
                  </span>
                )}
              </div>
            </div>

            <div className="intelligence-grid">
              <div className="intelligence-card">
                <span className="intelligence-label">
                  Intent
                </span>
                <strong>{formatLabel(intent)}</strong>
              </div>

              <div className="intelligence-card">
                <span className="intelligence-label">
                  Domain
                </span>
                <strong>{formatLabel(domain)}</strong>
              </div>

              <div className="intelligence-card">
                <span className="intelligence-label">
                  Confidence
                </span>
                <strong>{confidence || "Not available"}</strong>
              </div>

              <div className="intelligence-card">
                <span className="intelligence-label">
                  Technologies
                </span>
                <strong>
                  {formatTechnologies(technologies)}
                </strong>
              </div>

              <div className="intelligence-card">
                <span className="intelligence-label">
                  Quality Score
                </span>
                <strong>
                  {qualityScore !== null
                    ? `${qualityScore}/100`
                    : "Not available"}
                </strong>
              </div>

              <div className="intelligence-card">
                <span className="intelligence-label">
                  Repair
                </span>
                <strong>{repairStatus}</strong>
              </div>
            </div>
          </div>

          <div className="original-request">
            <div className="original-request-heading">
              <span>Your original request</span>

              <button
                type="button"
                onClick={copyOriginalPrompt}
              >
                Copy
              </button>
            </div>

            <p>{originalPrompt}</p>
          </div>

          <div className="prompt-output optimized-output">
            {promptSections &&
            typeof promptSections === "object" &&
            Object.keys(promptSections).length > 0 ? (
              <div className="structured-prompt">
                {Object.entries(promptSections).map(
                  ([sectionName, sectionContent]) => (
                    <div
                      className="prompt-section"
                      key={sectionName}
                    >
                      <h4>{formatLabel(sectionName)}</h4>

                      {Array.isArray(sectionContent) ? (
                        <ul>
                          {sectionContent.map((item, index) => (
                            <li key={`${sectionName}-${index}`}>
                              {typeof item === "object" && item !== null ? (
                                <div>
                                  <strong>
                                    {item.example || `Example ${index + 1}`}
                                  </strong>

                                  {item.explanation && (
                                    <p>{item.explanation}</p>
                                  )}
                                </div>
                              ) : (
                                String(item)
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>{String(sectionContent)}</p>
                      )}
                    </div>
                  )
                )}
              </div>
            ) : (
              <pre>{optimizedPrompt}</pre>
            )}
          </div>

          <div className="preview-actions">
            <button
              className="primary-button preview-primary-button"
              type="button"
              onClick={copyOptimizedPrompt}
            >
              Copy Optimized Prompt
            </button>

            <button
              className="secondary-button"
              type="button"
              onClick={downloadOptimizedPrompt}
            >
              Download Prompt
            </button>

            <button
              className="secondary-button"
              type="button"
              onClick={savePrompt}
            >
              {isEditing
                ? "Update Saved Prompt"
                : "Save Prompt"}
            </button>
          </div>

          <div className="improvement-summary">
            <p className="eyebrow">
              Prompt Engineering Applied
            </p>

            <div className="improvement-grid">
              <span>✓ Defined an expert role</span>
              <span>✓ Clarified the main task</span>
              <span>✓ Added useful context</span>
              <span>✓ Added constraints</span>
              <span>✓ Defined the output format</span>
              <span>✓ Added success criteria</span>
              <span>✓ Set the response tone</span>
              <span>✓ Added negative instructions</span>
            </div>
          </div>
        </>
      ) : (
        <div className="empty-state chatbot-empty-state">
          <div className="empty-icon">✦</div>

          <h3>Your optimized prompt will appear here</h3>

          <p>
            Enter a simple request and click Enhance Prompt.
            PromptForge will convert it into a professional
            structured prompt.
          </p>

          <div className="required-sections">
            <span>Role</span>
            <span>Task</span>
            <span>Context</span>
            <span>Constraints</span>
            <span>Examples</span>
            <span>Output Format</span>
            <span>Tone</span>
            <span>Success Criteria</span>
            <span>Negative Instructions</span>
          </div>
        </div>
      )}
    </section>
  );
}

export default PromptPreview;