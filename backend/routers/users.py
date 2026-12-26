from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from database import get_db
from models_db import User, Skill, Interest
from schemas import UserRegister, UserLogin
from auth import (
    hash_password,
    verify_password,
    create_access_token,
    verify_access_token
)

router = APIRouter(prefix="/auth", tags=["Authentication"])

security = HTTPBearer()

AGE_RANGES = ["13-17", "18-24", "25-34", "35+"]


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    payload = verify_access_token(credentials.credentials)

    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    user = db.query(User).filter(User.id == payload.get("user_id")).first()

    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    return user


def user_response(user):
    return {
        "id": user.id,
        "name": user.name,
        "age_range": user.age_range,
        "email": user.email,
        "skills": [skill.skill_name for skill in user.skills],
        "interests": [interest.interest_name for interest in user.interests]
    }


@router.post("/register")
def register(data: UserRegister, db: Session = Depends(get_db)):

    if data.age_range not in AGE_RANGES:
        raise HTTPException(status_code=400, detail="Invalid age range")

    existing_user = db.query(User).filter(
        User.email == data.email
    ).first()

    if existing_user:
        raise HTTPException(status_code=409, detail="Email already registered")

    try:
        user = User(
            name=data.name.strip(),
            age_range=data.age_range,
            email=data.email.lower(),
            password_hash=hash_password(data.password)
        )

        for skill_name in set(data.skills):
            skill = db.query(Skill).filter(
                Skill.skill_name == skill_name
            ).first()

            if not skill:
                skill = Skill(skill_name=skill_name)
                db.add(skill)

            user.skills.append(skill)

        for interest_name in set(data.interests):
            interest = db.query(Interest).filter(
                Interest.interest_name == interest_name
            ).first()

            if not interest:
                interest = Interest(interest_name=interest_name)
                db.add(interest)

            user.interests.append(interest)

        db.add(user)
        db.commit()
        db.refresh(user)

        return {
            "message": "Registration successful",
            "user": user_response(user)
        }

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Registration failed"
        )


@router.post("/login")
def login(data: UserLogin, db: Session = Depends(get_db)):

    user = db.query(User).filter(
        User.email == data.email.lower()
    ).first()

    if not user or not verify_password(
        data.password,
        user.password_hash
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token({"user_id": user.id})

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user_response(user)
    }


@router.get("/me")
def get_profile(current_user: User = Depends(get_current_user)):
    return user_response(current_user)