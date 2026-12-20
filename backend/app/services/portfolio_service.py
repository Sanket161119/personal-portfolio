from fastapi import HTTPException

from app.repositories.portfolio_repository import PortfolioRepository
from app.schemas.portfolio import (
    HomeData,
    HomeResponse,
    ProfileResponse,
    ProjectResponse,
    AboutData,
    AboutResponse,
    SkillResponse,
    HighlightResponse
)


class PortfolioService:
    def __init__(self, repository: PortfolioRepository | None = None):
        self.repository = repository or PortfolioRepository()

    def get_home(self) -> HomeResponse:
        profile = self.repository.get_active_profile()
        if not profile:
            raise HTTPException(status_code=404, detail="Portfolio profile not found")

        projects = self.repository.get_active_projects()
        return HomeResponse(
            status="success",
            message="Portfolio home data retrieved successfully",
            data=HomeData(
                profile=ProfileResponse(**profile),
                projects=[ProjectResponse(**project) for project in projects],
            ),
        )
    def get_about(self) -> AboutResponse:
        about = self.repository.get_active_about()

        if not about:
            raise  HTTPException(
                status_code=404,
                detail="About profile not found"
            )

        skills = self.repository.get_active_skills()
        highlights = self.repository.get_active_highlights()

        return AboutResponse(
            status="success",
            message="About page data retrieved successfully",
            data=AboutData(
                **about,
                skills=[SkillResponse(**skill) for skill in skills],
                highlights=[HighlightResponse(**highlight)
                            for highlight in highlights
                ],
            ),
        )