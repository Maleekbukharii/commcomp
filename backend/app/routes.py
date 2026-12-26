"""The API endpoints."""

from datetime import UTC, datetime
from uuid import UUID, uuid4

from fastapi import APIRouter, HTTPException, status

from . import storage
from .analyzer import build_report
from .models import Analysis, AnalysisSummary, AnalyzeRequest, ErrorResponse, Health

router = APIRouter(
    prefix="/api",
    responses={422: {"model": ErrorResponse}, 500: {"model": ErrorResponse}},
)


@router.get("/health")
def health() -> Health:
    return Health()


@router.post("/analyze", status_code=status.HTTP_201_CREATED)
def analyze(brief: AnalyzeRequest) -> Analysis:
    analysis = Analysis(
        id=str(uuid4()),
        created_at=datetime.now(UTC),
        is_placeholder=True,
        brief=brief,
        report=build_report(brief),
    )
    storage.save_analysis(analysis)
    return analysis


@router.get("/analyses")
def list_analyses() -> list[AnalysisSummary]:
    return [AnalysisSummary.from_analysis(a) for a in storage.list_analyses()]


@router.get("/analyses/{analysis_id}", responses={404: {"model": ErrorResponse}})
def get_analysis(analysis_id: UUID) -> Analysis:
    analysis = storage.load_analysis(analysis_id)
    if analysis is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Analysis not found.")
    return analysis
