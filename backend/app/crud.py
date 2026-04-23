import random
from typing import List, Optional
from sqlalchemy.orm import Session
from . import models, schemas

def get_quiz(db: Session, quiz_id: int):
    return db.query(models.Quiz).filter(models.Quiz.id == quiz_id).first()

def get_quizzes(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Quiz).offset(skip).limit(limit).all()

def delete_quiz(db: Session, quiz_id: int):
    db_quiz = db.query(models.Quiz).filter(models.Quiz.id == quiz_id).first()
    if db_quiz:
        db.delete(db_quiz)
        db.commit()
    return db_quiz

def create_quiz(db: Session, quiz: schemas.QuizCreate):
    db_quiz = models.Quiz(title=quiz.title)
    db.add(db_quiz)
    db.commit()
    db.refresh(db_quiz)
    
    for q in quiz.questions:
        db_question = models.Question(quiz_id=db_quiz.id, text=q.text, answer=q.answer)
        db.add(db_question)
    
    db.commit()
    db.refresh(db_quiz)
    return db_quiz

def get_randomized_questions(db: Session, quiz_id: int):
    questions = db.query(models.Question).filter(models.Question.quiz_id == quiz_id).all()
    # Randomize for each attempt fetch
    random.shuffle(questions)
    return questions

# Function removed as it was replaced by get_existing_attempt_fixed

# Final refined deduplication logic with diagnostics and anti-collision
def get_existing_attempt_fixed(db: Session, session_id: Optional[str], user_name: str, quiz_id: int):
    # Normalize input
    normalized_name = user_name.strip().lower()
    
    from sqlalchemy import func
    # Base filter for this specific quiz
    query = db.query(models.Attempt).filter(models.Attempt.quiz_id == quiz_id)
    
    # 1. HARD BLOCK: Check by session_id first (High certainty of same device)
    if session_id:
        sid_clean = str(session_id).lower().strip()
        is_invalid_sid = sid_clean in ["null", "undefined", "none", ""] or len(sid_clean) < 10
        
        if not is_invalid_sid:
            session_match = query.filter(models.Attempt.session_id == session_id).first()
            if session_match:
                # Same session = definitely same user/device
                return session_match, "HARD_BLOCK_SESSION"
            
    # 2. SOFT WARN: Check by normalized name (Potential collision or different session)
    # We only check this if the session didn't match
    name_match = query.filter(func.lower(func.trim(models.Attempt.user_name)) == normalized_name).first()
    if name_match:
        return name_match, "SOFT_WARN_NAME"
        
    return None, None

def create_attempt(db: Session, attempt: schemas.AttemptCreate):
    # Fetch all questions for this quiz to compare answers
    questions = db.query(models.Question).filter(models.Question.quiz_id == attempt.quiz_id).all()
    question_map = {q.id: q for q in questions}
    
    correct_count = 0
    for ans in attempt.answers:
        q = question_map.get(ans.question_id)
        if q and ans.answer.strip().lower() == q.answer.strip().lower():
            correct_count += 1
    
    score = int((correct_count / len(questions)) * 100) if questions else 0
    
    # Normalizing on storage side as well
    db_attempt = models.Attempt(
        quiz_id=attempt.quiz_id,
        user_name=attempt.user_name.strip().lower(), # Stored normalized for consistent lookup
        session_id=attempt.session_id,
        score=score
    )
    db.add(db_attempt)
    db.commit()
    db.refresh(db_attempt)
    return db_attempt

def get_attempts(db: Session, skip: int = 0, limit: int = 100):
    attempts = db.query(models.Attempt).offset(skip).limit(limit).all()
    # Enrich with quiz titles manually for simple serialization
    for attempt in attempts:
        if attempt.quiz:
            attempt.quiz_title = attempt.quiz.title
    return attempts
