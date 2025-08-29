from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

# Esquema base con campos comunes
class CategoryBase(BaseModel):
    """Esquema base para categoría"""
    name: str = Field(
        ...,
        min_length=2,
        max_length=100,
        description="Nombre de la categoría",
        example="Electrónicos"
    )
    description: Optional[str] = Field(
        None,
        max_length=500,
        description="Descripción de la categoría"
    )

# Esquema para crear categoría
class CategoryCreate(CategoryBase):
    """Esquema para crear una nueva categoría"""
    pass

# Esquema para actualizar categoría
class CategoryUpdate(BaseModel):
    """Esquema para actualizar categoría"""
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    description: Optional[str] = Field(None, max_length=500)

# Esquema para respuesta de la API
class CategoryResponse(CategoryBase):
    """Esquema para respuesta de categoría"""
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Esquema con detalles y relaciones
class CategoryDetail(CategoryResponse):
    """Esquema detallado de categoría con relaciones"""
    items: List['ItemResponse'] = []
    
    class Config:
        orm_mode = True

# Para evitar import circular
from .item import ItemResponse
CategoryDetail.update_forward_refs()