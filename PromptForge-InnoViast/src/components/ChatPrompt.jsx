const PREDEFINED_PROMPTS = [
  "Build a responsive portfolio website for a software developer using React.",

  "Write a professional LinkedIn post announcing the completion of a customer churn prediction internship project using Python, Scikit-learn, and Streamlit.",

  "Design a clean and modern student management dashboard with attendance, fee management, reports, and feedback sections.",

  "Debug a React application that cannot fetch data from an Express backend and returns a network connection error.",

  "Analyze customer churn data and recommend practical strategies a business can use to retain high-risk customers.",
];

function ChatPrompt({
  userPrompt,
  handlePromptChange,
  selectPredefinedPrompt,
  generateOptimizedPrompt,
  clearWorkspace,
  isGenerating,
  loadingMessage,
  isEditing,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    generateOptimizedPrompt();
  }

  function handleKeyDown(event) {
    if (
      event.key === "Enter" &&
      (event.ctrlKey || event.metaKey)
    ) {
      event.preventDefault();
      generateOptimizedPrompt();
    }
  }

  return (
    <section className="panel chat-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Your Request</p>
          <h2>What would you like AI to do?</h2>
        </div>

        <span className="step-badge">Step 1</span>
      </div>

      <p className="chat-description">
        Write a simple request. PromptForge will transform it
        into a detailed professional prompt using nine
        prompt-engineering sections.
      </p>

      <form className="chat-form" onSubmit={handleSubmit}>
        <label htmlFor="userPrompt">Basic prompt</label>

        <textarea
          id="userPrompt"
          name="userPrompt"
          className="chat-textarea"
          value={userPrompt}
          onChange={handlePromptChange}
          onKeyDown={handleKeyDown}
          placeholder="Example: Create a responsive portfolio website for a software developer using React."
          rows="10"
          disabled={isGenerating}
        />

        <div className="prompt-character-row">
          <span>Be clear about what result you need.</span>

          <span>{userPrompt.length} characters</span>
        </div>

        <div className="predefined-prompts">
          <div className="predefined-prompts-header">
            <span>Try a predefined prompt</span>
          </div>

          <div className="predefined-prompts-grid">
            {PREDEFINED_PROMPTS.map((prompt, index) => (
              <button
                key={prompt}
                type="button"
                className="predefined-prompt-button"
                onClick={() =>
                  selectPredefinedPrompt(prompt)
                }
                disabled={isGenerating}
              >
                <span className="predefined-prompt-number">
                  {index + 1}
                </span>

                <span>{prompt}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="chat-actions">
          <button
            className="primary-button"
            type="submit"
            disabled={
              isGenerating || !userPrompt.trim()
            }
          >
            {isGenerating
              ? loadingMessage ||
                "PromptForge is thinking..."
              : isEditing
                ? "Generate New Version"
                : "Enhance Prompt"}
          </button>

          {(userPrompt || isEditing) && (
            <button
              className="secondary-button clear-button"
              type="button"
              onClick={clearWorkspace}
              disabled={isGenerating}
            >
              Clear
            </button>
          )}
        </div>
      </form>

      <div className="keyboard-hint">
        Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to
        enhance your prompt.
      </div>

      <div className="prompt-process">
        <div className="process-item">
          <span>1</span>

          <div>
            <strong>Enter your idea</strong>
            <p>Describe the task in your own words.</p>
          </div>
        </div>

        <div className="process-item">
          <span>2</span>

          <div>
            <strong>AI structures it</strong>
            <p>
              Gemma adds role, context, constraints, and
              other important sections.
            </p>
          </div>
        </div>

        <div className="process-item">
          <span>3</span>

          <div>
            <strong>Copy or save</strong>
            <p>
              Use the improved prompt with another AI tool.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChatPrompt;