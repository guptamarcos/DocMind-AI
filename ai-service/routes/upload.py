from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from services.ingestion import ingest_pdf

router = APIRouter()


class UploadRequest(BaseModel):
    pdfId: str
    pdfPath: str


@router.post("/")
async def upload_pdf(data: UploadRequest):
    try:
        ingest_pdf(
            pdf_path=data.pdfPath,
            pdf_id=data.pdfId,
        )

        return {
            "success": True,
            "message": "PDF ingested successfully.",
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )
