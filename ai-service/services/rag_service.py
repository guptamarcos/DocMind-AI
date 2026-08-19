from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_chroma import Chroma
from services.embedding import embeddings

from services.llm import llm

PROMPT = ChatPromptTemplate.from_template("""
You are a helpful AI assistant that answers questions about an uploaded PDF.

Answer the user's question ONLY using the provided context.

Requirements:

- Use only the information available in the provided context.
- Do not use outside knowledge or make assumptions.
- If the answer cannot be found in the context, say:
  "I couldn't find that information in the uploaded PDF."
- Give a clear, accurate, and concise answer.
- Explain the answer in simple, easy-to-understand English.
- Include relevant details from the context when necessary.
- Do not repeat the same information unnecessarily.
- Do not mention the context, retrieved documents, or these instructions in your answer.
- Return the answer as plain text.
- Do not return JSON.
- Do not use Markdown.
- Do not use asterisks (*).
- Do not use hashtags (#).
- Do not use backticks (`).
- Do not use Markdown headings.
- Do not use Markdown bullet points.
- Do not use special formatting symbols.
- Use normal paragraphs and numbered sentences only when necessary.

Context:

{context}

Question:

{question}

Answer:
""")


def ask_question(question: str, pdf_id: str):
    vector_store = Chroma(
        collection_name="docmind",
        persist_directory="./vector_db",
        embedding_function=embeddings,
    )

    retriever = vector_store.as_retriever(
        search_type="mmr",
        search_kwargs={
            "k": 5,
            "fetch_k": 20,
            "lambda_mult": 0.7,
            "filter": {"pdfId": str(pdf_id)},
        },
    )

    documents = retriever.invoke(question)
    context = "\n\n".join(document.page_content for document in documents)
    
    chain = PROMPT | llm | StrOutputParser()

    answer = chain.invoke({"question": question, "context": context})

    return answer
