from pydantic import BaseModel
from typing import Optional, List
from enum import Enum


class Role(str, Enum):
    frontend = "frontend"
    backend = "backend"
    data_science = "data_science"
    system_design = "system_design"
    behavioral = "behavioral"


class Difficulty(str, Enum):
    easy = "easy"
    medium = "medium"
    hard = "hard"


# ── Session ────────────────────────────────────────────────────────────────────

class StartSessionRequest(BaseModel):
    role: Role
    difficulty: Difficulty
    num_questions: int = 5


class SessionResponse(BaseModel):
    session_id: str
    role: str
    difficulty: str
    total_questions: int


# ── Question ───────────────────────────────────────────────────────────────────

class QuestionResponse(BaseModel):
    question_id: str
    question: str
    category: str
    question_number: int
    total_questions: int


# ── Answer / Evaluation ────────────────────────────────────────────────────────

class SubmitAnswerRequest(BaseModel):
    session_id: str
    question_id: str
    answer: str


class EvaluationResponse(BaseModel):
    score: int                    # 0–10
    correctness: str              # narrative feedback on technical accuracy
    confidence_tip: str           # language/delivery coaching tip
    ideal_answer_hint: str        # key points a strong answer would include
    keywords_hit: List[str]       # keywords the user mentioned correctly
    keywords_missed: List[str]    # important keywords absent from the answer
    is_complete: bool             # whether the session is finished


# ── Results ────────────────────────────────────────────────────────────────────

class QuestionResult(BaseModel):
    question: str
    answer: str
    score: int
    correctness: str
    confidence_tip: str
    ideal_answer_hint: str
    keywords_hit: List[str]
    keywords_missed: List[str]


class SessionResultsResponse(BaseModel):
    session_id: str
    role: str
    difficulty: str
    overall_score: float
    correctness_avg: float
    results: List[QuestionResult]
