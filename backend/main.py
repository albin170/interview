"""
AI Interview Simulator — FastAPI backend entrypoint.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.interview import router as interview_router

app = FastAPI(
    title="AI Interview Simulator API",
    description="Mock interview backend with AI-powered answer evaluation.",
    version="1.0.0",
)

# Allow the Vite dev server and any localhost origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interview_router)


@app.get("/health")
async def health():
    return {"status": "ok"}
