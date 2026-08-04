from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough

from services.llm import llm
from services.retrieval import get_retriever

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


def format_docs(documents):
  return "\n\n".join(document.page_content for document in documents)


def get_rag_chain(pdf_id: str):
  retriever = get_retriever(pdf_id)

  chain = (
    {
        "context": retriever | format_docs,
        "question": RunnablePassthrough(),
      }
      | PROMPT
      | llm
      | StrOutputParser()
  )

  return chain


def ask_question(question: str, pdf_id: str):
  chain = get_rag_chain(pdf_id)
  answer = chain.invoke(question)
  return answer
