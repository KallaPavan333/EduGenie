# 🧞‍♂️ EduGenie - AI-Powered Educational Assistant

> Lightweight, fast, and intelligent educational assistant built with **FastAPI** and modern **HTML/CSS/JS**. Optimized for low-resource hardware including the **Mac M1** and standard laptops.

---

## 📌 Overview

**EduGenie** is designed to simplify and enhance the learning experience for students, self-learners, and educators. By leveraging Generative AI concepts and structured educational knowledge synthesis, EduGenie answers questions with rich context, breaks down complex concepts into simple analogies, generates topic-specific quizzes with instant evaluation, summarizes study materials, and creates step-by-step personalized learning roadmaps.

---

## 🌟 Key Features

- **💬 Intelligent Question Answering (QA)**: Delivers accurate answers along with educational context, key takeaways, and follow-up exploration questions.
- **💡 Simplified Concept Explanations**: Deconstructs complex theorems and topics using intuitive analogies, key vocabulary terms, and real-world applications.
- **🧩 AI-Powered Quiz Generator**: Generates customized multiple-choice quizzes with difficulty controls, answer validation, real-time score tracking, and explanatory feedback.
- **📝 Educational Text Summarizer**: Extracts thesis statements, executive summaries, key bullet points, and concept tags from long texts or textbook passages.
- **🗺️ Personalized Learning Path Recommendations**: Generates structured timelines covering Beginner, Intermediate, and Advanced milestones with estimated durations, practice projects, and study resources.
- **✨ Glassmorphic Interactive Interface**: Fast, responsive single-page web app with dark mode aesthetic, vibrant gradient accents, and seamless interactive controls.

---

## 🎬 Primary Use Case Scenarios

### **Scenario 1: Intelligent Question Answering**
- **User Prompt**: *"Which is the largest ocean?"*
- **EduGenie Output**: Returns **Pacific Ocean** along with detailed educational context (covering area > 63M sq miles, Mariana Trench depth of 36,070 ft, Ring of Fire), 4 key takeaways, and relevant follow-up questions.

### **Scenario 2: Self-Evaluation Quiz Generation**
- **User Prompt**: Topic: *"Pythagoras Theorem"*, Difficulty: *"Intermediate"*
- **EduGenie Output**: Generates 4 topic-specific multiple-choice questions (covering hypotenuse definition, $a^2 + b^2 = c^2$, (3,4,5) triangle math, and Pythagorean triples) with interactive scoring and full explanations.

### **Scenario 3: Personal Learning Roadmap**
- **User Prompt**: Subject: *"SQL"*, Level: *"Beginner"*, Goal: *"Mastery"*
- **EduGenie Output**: Generates a structured 3-phase timeline covering:
  1. **Beginner**: SQL Fundamentals & Basic Querying (10 Hours)
  2. **Intermediate**: Relational Data & JOINs (15 Hours)
  3. **Advanced**: Optimization, Window Functions & Transactions (15-20 Hours)
  - Includes milestone projects and recommended study resources.

---

## 🛠️ Tech Stack & Architecture

```
EduGenie Architecture
├── Frontend: Single-Page Application (HTML5, Vanilla CSS3 Glassmorphism, ES6+ JavaScript)
├── Backend Framework: FastAPI (Python 3.10+)
├── Server: Uvicorn ASGI Server
├── AI Engine: Dual-mode Educational NLP & Knowledge Synthesizer (Fast M1 Local Execution + Optional Cloud LLM Fallback)
└── Testing: Pytest + HTTPX Async Client
```

---

## 📂 Project Structure

```
edugenie/
├── app/
│   ├── __init__.py
│   ├── main.py                  # FastAPI app initialization, middleware & static routing
│   ├── api/
│   │   ├── __init__.py
│   │   ├── routes.py            # API endpoints (/qa, /explain, /quiz, /summarize, /roadmap, /health)
│   │   └── schemas.py           # Pydantic data models & request/response validation
│   ├── services/
│   │   ├── __init__.py
│   │   ├── ai_engine.py         # Core educational NLP synthesis engine
│   │   ├── qa_service.py        # Question Answering logic
│   │   ├── quiz_service.py      # Quiz generation logic
│   │   ├── summary_service.py   # Text summarizer logic
│   │   └── roadmap_service.py   # Learning path roadmap logic
│   └── core/
│       ├── __init__.py
│       └── config.py            # Application settings & environment variables
├── static/
│   ├── index.html               # Responsive SPA template
│   ├── css/
│   │   └── style.css            # Custom glassmorphism CSS design system
│   └── js/
│       └── app.js               # Client-side API integration & interactive quiz player
├── tests/
│   ├── __init__.py
│   ├── test_api.py              # API endpoint integration tests
│   └── test_services.py         # Service unit tests
├── .env.example
├── .gitignore
├── README.md
├── requirements.txt
└── run.py                       # Server entrypoint launcher
```

---

## 🚀 Quick Start & Installation

### 1. Clone or Open Project Directory
```bash
cd C:\Users\pawan\.gemini\antigravity\scratch\edugenie
```

### 2. Create & Activate Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS / Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Launch Application
```bash
python run.py
```
Or directly with Uvicorn:
```bash
uvicorn app.main:app --reload --port 8000
```

### 5. Access EduGenie
- 🌐 **Web Interface**: `http://localhost:8000`
- 📖 **Interactive Swagger API Docs**: `http://localhost:8000/docs`
- 📋 **ReDoc API Docs**: `http://localhost:8000/redoc`

---

## 🧪 Running Automated Tests

Run the full test suite using `pytest`:
```bash
pytest
```

---

## 📡 API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/health` | `GET` | System health check & active AI provider info |
| `/api/qa` | `POST` | Intelligent question answering with educational context |
| `/api/explain` | `POST` | Simplified concept breakdown with analogies |
| `/api/quiz` | `POST` | Topic-specific multiple-choice quiz generator |
| `/api/summarize` | `POST` | Educational text summarization |
| `/api/roadmap` | `POST` | Structured personalized learning path recommendation |

---

## 📤 Submitting to GitHub

1. Initialize git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - EduGenie AI Educational Assistant v1.0"
   ```
2. Link to your GitHub repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/edugenie.git
   git branch -M main
   git push -u origin main
   ```
3. Share the repository link for project submission!
