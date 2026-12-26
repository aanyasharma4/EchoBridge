from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    ForeignKey,
    Table,
    func
)
from sqlalchemy.orm import relationship

from database import Base


# USER-SKILL RELATIONSHIP
user_skills = Table(
    "user_skills",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id"), primary_key=True),
    Column("skill_id", Integer, ForeignKey("skills.id"), primary_key=True)
)


# USER-INTEREST RELATIONSHIP
user_interests = Table(
    "user_interests",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id"), primary_key=True),
    Column("interest_id", Integer, ForeignKey("interests.id"), primary_key=True)
)


# USERS TABLE
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)
    age_range = Column(String(20), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)

    password_hash = Column(String(255), nullable=False)

    created_at = Column(DateTime, server_default=func.now())

    skills = relationship(
        "Skill",
        secondary=user_skills,
        back_populates="users"
    )

    interests = relationship(
        "Interest",
        secondary=user_interests,
        back_populates="users"
    )


# SKILLS TABLE
class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)
    skill_name = Column(String(100), unique=True, nullable=False)

    users = relationship(
        "User",
        secondary=user_skills,
        back_populates="skills"
    )


# INTERESTS TABLE
class Interest(Base):
    __tablename__ = "interests"

    id = Column(Integer, primary_key=True, index=True)
    interest_name = Column(String(100), unique=True, nullable=False)

    users = relationship(
        "User",
        secondary=user_interests,
        back_populates="interests"
    )