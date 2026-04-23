import pytest

def test_create_quiz(client):
    response = client.post(
        "/quizzes/",
        json={
            "title": "Test Quiz",
            "questions": [
                {"text": "Q1", "answer": "A1"},
                {"text": "Q2", "answer": "A2"}
            ]
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test Quiz"
    assert len(data["questions"]) == 2

def test_duplicate_attempt_prevention(client):
    # Create a quiz
    client.post(
        "/quizzes/",
        json={
            "title": "Dup Test",
            "questions": [{"text": "Q1", "answer": "A1"}]
        }
    )
    
    # First attempt: "user1", session "sid1"
    response1 = client.post(
        "/quizzes/1/attempt",
        json={"user_name": "user1", "quiz_id": 1, "session_id": "sid1", "answers": [{"question_id": 1, "answer": "A1"}]}
    )
    assert response1.status_code == 200
    
    # Second attempt: SAME name "user1", DIFFERENT session "sid2" (should block)
    response2 = client.post(
        "/quizzes/1/attempt",
        json={"user_name": "user1", "quiz_id": 1, "session_id": "sid2", "answers": [{"question_id": 1, "answer": "A1"}]}
    )
    assert response2.status_code == 400
    assert "Already attempted. Block reason: Name Match" in response2.json()["detail"]
    
    # Third attempt: NORMALIZED name " USER1 ", DIFFERENT session "sid3" (should block)
    response3 = client.post(
        "/quizzes/1/attempt",
        json={"user_name": " USER1 ", "quiz_id": 1, "session_id": "sid3", "answers": [{"question_id": 1, "answer": "A1"}]}
    )
    assert response3.status_code == 400
    assert "Already attempted. Block reason: Name Match" in response3.json()["detail"]

def test_score_calculation(client):
    client.post(
        "/quizzes/",
        json={
            "title": "Score Test",
            "questions": [
                {"text": "Q1", "answer": "correct"},
                {"text": "Q2", "answer": "correct"}
            ]
        }
    )
    
    # 50% score - answering one correctly and one incorrectly
    # Even if we send Question 2 first, it should score correctly because of ID matching
    response = client.post(
        "/quizzes/1/attempt",
        json={
            "user_name": "user1", 
            "quiz_id": 1, 
            "session_id": "sid3",
            "answers": [
                {"question_id": 2, "answer": "wrong"},
                {"question_id": 1, "answer": "correct"}
            ]
        }
    )
    assert response.status_code == 200
    assert response.json()["score"] == 50

def test_randomization(client):
    client.post(
        "/quizzes/",
        json={
            "title": "Rand Test",
            "questions": [
                {"text": "Q1", "answer": "A1"},
                {"text": "Q2", "answer": "A2"},
                {"text": "Q3", "answer": "A3"},
                {"text": "Q4", "answer": "A4"},
                {"text": "Q5", "answer": "A5"}
            ]
        }
    )
    
    # Fetch questions multiple times and see if order differs
    orders = []
    for _ in range(5):
        resp = client.get("/quizzes/1/questions")
        orders.append([q["text"] for q in resp.json()])
    
    # Check if at least one order is different (statistically likely for 5 questions)
    all_same = all(o == orders[0] for o in orders)
    assert not all_same
