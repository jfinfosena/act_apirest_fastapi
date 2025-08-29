from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.crud import categories as crud_categories
from app.schemas import category as category_schemas
from app.database.database import get_db

router = APIRouter()

@router.post("/", response_model=category_schemas.CategoryResponse, status_code=201)
def create_category(category: category_schemas.CategoryCreate, db: Session = Depends(get_db)):
    return crud_categories.create_category(db=db, category=category)

@router.get("/", response_model=List[category_schemas.CategoryResponse])
def read_categories(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud_categories.get_categories(db, skip=skip, limit=limit)

@router.get("/{category_id}", response_model=category_schemas.CategoryResponse)
def read_category(category_id: int, db: Session = Depends(get_db)):
    db_category = crud_categories.get_category(db, category_id=category_id)
    if db_category is None:
        raise HTTPException(status_code=404, detail="Category not found")
    return db_category

@router.put("/{category_id}", response_model=category_schemas.CategoryResponse)
def update_category(category_id: int, category: category_schemas.CategoryUpdate, db: Session = Depends(get_db)):
    updated_category = crud_categories.update_category(db, category_id=category_id, category=category)
    if updated_category is None:
        raise HTTPException(status_code=404, detail="Category not found")
    return updated_category

@router.delete("/{category_id}", status_code=204)
def delete_category(category_id: int, db: Session = Depends(get_db)):
    success = crud_categories.delete_category(db, category_id=category_id)
    if not success:
        raise HTTPException(status_code=404, detail="Category not found")
    return None
