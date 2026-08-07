from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_chroma import Chroma
from fastapi import HTTPException

from services.embedding import embeddings


def ingest_pdf(pdf_path: str, pdf_id: str):
    loader = PyMuPDFLoader(pdf_path)
    documents = loader.load()
    page_count = len(documents)
    if page_count > 500:
        raise HTTPException(
            status_code=400,
            detail=f"PDF has {page_count} pages. Maximum allowed is 500 pages.",
        )

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1024,
        chunk_overlap=256,
    )

    chunks = splitter.split_documents(documents)

    for index, chunk in enumerate(chunks):
        chunk.metadata["pdfId"] = str(pdf_id)
        chunk.metadata["chunk"] = index

    vector_store = Chroma(
        collection_name="docmind",
        persist_directory="./vector_db",
        embedding_function=embeddings,
    )

    vector_store.add_documents(chunks)

    return len(chunks)
