function PromptForm({ formData, handleChange, generatePrompt }) {
  function handleSubmit(event) {
    event.preventDefault();
    generatePrompt();
  }

  return (
    <section className="panel form-panel">
        
      <div className="panel-heading">

        <div>
            <p className="eyebrow">
                Prompt Builder
            </p>

            <h2>Create your prompt</h2>
        </div>

        <span className="step-badge">
            Step 1
        </span>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="goal">Goal / Task</label>
        <textarea
          id="goal"
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          placeholder="Example: Create a responsive portfolio website"
          required
        />

        <label htmlFor="role">Role</label>
        <input
          id="role"
          name="role"
          type="text"
          value={formData.role}
          onChange={handleChange}
          placeholder="Example: Senior frontend developer"
        />

        <label htmlFor="context">Context</label>
        <textarea
          id="context"
          name="context"
          value={formData.context}
          onChange={handleChange}
          placeholder="Add background information about the task"
        />

        <label htmlFor="constraints">Constraints</label>
        <textarea
          id="constraints"
          name="constraints"
          value={formData.constraints}
          onChange={handleChange}
          placeholder="Example: Use React, keep dependencies minimal"
        />

        <label htmlFor="examples">Examples</label>
        <textarea
          id="examples"
          name="examples"
          value={formData.examples}
          onChange={handleChange}
          placeholder="Provide examples the AI should follow"
        />

        <label htmlFor="outputFormat">Output Format</label>
        <select
          id="outputFormat"
          name="outputFormat"
          value={formData.outputFormat}
          onChange={handleChange}
        >
          <option value="">Select an output format</option>
          <option value="A structured step-by-step guide">
            Step-by-step guide
          </option>
          <option value="A concise bullet-point list">
            Bullet-point list
          </option>
          <option value="A detailed written explanation">
            Detailed explanation
          </option>
          <option value="Complete code with explanations">
            Code with explanations
          </option>
          <option value="A professional business report">
            Business report
          </option>
        </select>

        <label htmlFor="tone">Tone</label>
        <select
          id="tone"
          name="tone"
          value={formData.tone}
          onChange={handleChange}
        >
          <option value="">Select a tone</option>
          <option value="professional">Professional</option>
          <option value="friendly">Friendly</option>
          <option value="technical">Technical</option>
          <option value="persuasive">Persuasive</option>
          <option value="beginner-friendly">Beginner-friendly</option>
        </select>

        <label htmlFor="successCriteria">Success Criteria</label>
        <textarea
          id="successCriteria"
          name="successCriteria"
          value={formData.successCriteria}
          onChange={handleChange}
          placeholder="Describe what a successful response should achieve"
        />

        <label htmlFor="negativeInstructions">
          Negative Instructions
        </label>
        <textarea
          id="negativeInstructions"
          name="negativeInstructions"
          value={formData.negativeInstructions}
          onChange={handleChange}
          placeholder="Example: Do not use deprecated libraries"
        />

        <button
            className="primary-button"
            type="submit"
        >
            <span>Generate Prompt</span>

            <span>→</span>
        </button>
      </form>
    </section>
  );
}

export default PromptForm;