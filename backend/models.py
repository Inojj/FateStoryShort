from sqlalchemy import Column, Integer, String, ForeignKey, JSON
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)

    sheets = relationship("CharacterSheet", back_populates="owner")

class CharacterSheet(Base):
    __tablename__ = "character_sheets"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, index=True)
    description = Column(String, nullable=True)
    aspects = Column(JSON, default={})
    skills = Column(JSON, default={})
    stunts = Column(JSON, default={})
    stress = Column(JSON, default={})
    consequences = Column(JSON, default={})
    extras = Column(JSON, default={})
    inventory = Column(JSON, default={})
    equipment = Column(JSON, default={})

    owner = relationship("User", back_populates="sheets")
