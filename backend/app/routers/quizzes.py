from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import crud, schemas, database

router = APIRouter(prefix="/quizzes", tags=["quizzes"])

@router.post("/", response_model=schemas.QuizResponse)
def create_quiz(quiz: schemas.QuizCreate, db: Session = Depends(database.get_db)):
    return crud.create_quiz(db=db, quiz=quiz)

@router.get("/", response_model=List[schemas.QuizSimpleResponse])
def read_quizzes(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return crud.get_quizzes(db, skip=skip, limit=limit)

@router.get("/{quiz_id}/questions", response_model=List[schemas.QuestionResponse])
def get_quiz_questions(quiz_id: int, db: Session = Depends(database.get_db)):
    db_quiz = crud.get_quiz(db, quiz_id=quiz_id)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    # Randomize questions for each attempt fetch
    return crud.get_randomized_questions(db, quiz_id=quiz_id)

@router.post("/{quiz_id}/attempt", response_model=schemas.AttemptResponse)
def attempt_quiz(quiz_id: int, attempt: schemas.AttemptCreate, db: Session = Depends(database.get_db)):
    if attempt.quiz_id != quiz_id:
        raise HTTPException(status_code=400, detail="Quiz ID mismatch")
    
    # Prevent duplicate attempts with prioritized logic (Session > Name)
    existing_attempt, reason = crud.get_existing_attempt_fixed(db, session_id=attempt.session_id, user_name=attempt.user_name, quiz_id=quiz_id)
    if existing_attempt:
        if reason == "HARD_BLOCK_SESSION":
            msg = "You've already taken this quiz on this device."
        else:
            msg = f"This name ('{attempt.user_name}') was used before for this quiz. Are you sure this is you? Please use a more specific name if not."
        
        raise HTTPException(
            status_code=409, 
            detail=msg
        )
    
    db_quiz = crud.get_quiz(db, quiz_id=quiz_id)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    return crud.create_attempt(db=db, attempt=attempt)
@router.delete("/{quiz_id}")
def delete_quiz(quiz_id: int, db: Session = Depends(database.get_db)):
    db_quiz = crud.delete_quiz(db, quiz_id=quiz_id)
    if db_quiz is None:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return {"message": "Quiz deleted successfully"}
