from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["app_name"] == "EduGenie"

def test_qa_scenario_1():
    """Scenario 1: Student asks 'Which is the largest ocean?'"""
    response = client.post("/api/qa", json={"question": "Which is the largest ocean?"})
    assert response.status_code == 200
    data = response.json()
    assert "Pacific Ocean" in data["answer"]
    assert len(data["key_takeaways"]) > 0
    assert len(data["follow_up_questions"]) > 0

def test_explain_concept():
    response = client.post("/api/explain", json={"concept": "Pythagoras Theorem"})
    assert response.status_code == 200
    data = response.json()
    assert data["concept"] == "Pythagoras Theorem"
    assert "analogy" in data
    assert len(data["key_terms"]) > 0

def test_quiz_scenario_2():
    """Scenario 2: Quiz generation for Pythagoras Theorem"""
    response = client.post("/api/quiz", json={
        "topic": "Pythagoras Theorem",
        "difficulty": "Intermediate",
        "num_questions": 4
    })
    assert response.status_code == 200
    data = response.json()
    assert data["topic"] == "Pythagoras Theorem"
    assert data["total_questions"] == 4
    assert len(data["questions"]) == 4
    for q in data["questions"]:
        assert "question" in q
        assert len(q["options"]) == 4
        assert 0 <= q["correct_option_index"] <= 3

def test_summarize_text():
    sample_text = (
        "Photosynthesis is a process used by plants and other organisms to convert light energy into chemical energy. "
        "Chemical energy stored in carbohydrate molecules such as sugars is produced from carbon dioxide and water. "
        "Oxygen is released as a byproduct in most cases. Photosynthesis is largely responsible for producing and maintaining "
        "the oxygen content of the Earth's atmosphere."
    )
    response = client.post("/api/summarize", json={"text": sample_text, "max_bullets": 3})
    assert response.status_code == 200
    data = response.json()
    assert data["original_word_count"] > 10
    assert len(data["key_points"]) > 0
    assert len(data["key_concepts"]) > 0

def test_roadmap_scenario_3():
    """Scenario 3: Learning roadmap for SQL"""
    response = client.post("/api/roadmap", json={
        "topic": "SQL",
        "current_level": "Beginner",
        "goal": "Mastery"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["topic"] == "SQL"
    assert len(data["milestones"]) >= 3
    stages = [m["stage"] for m in data["milestones"]]
    assert "Beginner" in stages
    assert "Intermediate" in stages
    assert "Advanced" in stages
