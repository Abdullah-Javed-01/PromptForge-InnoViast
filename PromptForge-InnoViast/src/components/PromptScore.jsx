function PromptScore({ formData }) {
  let score = 0;
  const suggestions = [];

  if (formData.goal.trim()) {
    score += 15;
  } else {
    suggestions.push("Add a clear goal.");
  }

  if (formData.role.trim()) {
    score += 10;
  } else {
    suggestions.push("Specify the AI's role.");
  }

  if (formData.context.trim()) {
    score += 15;
  } else {
    suggestions.push("Provide more context.");
  }

  if (formData.constraints.trim()) {
    score += 10;
  } else {
    suggestions.push("Define some constraints.");
  }

  if (formData.examples.trim()) {
    score += 10;
  } else {
    suggestions.push("Include an example.");
  }

  if (formData.outputFormat.trim()) {
    score += 10;
  } else {
    suggestions.push("Choose an output format.");
  }

  if (formData.tone.trim()) {
    score += 10;
  } else {
    suggestions.push("Select a tone.");
  }

  if (formData.successCriteria.trim()) {
    score += 10;
  } else {
    suggestions.push("Define success criteria.");
  }

  if (formData.negativeInstructions.trim()) {
    score += 10;
  } else {
    suggestions.push("Add negative instructions.");
  }

  return (
    <section className="panel score-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Prompt Analysis</p>
          <h2>Prompt Quality</h2>
        </div>

        <span className="step-badge">
          {score}/100
        </span>
      </div>

      <div className="score-bar">
        <div
          className="score-fill"
          style={{
            width: `${score}%`,
          }}
        />
      </div>

      <ul className="score-list">
        {suggestions.length === 0 ? (
          <li>✅ Excellent! Your prompt is well structured.</li>
        ) : (
          suggestions.map((item) => (
            <li key={item}>⚠ {item}</li>
          ))
        )}
      </ul>
    </section>
  );
}

export default PromptScore;