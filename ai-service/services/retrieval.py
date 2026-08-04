from langchain_chroma import Chroma

from services.embedding import embeddings


def get_retriever(pdf_id: str):

    vector_store = Chroma(
        collection_name="docmind",
        persist_directory="./vector_db",
        embedding_function=embeddings,
    )

    return vector_store.as_retriever(
        search_type="mmr",
        search_kwargs={
            "k": 5,
            "fetch_k": 20,
            "lambda_mult": 0.7,
            "filter": {
                "pdfId": str(pdf_id)
            }
        }
    )


def retrieve_documents(question: str, pdf_id: str):

    retriever = get_retriever(pdf_id)

    documents = retriever.invoke(question)

    return documents