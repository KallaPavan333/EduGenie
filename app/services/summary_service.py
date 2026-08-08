from app.api.schemas import SummarizeRequest, SummarizeResponse
from app.services.ai_engine import ai_engine

class SummaryService:
    @staticmethod
    def summarize_text(request: SummarizeRequest) -> SummarizeResponse:
        result = ai_engine.summarize_text(
            text=request.text,
            max_bullets=request.max_bullets
        )
        return SummarizeResponse(**result)
