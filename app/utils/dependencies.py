from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.config import settings
from typing import Optional

# Dependencia para obtener sesión de base de datos
def get_database_session() -> Session:
    """Dependencia para obtener sesión de base de datos"""
    return Depends(get_db)

# Dependencia para paginación
def get_pagination_params(
    skip: int = 0,
    limit: int = settings.DEFAULT_PAGE_SIZE
) -> dict:
    """Dependencia para parámetros de paginación"""
    if limit > settings.MAX_PAGE_SIZE:
        limit = settings.MAX_PAGE_SIZE
    if skip < 0:
        skip = 0
    return {"skip": skip, "limit": limit}

# Dependencia para validar que un recurso existe
def validate_resource_exists(resource_id: int, model_class, db: Session):
    """Valida que un recurso existe en la base de datos"""
    resource = db.query(model_class).filter(model_class.id == resource_id).first()
    if not resource:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{model_class.__name__} with id {resource_id} not found"
        )
    return resource

# Dependencia para validar disponibilidad de item
def validate_item_availability(item_id: int, db: Session):
    """Valida que un item esté disponible para préstamo"""
    from app.models.item import Item
    
    item = validate_resource_exists(item_id, Item, db)
    if not item.is_available:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Item with id {item_id} is not available for loan"
        )
    return item

# Dependencia para validar usuario activo
def validate_active_user(user_id: int, db: Session):
    """Valida que un usuario esté activo"""
    from app.models.user import User
    
    user = validate_resource_exists(user_id, User, db)
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"User with id {user_id} is not active"
        )
    return user