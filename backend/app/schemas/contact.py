from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ContactRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    
    category: Literal["job", "project", "hello"]
    name: str = Field(min_length=3, max_length=100)
    email: EmailStr
    message: str = Field(min_length=2, max_length=1000)