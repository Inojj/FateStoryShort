from sqlalchemy.orm import Session
import models, schemas, auth

def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(username=user.username, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_sheets(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(models.CharacterSheet).filter(models.CharacterSheet.user_id == user_id).offset(skip).limit(limit).all()

def create_user_sheet(db: Session, sheet: schemas.CharacterSheetCreate, user_id: int):
    db_sheet = models.CharacterSheet(**sheet.dict(), user_id=user_id)
    db.add(db_sheet)
    db.commit()
    db.refresh(db_sheet)
    return db_sheet

def get_sheet(db: Session, sheet_id: int):
    return db.query(models.CharacterSheet).filter(models.CharacterSheet.id == sheet_id).first()

def delete_sheet(db: Session, sheet_id: int):
    db_sheet = db.query(models.CharacterSheet).filter(models.CharacterSheet.id == sheet_id).first()
    if db_sheet:
        db.delete(db_sheet)
        db.commit()
    return db_sheet

def update_sheet(db: Session, sheet_id: int, sheet: schemas.CharacterSheetCreate):
    db_sheet = db.query(models.CharacterSheet).filter(models.CharacterSheet.id == sheet_id).first()
    if db_sheet:
        for key, value in sheet.dict().items():
            setattr(db_sheet, key, value)
        db.commit()
        db.refresh(db_sheet)
    return db_sheet
