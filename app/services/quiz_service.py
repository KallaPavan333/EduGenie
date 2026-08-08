from app.api.schemas import QuizRequest, QuizResponse
from app.services.ai_engine import ai_engine

class QuizService:
    @staticmethod
    def generate_quiz(request: QuizRequest) -> QuizResponse:
        result = ai_engine.generate_quiz(
            topic=request.topic,
            difficulty=request.difficulty,
            num_questions=request.num_questions
        )
        return QuizResponse(**result)
