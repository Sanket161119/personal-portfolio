from typing import Literal

from fastapi import APIRouter

from app.schemas.work import WorkDetailResponse, WorkListResponse
from app.services.work_service import WorkService


router = APIRouter(prefix="/api/portfolio/work", tags=["Work"])
work_service = WorkService()


@router.get("", response_model=WorkListResponse)
def list_projects(
    types: Literal["professional", "personal"] | None = None,
) -> WorkListResponse:
    return work_service.get_projects(types)


@router.get("/{slug}", response_model=WorkDetailResponse)
def get_project(slug: str) -> WorkDetailResponse:
    return work_service.get_project(slug)