from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from services.rag_service import ask_question

router = APIRouter()

class ChatRequest(BaseModel):
  pdfId: str
  question: str


@router.post("/")
async def chat(data: ChatRequest):
    try:
        answer = ask_question(
            question=data.question,
            pdf_id=data.pdfId,
        )

        return {
            "success": True,
            "data": {
                "answer": answer
            }
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )