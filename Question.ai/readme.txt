
# QUESTIONAI — AI QUESTION GENERATOR

## 1. PROJECT OVERVIEW

QuestionAI is an AI-powered question generation application that generates similar questions from uploaded PDF documents and manually entered questions.

**Features:**
- PDF text extraction
- AI-powered question generation
- Custom difficulty levels
- Multiple question types
- Answers and explanations
- Duplicate question removal
- Batch processing
- Generation time tracking
- Interactive React dashboard

## 2. TECHNOLOGY STACK

Frontend:
- React.js
- Vite
- JavaScript
- HTML
- CSS

Backend:
- Python
- FastAPI
- Uvicorn
- pypdf
- Pandas
- Groq API
- GPT-OSS 20B

## 3. SOFTWARE TO DOWNLOAD BEFORE RUNNING

**Python 3.12**

Download: https://www.python.org/downloads/

Select "Add Python to PATH" during Windows installation.

**Node.js 22.12+ (22.x)**

Download: https://nodejs.org/en/download

npm is included with Node.js.

**Visual Studio Code (Optional)**

Download: https://code.visualstudio.com/download

**Groq API Key**

Create an API key: https://console.groq.com/keys

An active internet connection is required for AI question generation.

## 4. PROJECT FILE STRUCTURE

```text
QuestionAI/
│
├── backend/
│   ├── main.py
│   ├── test_api.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── index.html
│
└── README.txt
```

## 5. BACKEND DEPENDENCIES

The requirements.txt file contains:

```text
fastapi
uvicorn
pypdf
pandas
groq
python-dotenv
python-multipart
```

## 6. BACKEND INSTALLATION

Open a Command Prompt terminal in the project folder.

Navigate to backend:

```cmd
cd backend
```

Create virtual environment:

```cmd
python -m venv venv
```

Activate virtual environment:

```cmd
venv\Scripts\activate
```

Install all dependencies:

```cmd
pip install -r requirements.txt
```

## 7. API CONFIGURATION

Create a .env file inside the backend folder.

```env
GROQ_API_KEY=your_actual_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Replace your_actual_api_key with a valid Groq API key.

Do not publicly share the API key.

## 8. RUN BACKEND

Test API connectivity:

```cmd
python test_api.py
```

Start backend:

```cmd
python -m uvicorn main:app --reload
```

Backend URL:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

## 9. FRONTEND INSTALLATION

Open another terminal in the main project folder.

```cmd
cd frontend
npm ci
```

If package-lock.json is unavailable, use npm install instead.

## 10. RUN FRONTEND

```cmd
npm run dev
```

Open the frontend in your browser:

http://localhost:5173

Keep both backend and frontend terminals running.

## 11. PROJECT WORKFLOW

User Input → React Frontend → FastAPI Backend → PDF Text Extraction → Data Preprocessing → Groq API → Question Generation → Duplicate Removal → Display Results

Manual question input skips PDF extraction.

## 12. PERFORMANCE OPTIMIZATION

- Single batch API request
- GPT-OSS 20B model
- Low reasoning effort
- Controlled token generation
- Maximum 10 generated questions per request
- Pandas-based duplicate removal
- Generation time monitoring

Target generation time: Within 20 seconds for small batches, subject to API performance.

## 13. IMPORTANT NOTES

- Do not share the venv folder.
- Do not share the node_modules folder.
- Do not share the original .env file.
- No separate database installation is required.
- No separate machine learning model installation is required.
- Scanned PDFs are not currently supported.
- AI-generated answers should be verified.
- Groq API availability and usage limits may affect generation.

Developed by: Sandeep Yadav
