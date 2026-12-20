from fastapi import HTTPException

from app.repositories.work_repository import WorkRepository
from app.schemas.work import (
    WorkDetailResponse,
    WorkListResponse,
    WorkProjectDetail,
    WorkProjectListItem,
)


class WorkService:
    def __init__(self, repository: WorkRepository | None = None):
        self.repository = repository or WorkRepository()

    def get_projects(self, project_type: str | None) -> WorkListResponse:
        projects = self.repository.get_active_projects(project_type)
        return WorkListResponse(
            message="Work projects retrieved successfully",
            data=[WorkProjectListItem(**p) for p in projects],
        )

    def get_project(self, slug: str) -> WorkDetailResponse:
        project = self.repository.get_project_by_slug(slug)
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        return WorkDetailResponse(
            message="Project retrieved successfully",
            data=WorkProjectDetail(**project),
        )