from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

# Esquema base con campos comunes
class ItemBase(BaseModel):
    """Esquema base para item"""
    name: str = Field(
        ...,
        min_length=2,
        max_length=200,
        description="Nombre del artículo",
        example="Laptop Dell XPS 13"
    )
    description: Optional[str] = Field(
        None,
        max_length=1000,
        description="Descripción del artículo"
    )
    serial_number: Optional[str] = Field(
        None,
        max_length=100,
        description="Número de serie del artículo"
    )
    brand: Optional[str] = Field(
        None,
        max_length=100,
        description="Marca del artículo"
    )
    model: Optional[str] = Field(
        None,
        max_length=100,
        description="Modelo del artículo"
    )
    purchase_price: Optional[float] = Field(
        None,
        ge=0,
        description="Precio de compra"
    )
    category_id: Optional[int] = Field(
        None,
        description="ID de la categoría"
    )
    is_available: bool = Field(
        True,
        description="Disponibilidad del artículo"
    )

# Esquema para crear item
class ItemCreate(ItemBase):
    """Esquema para crear un nuevo artículo"""
    pass

# Esquema para actualizar item
class ItemUpdate(BaseModel):
    """Esquema para actualizar artículo"""
    name: Optional[str] = Field(None, min_length=2, max_length=200)
    description: Optional[str] = Field(None, max_length=1000)
    serial_number: Optional[str] = Field(None, max_length=100)
    brand: Optional[str] = Field(None, max_length=100)
    model: Optional[str] = Field(None, max_length=100)
    purchase_price: Optional[float] = Field(None, ge=0)
    category_id: Optional[int] = None
    is_available: Optional[bool] = None

# Esquema para respuesta de la API
class ItemResponse(ItemBase):
    """Esquema para respuesta de artículo"""
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Esquema con detalles y relaciones
class ItemDetail(ItemResponse):
    """Esquema detallado de artículo con relaciones"""
    category: Optional['CategoryResponse'] = None
    loans: List['LoanResponse'] = []
    
    class Config:
        orm_mode = True

# Para evitar import circular
from .category import CategoryResponse
from .loan import LoanResponse
ItemDetail.update_forward_refs()