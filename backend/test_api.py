
from groq import Groq
from dotenv import load_dotenv
from pathlib import Path

import os
import time

load_dotenv(
    Path(__file__).parent / ".env",
    override=True
)

api_key = os.getenv("GROQ_API_KEY")

model = os.getenv(
    "GROQ_MODEL",
    "openai/gpt-oss-20b"
)

print("API Key Found:", bool(api_key))
print("Model:", model)

client = Groq(
    api_key=api_key,
    timeout=17.0,
    max_retries=0
)

start = time.perf_counter()

response = client.chat.completions.create(

    model=model,

    reasoning_effort="low",

    temperature=0.4,

    max_completion_tokens=3000,

    messages=[
        {
            "role": "user",
            "content": """
            Generate 5 Python MCQ questions.
            Include four options, correct answers
            and short explanations.
            """
        }
    ]
)

end = time.perf_counter()

print("\nGenerated Questions:\n")

print(response.choices[0].message.content)

print(
    "\nProcessing Time:",
    round(end - start, 2),
    "seconds"
)