from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from services.ingestion import ingest_pdf

router = APIRouter()

class UploadRequest(BaseModel):
    pdfId: str
    pdfPath: str


@router.post("/")
async def upload_pdf(request: UploadRequest):
    try:
        chunks = ingest_pdf(
            pdf_path=request.pdfPath,
            pdf_id=request.pdfId,
        )

        return {
            "success": True,
            "message": "PDF ingested successfully.",
            "data": {
                "pdfId": request.pdfId,
                "chunks": chunks,
            },
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )
