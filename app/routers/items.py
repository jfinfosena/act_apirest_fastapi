from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.crud import items as crud_items
from app.schemas import item as item_schemas
from app.database.database import get_db

router = APIRouter()

@router.post("/", response_model=item_schemas.ItemResponse, status_code=201)
def create_item(item: item_schemas.ItemCreate, db: Session = Depends(get_db)):
    return crud_items.create_item(db=db, item=item)

@router.get("/", response_model=List[item_schemas.ItemResponse])
def read_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = crud_items.get_items(db, skip=skip, limit=limit)
    return items

@router.get("/{item_id}", response_model=item_schemas.ItemDetail)
def read_item(item_id: int, db: Session = Depends(get_db)):
    db_item = crud_items.get_item(db, item_id=item_id)
    if db_item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return db_item

@router.put("/{item_id}", response_model=item_schemas.ItemResponse)
def update_item(item_id: int, item: item_schemas.ItemUpdate, db: Session = Depends(get_db)):
    updated_item = crud_items.update_item(db, item_id=item_id, item=item)
    if updated_item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return updated_item

@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: int, db: Session = Depends(get_db)):
    success = crud_items.delete_item(db, item_id=item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    return None