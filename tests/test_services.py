from app.services.ai_engine import ai_engine

def test_ai_engine_qa_lookup():
    res = ai_engine.answer_question("Which is the largest ocean?")
    assert "Pacific Ocean" in res["answer"]
    assert "Mariana Trench" in res["context"]

def test_ai_engine_concept_explanation():
    res = ai_engine.explain_concept("Pythagoras Theorem")
    assert res["concept"] == "Pythagoras Theorem"
    assert "a² + b² = c²" in res["summary"]

def test_ai_engine_quiz_generation():
    res = ai_engine.generate_quiz("SQL", difficulty="Beginner", num_questions=3)
    assert res["topic"] == "SQL"
    assert len(res["questions"]) == 3

def test_ai_engine_roadmap_generation():
    res = ai_engine.generate_roadmap("Python Data Science")
    assert res["topic"] == "Python Data Science"
    assert len(res["milestones"]) == 3
