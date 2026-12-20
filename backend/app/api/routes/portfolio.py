from fastapi import APIRouter

from app.schemas.portfolio import HomeResponse, AboutResponse
from app.services.portfolio_service import PortfolioService


router = APIRouter(prefix="/api/portfolio", tags=["Portfolio"])
portfolio_service = PortfolioService()


@router.get("/home", response_model=HomeResponse)
def get_home() -> HomeResponse:
    return portfolio_service.get_home()

@router.get("/about", response_model=AboutResponse)
def get_about() -> AboutResponse:
    return portfolio_service.get_about()