from sqlalchemy.orm import Session
from app.models import category as category_model
from app.schemas import category as category_schemas

def get_category(db: Session, category_id: int):
    return db.query(category_model.Category).filter(category_model.Category.id == category_id).first()

def get_categories(db: Session, skip: int = 0, limit: int = 100):
    return db.query(category_model.Category).offset(skip).limit(limit).all()

def create_category(db: Session, category: category_schemas.CategoryCreate):
    db_category = category_model.Category(**category.dict())
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category

def update_category(db: Session, category_id: int, category: category_schemas.CategoryUpdate):
    db_category = db.query(category_model.Category).filter(category_model.Category.id == category_id).first()
    if db_category:
        update_data = category.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_category, field, value)
        db.commit()
        db.refresh(db_category)
        return db_category
    return None

def delete_category(db: Session, category_id: int):
    db_category = db.query(category_model.Category).filter(category_model.Category.id == category_id).first()
    if db_category:
        db.delete(db_category)
        db.commit()
        return True
    return False
