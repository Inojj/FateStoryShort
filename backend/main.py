from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List
from database import engine, get_db
import models, schemas, crud, auth
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Fate Story Short API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # TODO: Restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    return crud.create_user(db=db, user=user)

@app.post("/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = crud.get_user_by_username(db, username=form_data.username)
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = auth.create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me", response_model=schemas.User)
def read_users_me(current_user: schemas.User = Depends(auth.get_current_user)):
    return current_user

@app.post("/sheets/", response_model=schemas.CharacterSheet)
def create_sheet(sheet: schemas.CharacterSheetCreate, db: Session = Depends(get_db), current_user: schemas.User = Depends(auth.get_current_user)):
    return crud.create_user_sheet(db=db, sheet=sheet, user_id=current_user.id)

@app.get("/sheets/", response_model=List[schemas.CharacterSheet])
def read_sheets(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: schemas.User = Depends(auth.get_current_user)):
    return crud.get_sheets(db, user_id=current_user.id, skip=skip, limit=limit)

@app.get("/sheets/{sheet_id}", response_model=schemas.CharacterSheet)
def read_sheet(sheet_id: int, db: Session = Depends(get_db), current_user: schemas.User = Depends(auth.get_current_user)):
    db_sheet = crud.get_sheet(db, sheet_id=sheet_id)
    if db_sheet is None:
        raise HTTPException(status_code=404, detail="Sheet not found")
    if db_sheet.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this sheet")
    return db_sheet

@app.put("/sheets/{sheet_id}", response_model=schemas.CharacterSheet)
def update_sheet(sheet_id: int, sheet: schemas.CharacterSheetCreate, db: Session = Depends(get_db), current_user: schemas.User = Depends(auth.get_current_user)):
    db_sheet = crud.get_sheet(db, sheet_id=sheet_id)
    if db_sheet is None:
        raise HTTPException(status_code=404, detail="Sheet not found")
    if db_sheet.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this sheet")
    return crud.update_sheet(db=db, sheet_id=sheet_id, sheet=sheet)

@app.delete("/sheets/{sheet_id}", response_model=schemas.CharacterSheet)
def delete_sheet(sheet_id: int, db: Session = Depends(get_db), current_user: schemas.User = Depends(auth.get_current_user)):
    db_sheet = crud.get_sheet(db, sheet_id=sheet_id)
    if db_sheet is None:
        raise HTTPException(status_code=404, detail="Sheet not found")
    if db_sheet.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this sheet")
    return crud.delete_sheet(db=db, sheet_id=sheet_id)

@app.get("/")
def read_root():
    return {"message": "Welcome to Fate Story Short API"}
