function SavedPrompts({
  savedPrompts,
  loadPrompt,
  deletePrompt,
}) {
  function formatDate(dateValue) {
    if (!dateValue) {
      return "Date unavailable";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString();
  }

  function createPreview(prompt) {
    const text =
      prompt.originalPrompt ||
      prompt.title ||
      "Saved prompt";

    const cleanedText = text.trim().replace(/\s+/g, " ");

    if (cleanedText.length <= 110) {
      return cleanedText;
    }

    return `${cleanedText.slice(0, 110)}...`;
  }

  return (
    <section className="panel saved-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Prompt Library</p>
          <h2>Saved Prompts</h2>
        </div>

        <span className="step-badge">
          {savedPrompts.length}{" "}
          {savedPrompts.length === 1 ? "prompt" : "prompts"}
        </span>
      </div>

      {savedPrompts.length === 0 ? (
        <div className="saved-empty">
          <p>
            No saved prompts yet. Generate a prompt and save it
            to build your personal prompt library.
          </p>
        </div>
      ) : (
        <div className="saved-list">
          {savedPrompts.map((prompt) => (
            <article className="saved-card" key={prompt.id}>
              <div className="saved-card-content">
                <h3>{prompt.title || "Untitled Prompt"}</h3>

                <p>
                  {prompt.updatedAt
                    ? "Updated "
                    : "Created "}
                  {formatDate(
                    prompt.updatedAt || prompt.createdAt
                  )}
                </p>

                <div className="saved-prompt-preview">
                  {createPreview(prompt)}
                </div>
              </div>

              <div className="saved-actions">
                <button
                  type="button"
                  onClick={() => loadPrompt(prompt)}
                >
                  Load / Edit
                </button>

                <button
                  type="button"
                  onClick={() => deletePrompt(prompt.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default SavedPrompts;