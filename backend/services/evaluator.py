"""
AI Evaluator — uses OpenAI to score and provide feedback on interview answers.
Falls back to a heuristic scorer if no API key is configured.
"""

import json
import os
import re
from openai import AsyncOpenAI
from dotenv import load_dotenv

load_dotenv()

_client: AsyncOpenAI | None = None


def _get_client() -> AsyncOpenAI | None:
    key = os.getenv("OPENAI_API_KEY", "")
    if not key or key.startswith("sk-your"):
        return None
    global _client
    if _client is None:
        _client = AsyncOpenAI(api_key=key)
    return _client


# ── System prompt ──────────────────────────────────────────────────────────────

SYSTEM_PROMPT = """\
You are an expert technical interview coach evaluating a candidate's answer.
Respond ONLY with a valid JSON object — no markdown, no extra text.

The JSON must have exactly these keys:
{
  "score": <integer 0-10>,
  "correctness": "<2-4 sentence assessment of technical accuracy>",
  "confidence_tip": "<1-2 sentence coaching tip on delivery, phrasing, or confidence>",
  "ideal_answer_hint": "<2-3 sentence summary of what a strong answer would cover>",
  "keywords_hit": ["<keyword>", ...],
  "keywords_missed": ["<keyword>", ...]
}

Scoring guide:
  9-10 = Comprehensive, accurate, clear with good examples
  7-8  = Mostly correct, minor gaps
  5-6  = Partially correct, key concepts missing
  3-4  = Significant misunderstandings
  0-2  = Off-topic or essentially blank
"""


def _build_user_prompt(role: str, question: str, answer: str, keywords: list[str]) -> str:
    return f"""\
Role being interviewed for: {role.replace("_", " ").title()}
Interview question: {question}
Candidate's answer: {answer}
Expected keyword hints (use these to populate keywords_hit / keywords_missed): {json.dumps(keywords)}
"""


# ── Main evaluation function ───────────────────────────────────────────────────

async def evaluate_answer(
    role: str,
    question: str,
    answer: str,
    keywords: list[str],
) -> dict:
    """
    Returns a dict with keys: score, correctness, confidence_tip,
    ideal_answer_hint, keywords_hit, keywords_missed.
    """
    client = _get_client()

    if client:
        return await _openai_evaluate(client, role, question, answer, keywords)
    else:
        return _heuristic_evaluate(answer, keywords)


async def _openai_evaluate(
    client: AsyncOpenAI,
    role: str,
    question: str,
    answer: str,
    keywords: list[str],
) -> dict:
    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": _build_user_prompt(role, question, answer, keywords)},
            ],
            temperature=0.3,
            max_tokens=600,
        )
        raw = response.choices[0].message.content.strip()
        # Strip markdown code fences if present
        raw = re.sub(r"^```json\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
        return json.loads(raw)
    except Exception as exc:
        print(f"[evaluator] OpenAI error: {exc} — falling back to heuristic")
        return _heuristic_evaluate(answer, keywords)


def _heuristic_evaluate(answer: str, keywords: list[str]) -> dict:
    """Simple keyword-match fallback when no API key is set."""
    answer_lower = answer.lower()
    hit = [kw for kw in keywords if kw.lower() in answer_lower]
    missed = [kw for kw in keywords if kw.lower() not in answer_lower]

    ratio = len(hit) / max(len(keywords), 1)
    word_count = len(answer.split())

    # Penalise very short answers
    length_factor = min(1.0, word_count / 30)
    raw_score = ratio * 10 * length_factor
    score = max(1, min(10, round(raw_score)))

    if score >= 8:
        correctness = "Your answer covers the key concepts well and demonstrates solid understanding."
    elif score >= 5:
        correctness = "Your answer touches on some important points but is missing a few key concepts."
    else:
        correctness = "Your answer is incomplete or misses several critical concepts for this topic."

    confidence_tip = (
        "Try to structure your answer with a brief definition first, then an example, "
        "and finish with a trade-off or real-world use case. This shows depth and confidence."
    )
    ideal_answer_hint = (
        f"A strong answer would naturally incorporate: {', '.join(keywords[:5])}. "
        "Aim to connect each concept with a concrete example or scenario."
    )

    return {
        "score": score,
        "correctness": correctness,
        "confidence_tip": confidence_tip,
        "ideal_answer_hint": ideal_answer_hint,
        "keywords_hit": hit,
        "keywords_missed": missed,
    }
