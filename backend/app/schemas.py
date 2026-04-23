from pydantic import BaseModel
from typing import List, Optional

class QuestionBase(BaseModel):
    text: str
    answer: str

class QuestionCreate(QuestionBase):
    pass

class QuestionResponse(BaseModel):
    id: int
    text: str
    # Answer omitted for "Take Quiz" view, but included in schema if needed
    
    model_config = {"from_attributes": True}

class QuizBase(BaseModel):
    title: str

class QuizCreate(QuizBase):
    questions: List[QuestionCreate]

class QuizResponse(QuizBase):
    id: int
    questions: List[QuestionResponse]

    model_config = {"from_attributes": True}

class QuestionAnswer(BaseModel):
    question_id: int
    answer: str

class AttemptBase(BaseModel):
    user_name: str
    quiz_id: int
    session_id: Optional[str] = None

class AttemptCreate(AttemptBase):
    answers: List[QuestionAnswer]

class AttemptResponse(AttemptBase):
    id: int
    score: int
    quiz_title: Optional[str] = None

    model_config = {"from_attributes": True}

class QuizSimpleResponse(QuizBase):
    id: int
    
    model_config = {"from_attributes": True}
