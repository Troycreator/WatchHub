from pydantic import BaseModel
from typing import Optional


class UserCreate(BaseModel):
    username: str
    email: str
    firebase_uid: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    firebase_uid: str
    avatar: Optional[str] = None

    class Config:
        from_attributes = True