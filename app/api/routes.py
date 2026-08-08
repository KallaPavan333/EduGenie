from fastapi import APIRouter, HTTPException, status
from app.core.config import settings
from app.api.schemas import (
    HealthResponse,
    QARequest, QAResponse,
    ConceptRequest, ConceptResponse,
    QuizRequest, QuizResponse,
    SummarizeRequest, SummarizeResponse,
    RoadmapRequest, RoadmapResponse
)
from app.services.qa_service import QAService
from app.services.quiz_service import QuizService
from app.services.summary_service import SummaryService
from app.services.roadmap_service import RoadmapService

router = APIRouter()

@router.get("/health", response_model=HealthResponse, tags=["System"])
async def health_check():
    return HealthResponse(
        status="healthy",
        app_name=settings.PROJECT_NAME,
        version=settings.PROJECT_VERSION,
        ai_engine_provider=settings.DEFAULT_LLM_PROVIDER
    )

@router.post("/qa", response_model=QAResponse, tags=["Educational AI"])
async def answer_question(request: QARequest):
    """
    Intelligent Question Answering endpoint.
    Example: 'Which is the largest ocean?' -> Pacific Ocean answer with context.
    """
    try:
        return QAService.process_qa(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process QA request: {str(e)}")

@router.post("/explain", response_model=ConceptResponse, tags=["Educational AI"])
async def explain_concept(request: ConceptRequest):
    """
    Simplified Concept Explanation endpoint with analogies, breakdown & key terms.
    """
    try:
        return QAService.explain_concept(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to explain concept: {str(e)}")

@router.post("/quiz", response_model=QuizResponse, tags=["Educational AI"])
async def generate_quiz(request: QuizRequest):
    """
    AI-Powered Quiz Generator for self-evaluation.
    Example: 'Pythagoras Theorem' -> 4 multiple-choice questions with answer keys & explanations.
    """
    try:
        return QuizService.generate_quiz(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate quiz: {str(e)}")

@router.post("/summarize", response_model=SummarizeResponse, tags=["Educational AI"])
async def summarize_text(request: SummarizeRequest):
    """
    Educational Text Summarizer extracting executive summaries, bullet points & thesis statement.
    """
    try:
        return SummaryService.summarize_text(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to summarize text: {str(e)}")

@router.post("/roadmap", response_model=RoadmapResponse, tags=["Educational AI"])
async def generate_roadmap(request: RoadmapRequest):
    """
    Personalized Learning Path Recommendation endpoint.
    Example: 'SQL' -> Visual timeline covering Beginner, Intermediate, Advanced milestones.
    """
    try:
        return RoadmapService.generate_roadmap(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate learning roadmap: {str(e)}")
