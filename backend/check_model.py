from groq import Groq
from dotenv import load_dotenv
from pathlib import Path
import os

load_dotenv(
    Path(__file__).parent / ".env",
    override=True
)

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

models = client.models.list()

print("Available Models:")

for model in models.data:
    print(model.id)