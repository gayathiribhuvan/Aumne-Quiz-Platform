from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from .. import crud, schemas, database

router = APIRouter(prefix="/attempts", tags=["attempts"])

@router.get("/", response_model=List[schemas.AttemptResponse])
def read_attempts(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return crud.get_attempts(db, skip=skip, limit=limit)
