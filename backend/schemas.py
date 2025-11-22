from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class CharacterSheetBase(BaseModel):
    name: str
    description: Optional[str] = None
    aspects: Dict[str, Any] = {}
    skills: Dict[str, Any] = {}
    stunts: Dict[str, Any] = {}
    stress: Dict[str, Any] = {}
    consequences: Dict[str, Any] = {}
    extras: Dict[str, Any] = {}
    inventory: Dict[str, Any] = {}
    equipment: Dict[str, Any] = {}

class CharacterSheetCreate(CharacterSheetBase):
    pass

class CharacterSheet(CharacterSheetBase):
    id: int
    user_id: int
    class Config:
        orm_mode = True
