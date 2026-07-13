from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi import Depends
from ..auth import verify_token
from ..database import get_db
from .. import models, schemas


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.post("/", response_model=schemas.UserResponse)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):

    existing_user = db.query(models.User).filter(
        models.User.firebase_uid == user.firebase_uid
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="User already exists."
        )

    new_user = models.User(
        username=user.username,
        email=user.email,
        firebase_uid=user.firebase_uid
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@router.get("/", response_model=list[schemas.UserResponse])
def get_users(db: Session = Depends(get_db)):
    return db.query(models.User).all()

@router.get("/me", response_model=schemas.UserResponse)
def get_current_user(
    user=Depends(verify_token),
    db: Session = Depends(get_db)
):
    firebase_uid = user["uid"]

    db_user = (
        db.query(models.User)
        .filter(models.User.firebase_uid == firebase_uid)
        .first()
    )

    if not db_user:
        email = user.get("email", "")
        username = email.split("@")[0] if email else "user"

        db_user = models.User(
            firebase_uid=firebase_uid,
            email=email,
            username=username,
            avatar=None,
        )

        db.add(db_user)
        db.commit()
        db.refresh(db_user)

    return db_user