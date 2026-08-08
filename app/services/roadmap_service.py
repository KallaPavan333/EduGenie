from app.api.schemas import RoadmapRequest, RoadmapResponse
from app.services.ai_engine import ai_engine

class RoadmapService:
    @staticmethod
    def generate_roadmap(request: RoadmapRequest) -> RoadmapResponse:
        result = ai_engine.generate_roadmap(
            topic=request.topic,
            current_level=request.current_level,
            goal=request.goal
        )
        return RoadmapResponse(**result)
