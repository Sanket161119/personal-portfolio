from typing import Literal

from pydantic import BaseModel


class WorkProjectListItem(BaseModel):
    slug: str
    name: str
    category: str
    project_type: str
    role: str
    client: str
    description: str
    technologies: list[str] = []
    accent: str

class WorkProjectDetail(BaseModel):
    subtitle: str | None = None
    domain: str | None = None
    overview: str | None = None
    challenge: str | None = None
    solution: str | None = None
    key_features: list[str] = []
    contributions: list[str] = []
    business_impact: str | None = None

class WorkListResponse(BaseModel):
    status: Literal["success"] = "success"
    message: str
    data: list[WorkProjectListItem]

class WorkDetailResponse(BaseModel):
    status: Literal["success"] = "success"
    message: str
    data: WorkProjectDetail