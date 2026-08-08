from typing import List, Optional
from pydantic import BaseModel, Field

# Health Schema
class HealthResponse(BaseModel):
    status: str
    app_name: str
    version: str
    ai_engine_provider: str

# QA Schemas
class QARequest(BaseModel):
    question: str = Field(..., example="Which is the largest ocean?")
    subject: Optional[str] = Field(None, example="Geography")

class QAResponse(BaseModel):
    question: str
    answer: str
    context: str
    key_takeaways: List[str]
    follow_up_questions: List[str]

# Concept Schemas
class KeyTerm(BaseModel):
    term: str
    definition: str

class ConceptRequest(BaseModel):
    concept: str = Field(..., example="Pythagoras Theorem")
    target_audience: Optional[str] = Field("student", example="student")

class ConceptResponse(BaseModel):
    concept: str
    summary: str
    analogy: str
    detailed_explanation: str
    key_terms: List[KeyTerm]
    real_world_example: str

# Quiz Schemas
class QuizQuestion(BaseModel):
    id: int
    question: str
    options: List[str]
    correct_option_index: int
    explanation: str

class QuizRequest(BaseModel):
    topic: str = Field(..., example="Pythagoras Theorem")
    difficulty: Optional[str] = Field("Intermediate", example="Intermediate")
    num_questions: Optional[int] = Field(4, ge=1, le=10)

class QuizResponse(BaseModel):
    topic: str
    difficulty: str
    total_questions: int
    questions: List[QuizQuestion]

# Summarize Schemas
class SummarizeRequest(BaseModel):
    text: str = Field(..., min_length=20, example="Photosynthesis is the process by which green plants...")
    max_bullets: Optional[int] = Field(4, ge=2, le=10)

class SummarizeResponse(BaseModel):
    original_word_count: int
    summary_word_count: int
    executive_summary: str
    key_points: List[str]
    thesis_statement: str
    key_concepts: List[str]

# Roadmap Schemas
class Milestone(BaseModel):
    stage: str
    title: str
    duration: str
    topics: List[str]
    practice_project: str
    resources: List[str]

class RoadmapRequest(BaseModel):
    topic: str = Field(..., example="SQL")
    current_level: Optional[str] = Field("Beginner", example="Beginner")
    goal: Optional[str] = Field("Mastery", example="Mastery")

class RoadmapResponse(BaseModel):
    topic: str
    current_level: str
    total_estimated_hours: str
    summary: str
    milestones: List[Milestone]
