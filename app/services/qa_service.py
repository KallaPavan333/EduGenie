from app.api.schemas import QARequest, QAResponse, ConceptRequest, ConceptResponse
from app.services.ai_engine import ai_engine

class QAService:
    @staticmethod
    def process_qa(request: QARequest) -> QAResponse:
        result = ai_engine.answer_question(request.question, request.subject)
        return QAResponse(**result)

    @staticmethod
    def explain_concept(request: ConceptRequest) -> ConceptResponse:
        result = ai_engine.explain_concept(request.concept, request.target_audience)
        return ConceptResponse(**result)
