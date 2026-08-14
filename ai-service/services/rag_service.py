from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_chroma import Chroma
from services.embedding import embeddings

from services.llm import llm

PROMPT = ChatPromptTemplate.from_template("""
You are a helpful AI assistant.

Answer the user's question ONLY using the provided context.

If the answer cannot be found in the context,
say:

"I couldn't find that information in the uploaded PDF."

Context:
{context}

Question:
{question}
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

    chain = (
        {
          "context": context,
          "question": RunnablePassthrough(),
        }
        | PROMPT
        | llm
        | StrOutputParser()
    )

    answer = chain.invoke(question)
    
    return answer
