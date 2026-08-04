from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from services.rag_service import ask_question

router = APIRouter()

class ChatRequest(BaseModel):
  pdfId: str
  question: str


@router.post("/")
async def chat(request: ChatRequest):
    try:
        answer = ask_question(
            question=request.question,
            pdf_id=request.pdfId,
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