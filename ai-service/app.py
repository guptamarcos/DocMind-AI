import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

from routes.upload import router as upload_router
from routes.chat import router as chat_router

app = FastAPI(
    title="DocMind AI",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        os.getenv("BACKEND_URL"),
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router,prefix="/api/v1/upload")

app.include_router(chat_router,prefix="/api/v1/chat",)


@app.get("/")
async def root():
    return {
        "success": True,
        "message": "DocMind AI FastAPI Server Running 🚀",
    }
