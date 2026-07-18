# AI_USAGE.md

# AI Usage Documentation

## Project

**PromptForge – AI Prompt Engineering Utility Platform**

Developed as part of the **INNOVIAST AI Solutions Engineering Internship – Week 3**

---

# Purpose of AI Usage

Artificial Intelligence was used as a development assistant throughout this project to improve productivity, explore implementation ideas, debug issues, and refine documentation.

AI was **not** used to automatically build the entire project. Every generated suggestion was reviewed, understood, modified where necessary, and integrated manually.

---

# AI Tools Used

## ChatGPT (OpenAI)

Used for:

- Project planning
- Prompt engineering guidance
- React component improvements
- Node.js backend assistance
- Validation logic refinement
- UI/UX recommendations
- README documentation
- AI usage documentation
- Debugging support
- Code review

---

## Ollama

Used as the local inference engine.

Model:

```
gemma3:1b
```

Purpose:

- Generate structured prompts
- Produce JSON responses
- Perform prompt repair after validation failures

---

# AI-Assisted Development Areas

## Prompt Engineering

AI helped design a structured prompt format consisting of:

- Role
- Task
- Context
- Constraints
- Examples
- Output Format
- Tone
- Success Criteria
- Negative Instructions

---

## Prompt Analysis

AI assisted in designing logic for:

- Intent Detection
- Domain Detection
- Technology Detection
- Missing Information Detection

---

## Validation Pipeline

AI suggestions were used while implementing:

- Required field validation
- Intent consistency checks
- Technical contradiction detection
- Prompt quality scoring
- Automatic repair workflow

---

## UI/UX Design

AI assisted with:

- Component layout
- Dark theme styling
- Prompt Intelligence dashboard
- Responsive interface
- Button placement
- Typography improvements
- Information hierarchy

---

## Debugging

AI was used to troubleshoot issues including:

- React rendering problems
- Local Storage management
- Express API errors
- Ollama integration
- Prompt validation failures
- CSS layout improvements
- Component communication
- State management

---

# Prompt Engineering Pattern

PromptForge generates prompts using the following structure:

```
Role

Task

Context

Constraints

Examples

Output Format

Tone

Success Criteria

Negative Instructions
```

This standardized format improves prompt clarity and consistency across different AI tasks.

---

# Development Workflow

```
User Request
        │
        ▼
Intent Detection
        │
        ▼
Domain Detection
        │
        ▼
Technology Detection
        │
        ▼
Prompt Builder
        │
        ▼
Gemma 3 (Ollama)
        │
        ▼
Validation
        │
        ▼
Repair (if required)
        │
        ▼
Final Structured Prompt
```

---

# Examples of AI Assistance

During development, AI was used to:

- Improve prompt templates
- Review generated outputs
- Suggest UI improvements
- Refine validation rules
- Explain implementation concepts
- Recommend code optimizations
- Improve documentation quality

Every suggestion was tested before being incorporated into the project.

---

# Human Contributions

The following work was completed manually:

- Project architecture
- React application integration
- Component organization
- Backend implementation
- Validation workflow integration
- Prompt testing
- UI customization
- Debugging
- Feature verification
- Local Storage implementation
- Project configuration
- Final testing

All generated code was reviewed, modified where necessary, and integrated manually.

---

# Limitations

Current limitations include:

- Designed for local execution using Ollama.
- Performance depends on the selected local language model.
- Prompt quality varies depending on the user's input.
- The application currently supports text-based prompt generation only.

---

# Learning Outcomes

Through this project, I gained practical experience in:

- Prompt Engineering
- Local Large Language Models (LLMs)
- Ollama Integration
- React Development
- Express.js API Development
- AI-assisted Software Development
- Validation Pipelines
- User Experience Design
- Local Storage
- Software Debugging

---

# Declaration

AI tools were used responsibly as development assistants throughout this project.

I understand the implementation, testing, and functionality of the final application, and all AI-generated suggestions were reviewed and integrated manually.