# PromptForge – AI Prompt Engineering Utility Platform

> Transform simple ideas into professional, structured AI prompts.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![Ollama](https://img.shields.io/badge/Ollama-Local%20LLM-orange)
![License](https://img.shields.io/badge/License-MIT-purple)

---

# Overview

PromptForge is an AI-powered Prompt Engineering Utility Platform developed as part of the **INNOVIAST AI Solutions Engineering Internship – Week 3**.

The application transforms simple user requests into well-structured, reusable prompts by automatically generating professional prompt engineering sections including:

- Role
- Task
- Context
- Constraints
- Examples
- Output Format
- Tone
- Success Criteria
- Negative Instructions

Instead of manually designing prompts, users simply describe their goal and PromptForge creates a structured prompt ready to use with modern AI systems.

---

# Problem Statement

Many users struggle to write effective prompts for AI tools because they often:

- provide incomplete instructions
- forget important context
- omit constraints
- request unclear outputs

Poor prompts produce inconsistent AI responses.

PromptForge solves this problem by automatically converting basic requests into structured prompts using prompt engineering best practices.

---

# Features

## AI Prompt Generation

Generate professional prompts from simple user requests.

---

## Prompt Intelligence

Automatically detects:

- User Intent
- Problem Domain
- Technologies Mentioned
- Missing Information
- Suggested AI Role

---

## Prompt Validation

Every generated prompt is validated to ensure:

- required sections exist
- prompt structure is complete
- contradictions are avoided
- hallucinated technical requirements are minimized

---

## Automatic Prompt Repair

If validation fails, PromptForge automatically performs a repair pass before presenting the final result.

---

## Prompt Management

Users can:

- Save prompts
- Load prompts
- Edit prompts
- Update prompts
- Delete prompts

using Local Storage.

---

## Predefined Prompt Library

Includes example prompts for:

- Web Development
- Content Writing
- UI/UX Design
- Debugging
- Business Analytics

---

## Export

Users can:

- Copy original request
- Copy optimized prompt
- Download prompt as a text file

---

## Modern User Interface

Features include:

- Dark professional theme
- Prompt Intelligence dashboard
- Quality score
- Validation status
- Loading animation
- Responsive layout

---

# Project Architecture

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
Local LLM (Ollama)
      │
      ▼
Prompt Validation
      │
      ▼
Automatic Repair (if required)
      │
      ▼
Structured Prompt
```

---

# Technology Stack

## Frontend

- React
- Vite
- CSS3

## Backend

- Node.js
- Express.js

## AI

- Ollama
- Gemma 3 1B

## Storage

- Browser Local Storage

---

# Folder Structure

```
PromptForge-InnoViast/

├── public/
├── server/
│   ├── engine/
│   ├── ollamaClient.js
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── components/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── README.md
├── AI_USAGE.md
├── package.json
└── .gitignore
```

---

# Installation

## 1 Clone Repository

```bash
git clone https://github.com/Abdullah-Javed-01/PromptForge-InnoViast.git
```

---

## 2 Install Frontend

```bash
npm install
```

---

## 3 Install Backend

```bash
cd server
npm install
```

---

## 4 Install Ollama

Download:

https://ollama.com

Install Gemma:

```bash
ollama pull gemma3:1b
```

---

## 5 Start Ollama

```bash
ollama serve
```

---

## 6 Run Backend

```bash
cd server

npm run dev
```

---

## 7 Run Frontend

```bash
npm run dev
```

---

Open:

```
http://localhost:5173
```

---

# Usage

1. Enter a simple request.
2. Or select one of the predefined prompts.
3. Click **Enhance Prompt**.
4. Review the generated prompt.
5. Copy, download or save it.
6. Reload saved prompts anytime.

---

# Example Prompt

### User Input

```
Build a responsive portfolio website for a software developer using React.
```

### Generated Sections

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

# Screenshots

## Home

<img width="442" height="637" alt="Home Page" src="https://github.com/user-attachments/assets/96ba4959-b645-4a66-af07-e8aee169fde9" />


---

## Prompt Generation

<img width="427" height="812" alt="Prompt Generated" src="https://github.com/user-attachments/assets/36f429ec-3de4-43be-b692-9aa7d5ba9156" />


---

## Edited Intelligence

<img width="456" height="826" alt="Edited Prompt" src="https://github.com/user-attachments/assets/88b98b5e-c4bd-4039-bc62-a319eb63572c" />


---

## Saved Prompts

<img width="450" height="346" alt="Save Prompt" src="https://github.com/user-attachments/assets/bb93a835-a632-416d-bb32-618d46b86c43" />


---

# Learning Outcomes

This project strengthened my understanding of:

- Prompt Engineering
- AI Prompt Design
- React Development
- Node.js API Development
- Local LLM Integration
- Validation Pipelines
- JSON Prompt Structures
- UI/UX Design
- Local Storage
- Error Handling

---

# Future Improvements

- Multiple AI model support
- Prompt templates
- Markdown export
- PDF export
- Prompt categories
- Cloud deployment
- User authentication

---

# License

This project is licensed under the MIT License.

---

# Acknowledgements

Developed as part of the

**INNOVIAST AI Solutions Engineering Internship**

Week 3 Assignment – Prompt Engineering Utility Platform.
