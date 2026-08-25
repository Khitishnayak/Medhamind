"""
Medhamind FastAPI Backend Service
Provides Advanced AI/ML Vector RAG, Emotion Probabilities, CBT Distortion Classification & Session State
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict, Any, List
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from ml_models import MedhamindAIMLEngine

app = FastAPI(
    title="Medhamind Python AI/ML API",
    description="Vector RAG Search, Emotion Probabilities & CBT Restructuring Service",
    version="2.0.0"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = MedhamindAIMLEngine()

class AnalyzeRequest(BaseModel):
    text: str
    context: Optional[str] = None

class RAGSearchRequest(BaseModel):
    query: str
    top_k: Optional[int] = 3

@app.get("/")
def root():
    return {
        "service": "Medhamind Python AI/ML Service",
        "status": "healthy",
        "features": ["Dense Vector RAG", "Emotion Probabilities", "CBT Distortion Classifier", "Dialogue State Tracker"]
    }

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "medhamind-ai-ml-engine"}

@app.post("/analyze")
@app.post("/ml/analyze")
def analyze_mental_health(payload: AnalyzeRequest):
    if not payload.text or not payload.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")
        
    result = engine.analyze_and_retrieve(payload.text)
    return {
        "success": True,
        "data": result
    }

@app.post("/ml/rag-search")
def vector_rag_search(payload: RAGSearchRequest):
    if not payload.query or not payload.query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty")
        
    results = engine.rag.search(payload.query, top_k=payload.top_k or 3)
    return {
        "success": True,
        "query": payload.query,
        "results": results
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
