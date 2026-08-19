from groq import Groq
from dotenv import load_dotenv

load_dotenv()
import os 

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

models = client.models.list()

for model in models.data:
    print(model.id)