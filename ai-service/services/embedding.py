from dotenv import load_dotenv
load_dotenv()

import os
from langchain_huggingface import HuggingFaceEmbeddings


def get_embeddings():
  api_key = os.getenv("GROQ_API_KEY")

  if not api_key:
    raise ValueError("GROQ_API_KEY not found in environment variables.")

  return HuggingFaceEmbeddings(
    model_name="BAAI/bge-base-en-v1.5",
    encode_kwargs={"normalize_embeddings": True},
  )


embeddings = get_embeddings()