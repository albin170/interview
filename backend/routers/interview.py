"""
Interview router — all /api/interview endpoints.
"""

import uuid
from fastapi import APIRouter, HTTPException
from models.schemas import (
    StartSessionRequest, SessionResponse,
    QuestionResponse, SubmitAnswerRequest, EvaluationResponse,
    SessionResultsResponse, QuestionResult,
)
from services.question_bank import get_questions
from services.evaluator import evaluate_answer

router = APIRouter(prefix="/api/interview", tags=["interview"])

# In-memory session store: session_id → session dict
_sessions: dict[str, dict] = {}


# ── Start session ──────────────────────────────────────────────────────────────

@router.post("/session/start", response_model=SessionResponse)
async def start_session(body: StartSessionRequest):
    session_id = str(uuid.uuid4())
    questions = get_questions(body.role.value, body.difficulty.value, body.num_questions)

    if not questions:
        raise HTTPException(status_code=400, detail="No questions found for this role/difficulty combination.")

    _sessions[session_id] = {
        "role": body.role.value,
        "difficulty": body.difficulty.value,
        "questions": questions,
        "current_index": 0,
        "answers": [],  # list of {question, answer, evaluation}
    }

    return SessionResponse(
        session_id=session_id,
        role=body.role.value,
        difficulty=body.difficulty.value,
        total_questions=len(questions),
    )


# ── Get next question ──────────────────────────────────────────────────────────

@router.get("/question", response_model=QuestionResponse)
async def get_question(session_id: str):
    session = _get_session(session_id)
    idx = session["current_index"]
    questions = session["questions"]

    if idx >= len(questions):
        raise HTTPException(status_code=410, detail="Session complete — no more questions.")

    q = questions[idx]
    return QuestionResponse(
        question_id=q["id"],
        question=q["question"],
        category=q["category"],
        question_number=idx + 1,
        total_questions=len(questions),
    )


# ── Submit answer ──────────────────────────────────────────────────────────────

@router.post("/answer", response_model=EvaluationResponse)
async def submit_answer(body: SubmitAnswerRequest):
    session = _get_session(body.session_id)

    # Find the question being answered
    questions = session["questions"]
    q = next((x for x in questions if x["id"] == body.question_id), None)
    if q is None:
        raise HTTPException(status_code=404, detail="Question not found in this session.")

    evaluation = await evaluate_answer(
        role=session["role"],
        question=q["question"],
        answer=body.answer,
        keywords=q.get("keywords", []),
    )

    # Store result and advance index
    session["answers"].append({
        "question": q["question"],
        "answer": body.answer,
        "evaluation": evaluation,
    })
    session["current_index"] += 1
    is_complete = session["current_index"] >= len(questions)

    return EvaluationResponse(
        **evaluation,
        is_complete=is_complete,
    )


# ── Session results ────────────────────────────────────────────────────────────

@router.get("/results", response_model=SessionResultsResponse)
async def get_results(session_id: str):
    session = _get_session(session_id)

    if not session["answers"]:
        raise HTTPException(status_code=400, detail="No answers recorded yet.")

    results = [
        QuestionResult(
            question=a["question"],
            answer=a["answer"],
            score=a["evaluation"]["score"],
            correctness=a["evaluation"]["correctness"],
            confidence_tip=a["evaluation"]["confidence_tip"],
            ideal_answer_hint=a["evaluation"]["ideal_answer_hint"],
            keywords_hit=a["evaluation"]["keywords_hit"],
            keywords_missed=a["evaluation"]["keywords_missed"],
        )
        for a in session["answers"]
    ]

    scores = [r.score for r in results]
    overall = round(sum(scores) / len(scores), 1)

    return SessionResultsResponse(
        session_id=session_id,
        role=session["role"],
        difficulty=session["difficulty"],
        overall_score=overall,
        correctness_avg=overall,
        results=results,
    )


# ── Helper ─────────────────────────────────────────────────────────────────────

def _get_session(session_id: str) -> dict:
    session = _sessions.get(session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found.")
    return session
