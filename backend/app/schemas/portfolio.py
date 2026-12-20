from typing import Literal

from pydantic import BaseModel


class ProfileResponse(BaseModel):
    name: str
    headline: str
    highlighted_text: str
    description: str
    role: str
    profile_image_url: str | None = None
    resume_url: str | None = None


class ProjectResponse(BaseModel):
    number: str
    category: str
    name: str
    client: str
    role: str
    description: str
    technologies: str


class HomeData(BaseModel):
    profile: ProfileResponse
    projects: list[ProjectResponse]


class HomeResponse(BaseModel):
    status: Literal["success"] = "success"
    message: str
    data: HomeData


class ErrorResponse(BaseModel):
    status: Literal["error"] = "error"
    message: str

class SkillResponse(BaseModel):
    name: str
    level: int

class HighlightResponse(BaseModel):
    count: str
    label: str
    description: str
    technologies: list[str] = []

class AboutData(BaseModel):
    eyebrow: str
    headline: str
    description: list[str]
    location: str
    availability: str
    focus_areas: list[dict]
    skills: list[SkillResponse]
    highlights: list[HighlightResponse]

class AboutResponse(BaseModel):
    status: Literal["success"] = "success"
    message: str
    data: AboutData

