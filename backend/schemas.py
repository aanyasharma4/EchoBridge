from pydantic import BaseModel, EmailStr, Field
from typing import List


class UserRegister(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    age_range: str
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    skills: List[str] = []
    interests: List[str] = []


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    age_range: str
    email: EmailStr
    skills: List[str]
    interests: List[str]

    class Config:
        from_attributes = True


class ProfileUpdate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    age_range: str
    skills: List[str]
    interests: List[str]