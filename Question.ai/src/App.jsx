
import { useState } from "react";
import "./App.css";

const API =
    import.meta.env.VITE_API_URL ||
    "https://question-ai-7c08.onrender.com";
// Read backend response

async function readResponse(response) {

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            typeof data.detail === "string"
                ? data.detail
                : `Backend request failed (${response.status})`
        );
    }

    return data;
}


function App() {

    const [mode, setMode] = useState("pdf");
    const [file, setFile] = useState(null);
    const [text, setText] = useState("");

    const [original, setOriginal] = useState([]);
    const [selected, setSelected] = useState([]);
    const [results, setResults] = useState([]);

    const [count, setCount] = useState(3);
    const [difficulty, setDifficulty] = useState("Same");
    const [type, setType] = useState("Same");
    const [pattern, setPattern] = useState("Concept Based");
    const [language, setLanguage] = useState("English");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [duplicates, setDuplicates] = useState(null);


    // Change input mode

    function changeMode(value) {

        setMode(value);
        setOriginal([]);
        setSelected([]);
        setResults([]);
        setDuplicates(null);
        setError("");
    }


    // Handle PDF file

    function handleFile(selectedFile) {

        if (!selectedFile) return;

        if (!selectedFile.name.toLowerCase().endsWith(".pdf")) {

            setError("Please select a PDF file.");

            return;
        }

        setFile(selectedFile);
        setOriginal([]);
        setSelected([]);
        setResults([]);
        setDuplicates(null);
        setError("");
    }


    // Extract questions

    async function extractQuestions() {

        setLoading(true);
        setError("");

        try {

            let questions = [];

            if (mode === "pdf") {

                if (!file) {

                    throw new Error("Please upload a PDF.");
                }

                const formData = new FormData();

                formData.append("file", file);


                // Connect to FastAPI backend

                const response = await fetch(
                    `${API}/upload`,
                    {
                        method: "POST",
                        body: formData
                    }
                );

                const data = await readResponse(response);

                console.log("Extracted questions:", data);

                questions = data.questions;

            } else {

                const lines = text.split("\n");

                for (let i = 0; i < lines.length; i++) {

                    if (lines[i].trim() !== "") {

                        questions.push({

                            id: i + 1,

                            question: lines[i].trim()

                        });
                    }
                }
            }


            if (
                !Array.isArray(questions) ||
                questions.length === 0
            ) {

                throw new Error("No questions found.");
            }

            setOriginal(questions);

            setSelected(questions.map(q => q.id));

            setResults([]);

            setDuplicates(null);

        } catch (err) {

            console.error("Extraction Error:", err);

            if (err instanceof TypeError) {

                setError(
                    "Cannot connect to backend. Check FastAPI server and CORS."
                );

            } else {

                setError(err.message);
            }

        } finally {

            setLoading(false);
        }
    }


    // Select or unselect question

    function toggleQuestion(id) {

        if (selected.includes(id)) {

            setSelected(
                selected.filter(item => item !== id)
            );

        } else {

            setSelected([...selected, id]);
        }
    }


    // Generate similar questions

    async function generateQuestions() {

        setLoading(true);

        setError("");

        try {

            const questions = original.filter(
                q => selected.includes(q.id)
            );

            if (questions.length === 0) {

                throw new Error(
                    "Select source questions first."
                );
            }


            // Send questions to FastAPI

            const response = await fetch(
                `${API}/generate`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        questions: questions,

                        count: Number(count),

                        difficulty: difficulty,

                        question_type: type,

                        pattern: pattern,

                        language: language

                    })
                }
            );


            const data = await readResponse(response);

            console.log("Generated questions:", data);


            if (!Array.isArray(data.questions)) {

                throw new Error(
                    "Invalid backend response."
                );
            }

            setResults(data.questions);

            setDuplicates(
                data.duplicates_filtered ?? null
            );

            if (data.questions.length === 0) {

                setError(
                    "No new questions generated. Please try again."
                );
            }

        } catch (err) {

            console.error("Generation Error:", err);

            if (err instanceof TypeError) {

                setError(
                    "Cannot connect to backend. Check FastAPI server and CORS."
                );

            } else {

                setError(err.message);
            }

        } finally {

            setLoading(false);
        }
    }


    // Download generated questions

    function downloadQuestions() {

        const blob = new Blob(

            [JSON.stringify(results, null, 2)],

            { type: "application/json" }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "generated-questions.json";

        link.click();

        setTimeout(
            () => URL.revokeObjectURL(url),
            1000
        );
    }


    return (

        <main className="dashboard">

            {/* Navigation */}

            <nav className="navbar">

                <div className="brand">
                    questionai.
                </div>

                <div className="nav-links">

                    <a href="#overview">
                        Overview
                    </a>

                    <a href="#studio">
                        Studio
                    </a>

                    <a href="#results">
                        Question Bank
                    </a>

                </div>

                <div className="avatar">
                    S
                </div>

            </nav>


            {/* Dashboard Heading */}

            <header
                id="overview"
                className="heading"
            >

                <span className="eyebrow">

                    THE SIGNATURE EXPERIENCE

                </span>

                <h1 className="luxury-heading">

                    Intelligence, refined.

                </h1>

                <p>

                    A new dimension of question creation.

                </p>

            </header>


            {/* Signature Credit Card */}

            <section className="bento">

                <article className="glossy-card signature-card">

                    <div className="card-top">

                        <div className="chip">

                            <span></span>

                        </div>

                        <div className="card-mark">

                            <strong>Q.</strong>

                            <small>
                                LIQUID GOLD
                            </small>

                        </div>

                    </div>


                    <div className="card-content">

                        <h2>

                            QUESTION

                            <br />

                            INTELLIGENCE

                        </h2>

                        <small>

                            PRIVATE WORKSPACE

                        </small>

                    </div>


                    <div className="card-bottom">

                        <div>

                            <small>
                                SIGNATURE HOLDER
                            </small>

                            <div className="holder-name">

                                SANDEEP YADAV

                            </div>

                        </div>

                        <img
                            src="/pw-logo.png"
                            alt="Physics Wallah"
                            className="pw-logo"
                        />

                    </div>

                </article>


                {/* Statistics */}

                <div className="statistics">

                    <article className="glossy-card stat-card">

                        <span>
                            Extracted questions
                        </span>

                        <strong className="rose-text">

                            {String(original.length).padStart(2, "0")}

                        </strong>

                    </article>


                    <article className="glossy-card stat-card">

                        <span>
                            Generated questions
                        </span>

                        <strong className="gold-text">

                            {String(results.length).padStart(2, "0")}

                        </strong>

                    </article>


                    <article className="glossy-card stat-card">

                        <span>
                            Duplicates filtered
                        </span>

                        <strong className="yellow-text">

                            {duplicates ?? "—"}

                        </strong>

                    </article>

                </div>

            </section>


            {/* Creation Studio */}

            <section
                id="studio"
                className="glossy-card studio"
            >

                <span className="eyebrow">

                    01 / CREATION STUDIO

                </span>

                <h2>

                    Make something exceptional.

                </h2>

                <p>

                    Your source material. Infinite possibilities.

                </p>


                {/* PDF and Manual Input Tabs */}

                <div className="tabs">

                    <button

                        disabled={loading}

                        className={
                            mode === "pdf" ? "active" : ""
                        }

                        onClick={() => changeMode("pdf")}

                    >

                        Upload PDF

                    </button>


                    <button

                        disabled={loading}

                        className={
                            mode === "text" ? "active" : ""
                        }

                        onClick={() => changeMode("text")}

                    >

                        Manual input

                    </button>

                </div>


                <div className="workspace">


                    {/* Upload Section */}

                    <div className="source-section">

                        {mode === "pdf" ? (

                            <div

                                className="upload-area"

                                onDragOver={
                                    e => e.preventDefault()
                                }

                                onDrop={e => {

                                    e.preventDefault();

                                    if (!loading) {

                                        handleFile(
                                            e.dataTransfer.files[0]
                                        );
                                    }
                                }}

                            >

                                <div className="upload-icon">

                                    ↑

                                </div>

                                <h3>

                                    {file
                                        ? file.name
                                        : "Drop your question paper"}

                                </h3>

                                <p>

                                    PDF documents supported

                                </p>


                                <label className="browse-button">

                                    Browse files

                                    <input

                                        type="file"

                                        accept=".pdf"

                                        disabled={loading}

                                        onChange={e =>
                                            handleFile(
                                                e.target.files[0]
                                            )
                                        }

                                    />

                                </label>

                            </div>

                        ) : (

                            <textarea

                                placeholder="Enter one question per line..."

                                value={text}

                                disabled={loading}

                                onChange={e =>
                                    setText(e.target.value)
                                }

                            />

                        )}


                        <button

                            className="secondary extract-button"

                            disabled={loading}

                            onClick={extractQuestions}

                        >

                            {loading
                                ? "Processing..."
                                : "Extract questions"}

                        </button>

                    </div>


                    {/* Generation Settings */}

                    <div className="settings">

                        <label>

                            Questions per source

                            <select

                                value={count}

                                disabled={loading}

                                onChange={e =>
                                    setCount(Number(e.target.value))
                                }

                            >

                                <option value={1}>
                                    1 question
                                </option>

                                <option value={3}>
                                    3 questions
                                </option>

                                <option value={5}>
                                    5 questions
                                </option>

                                <option value={10}>
                                    10 questions
                                </option>

                            </select>

                        </label>


                        <label>

                            Difficulty

                            <select

                                value={difficulty}

                                disabled={loading}

                                onChange={e =>
                                    setDifficulty(e.target.value)
                                }

                            >

                                <option value="Same">
                                    Same as original
                                </option>

                                <option>Easy</option>

                                <option>Medium</option>

                                <option>Hard</option>

                            </select>

                        </label>


                        <label>

                            Question format

                            <select

                                value={type}

                                disabled={loading}

                                onChange={e =>
                                    setType(e.target.value)
                                }

                            >

                                <option value="Same">
                                    Same as original
                                </option>

                                <option>MCQ</option>

                                <option>Numerical</option>

                                <option>Subjective</option>

                            </select>

                        </label>


                        <label>

                            Generation pattern

                            <select

                                value={pattern}

                                disabled={loading}

                                onChange={e =>
                                    setPattern(e.target.value)
                                }

                            >

                                <option>
                                    Concept Based
                                </option>

                                <option>
                                    Similar Pattern
                                </option>

                                <option>
                                    Application Based
                                </option>

                            </select>

                        </label>


                        <label>

                            Language

                            <select

                                value={language}

                                disabled={loading}

                                onChange={e =>
                                    setLanguage(e.target.value)
                                }

                            >

                                <option>English</option>

                                <option>Hindi</option>

                                <option>Hinglish</option>

                            </select>

                        </label>

                    </div>

                </div>


                {/* Extracted Questions */}

                {original.length > 0 && (

                    <div className="extracted-questions">

                        <h3>

                            Select source questions

                        </h3>

                        {original.map(q => (

                            <label

                                className="source-question"

                                key={q.id}

                            >

                                <input

                                    type="checkbox"

                                    disabled={loading}

                                    checked={
                                        selected.includes(q.id)
                                    }

                                    onChange={() =>
                                        toggleQuestion(q.id)
                                    }

                                />

                                <span>

                                    {q.question}

                                </span>

                            </label>

                        ))}

                    </div>

                )}


                {/* Generate Button */}

                <button

                    className="primary"

                    disabled={
                        loading || selected.length === 0
                    }

                    onClick={generateQuestions}

                >

                    {loading ? (

                        <>

                            <span className="spinner"></span>

                            Processing...

                        </>

                    ) : (

                        "✦ Generate Question"

                    )}

                </button>


                {/* Display Backend Error */}

                {error && (

                    <p className="error" role="alert">

                        {error}

                    </p>

                )}

            </section>


            {/* Generated Questions */}

            <section
                id="results"
                className="results"
            >

                <div className="results-header">

                    <div>

                        <span className="eyebrow">

                            02 / QUESTION BANK

                        </span>

                        <h2>

                            Generated questions

                        </h2>

                    </div>


                    <button

                        className="secondary"

                        disabled={results.length === 0}

                        onClick={downloadQuestions}

                    >

                        Export JSON

                    </button>

                </div>


                {/* Empty State */}

                {results.length === 0 && (

                    <div className="glossy-card empty-state">

                        <div className="empty-icon">

                            ✦

                        </div>

                        <h3>

                            Your intelligence awaits.

                        </h3>

                        <p>

                            Generated questions will appear here.

                        </p>

                    </div>

                )}


                {/* Display Generated Questions */}

                {results.map((q, index) => (

                    <article

                        className="glossy-card question-card"

                        key={index}

                    >

                        <div className="question-header">

                            <small>

                                QUESTION {index + 1}

                            </small>

                            <span className="difficulty">

                                {q.difficulty || "Question"}

                            </span>

                        </div>


                        <h3>

                            {q.question}

                        </h3>

                        <p>

                            {q.topic || q.subject}

                        </p>


                        {/* MCQ Options */}

                        {Array.isArray(q.options) &&

                            q.options.map((option, i) => (

                                <div

                                    className="option"

                                    key={i}

                                >

                                    {option}

                                </div>

                            ))

                        }


                        {/* Answer and Explanation */}

                        <details className="answer">

                            <summary>

                                View answer and explanation

                            </summary>

                            <p>

                                Answer: {q.answer}

                            </p>

                            <p>

                                {q.explanation}

                            </p>

                        </details>

                    </article>

                ))}

            </section>


            {/* Footer */}

            <footer>

                <span>

                    PRECISION. INTELLIGENCE. EXCELLENCE WITH PW.

                </span>

                <span>

                    EST. 2026

                </span>

            </footer>

        </main>

    );
}

export default App;
