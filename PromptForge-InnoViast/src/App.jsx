import { useEffect, useState } from "react";
import Header from "./components/Header";
import ChatPrompt from "./components/ChatPrompt";
import PromptPreview from "./components/PromptPreview";
import SavedPrompts from "./components/SavedPrompts";
import "./App.css";

const STORAGE_KEY = "promptforge-chat-prompts";

const LOADING_STAGES = [
  "Analyzing your request...",
  "Detecting intent and domain...",
  "Selecting the best prompt structure...",
  "Generating the optimized prompt...",
  "Validating prompt quality...",
];

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3001";

function App() {
  const [userPrompt, setUserPrompt] = useState("");
  const [optimizedPrompt, setOptimizedPrompt] = useState("");
  const [promptSections, setPromptSections] = useState(null);
  const [intelligence, setIntelligence] = useState(null);
  const [validation, setValidation] = useState(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [aiError, setAiError] = useState("");
  const [editingPromptId, setEditingPromptId] = useState(null);

  const [savedPrompts, setSavedPrompts] = useState(() => {
    const storedPrompts = localStorage.getItem(STORAGE_KEY);

    if (!storedPrompts) {
      return [];
    }

    try {
      const parsedPrompts = JSON.parse(storedPrompts);

      return Array.isArray(parsedPrompts)
        ? parsedPrompts
        : [];
    } catch (error) {
      console.error(
        "Unable to load saved prompts:",
        error
      );

      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(savedPrompts)
    );
  }, [savedPrompts]);

  useEffect(() => {
    if (!isGenerating) {
      setLoadingMessage("");
      return;
    }

    let currentStage = 0;

    setLoadingMessage(LOADING_STAGES[currentStage]);

    const loadingInterval = window.setInterval(() => {
      currentStage += 1;

      if (currentStage < LOADING_STAGES.length) {
        setLoadingMessage(
          LOADING_STAGES[currentStage]
        );
      } else {
        setLoadingMessage(
          "Finalizing your optimized prompt..."
        );
      }
    }, 2200);

    return () => {
      window.clearInterval(loadingInterval);
    };
  }, [isGenerating]);

  function resetGeneratedResult() {
    setOptimizedPrompt("");
    setPromptSections(null);
    setIntelligence(null);
    setValidation(null);
  }

  function handlePromptChange(event) {
    setUserPrompt(event.target.value);
    setAiError("");

    if (
      optimizedPrompt ||
      promptSections ||
      intelligence ||
      validation
    ) {
      resetGeneratedResult();
    }

    if (editingPromptId !== null) {
      setEditingPromptId(null);
    }
  }

  function selectPredefinedPrompt(prompt) {
    setUserPrompt(prompt);
    setAiError("");
    resetGeneratedResult();
    setEditingPromptId(null);
  }

  function hasRequiredSections(prompt) {
    const requiredSections = [
      "ROLE",
      "TASK",
      "CONTEXT",
      "CONSTRAINTS",
      "EXAMPLES",
      "OUTPUT FORMAT",
      "TONE",
      "SUCCESS CRITERIA",
      "NEGATIVE INSTRUCTIONS",
    ];

    const normalizedPrompt = prompt.toUpperCase();

    return requiredSections.every((section) =>
      normalizedPrompt.includes(section)
    );
  }

  async function generateOptimizedPrompt() {
    const trimmedPrompt = userPrompt.trim();

    if (!trimmedPrompt) {
      setAiError(
        "Please enter a basic prompt first."
      );

      return;
    }

    if (trimmedPrompt.length < 5) {
      setAiError(
        "Please provide a little more detail in your request."
      );

      return;
    }

    setIsGenerating(true);
    setAiError("");
    resetGeneratedResult();

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/generate-prompt`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userPrompt: trimmedPrompt,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Unable to generate the prompt."
        );
      }

      const generatedResult =
        data.optimizedPrompt?.trim();

      if (!generatedResult) {
        throw new Error(
          "Ollama returned an empty response."
        );
      }

      if (!hasRequiredSections(generatedResult)) {
        throw new Error(
          "The generated prompt is missing one or more required sections. Please try again."
        );
      }

      setOptimizedPrompt(generatedResult);
      setPromptSections(data.sections || null);
      setIntelligence(data.intelligence || null);
      setValidation(data.validation || null);
      setEditingPromptId(null);
    } catch (error) {
      console.error(
        "Prompt generation failed:",
        error
      );

      setAiError(
        error.message ||
          "Something went wrong while generating the prompt."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function createPromptTitle(prompt) {
    const cleanPrompt = prompt
      .trim()
      .replace(/\s+/g, " ");

    if (!cleanPrompt) {
      return "Untitled Prompt";
    }

    if (cleanPrompt.length <= 55) {
      return cleanPrompt;
    }

    return `${cleanPrompt.slice(0, 55)}...`;
  }

  function savePrompt() {
    if (
      !userPrompt.trim() ||
      !optimizedPrompt.trim()
    ) {
      alert(
        "Generate an optimized prompt before saving."
      );

      return;
    }

    const promptPayload = {
      title: createPromptTitle(userPrompt),
      originalPrompt: userPrompt.trim(),
      optimizedPrompt: optimizedPrompt.trim(),
      sections: promptSections,
      intelligence,
      validation,
    };

    if (editingPromptId !== null) {
      setSavedPrompts((previousPrompts) =>
        previousPrompts.map((prompt) =>
          prompt.id === editingPromptId
            ? {
                ...prompt,
                ...promptPayload,
                updatedAt:
                  new Date().toISOString(),
              }
            : prompt
        )
      );

      setEditingPromptId(null);
      alert("Prompt updated.");
      return;
    }

    const newPrompt = {
      id: crypto.randomUUID(),
      ...promptPayload,
      createdAt: new Date().toISOString(),
    };

    setSavedPrompts((previousPrompts) => [
      newPrompt,
      ...previousPrompts,
    ]);

    alert("Prompt saved.");
  }

  function loadPrompt(prompt) {
    setUserPrompt(
      prompt.originalPrompt ||
        prompt.formData?.goal ||
        prompt.title ||
        ""
    );

    setOptimizedPrompt(
      prompt.optimizedPrompt ||
        prompt.enhancedPrompt ||
        prompt.generatedPrompt ||
        ""
    );

    setPromptSections(prompt.sections || null);
    setIntelligence(prompt.intelligence || null);
    setValidation(prompt.validation || null);

    setEditingPromptId(prompt.id);
    setAiError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function deletePrompt(id) {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this prompt?"
    );

    if (!shouldDelete) {
      return;
    }

    setSavedPrompts((previousPrompts) =>
      previousPrompts.filter(
        (prompt) => prompt.id !== id
      )
    );

    if (editingPromptId === id) {
      clearWorkspace();
    }
  }

  function clearWorkspace() {
    setUserPrompt("");
    resetGeneratedResult();
    setAiError("");
    setEditingPromptId(null);
  }

  return (
    <div className="app">
      <Header />

      <main className="app-content chatbot-layout">
        <ChatPrompt
          userPrompt={userPrompt}
          handlePromptChange={handlePromptChange}
          selectPredefinedPrompt={selectPredefinedPrompt}
          generateOptimizedPrompt={
            generateOptimizedPrompt
          }
          clearWorkspace={clearWorkspace}
          isGenerating={isGenerating}
          loadingMessage={loadingMessage}
          isEditing={editingPromptId !== null}
        />

        <PromptPreview
          originalPrompt={userPrompt}
          optimizedPrompt={optimizedPrompt}
          promptSections={promptSections}
          intelligence={intelligence}
          validation={validation}
          savePrompt={savePrompt}
          isEditing={editingPromptId !== null}
          isGenerating={isGenerating}
          loadingMessage={loadingMessage}
          aiError={aiError}
        />
      </main>

      <SavedPrompts
        savedPrompts={savedPrompts}
        loadPrompt={loadPrompt}
        deletePrompt={deletePrompt}
      />
    </div>
  );
}

export default App;