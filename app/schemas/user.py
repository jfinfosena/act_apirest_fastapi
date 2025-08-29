from pydantic import BaseModel, EmailStr, Field, validator
from typing import Optional, List
from datetime import datetime

# Esquema base con campos comunes
class UserBase(BaseModel):
    """Esquema base para usuario"""
    username: str = Field(
        ...,
        min_length=3,
        max_length=50,
        description="Nombre de usuario único",
        example="juan_perez"
    )
    email: EmailStr = Field(
        ...,
        description="Email del usuario",
        example="juan@email.com"
    )
    full_name: Optional[str] = Field(
        None,
        min_length=2,
        max_length=100,
        description="Nombre completo del usuario",
        example="Juan Pérez"
    )
    phone: Optional[str] = Field(
        None,
        max_length=20,
        description="Teléfono del usuario",
        example="+1234567890"
    )
    address: Optional[str] = Field(
        None,
        max_length=500,
        description="Dirección del usuario"
    )
    is_active: bool = Field(
        True,
        description="Usuario activo o inactivo"
    )

# Esquema para crear usuario
class UserCreate(UserBase):
    """Esquema para crear un nuevo usuario"""
    pass
    
    @validator('username')
    def validate_username(cls, v):
        if not v.replace('_', '').isalnum():
            raise ValueError('Username debe contener solo letras, números y guiones bajos')
        return v

# Esquema para actualizar usuario
class UserUpdate(BaseModel):
    """Esquema para actualizar usuario"""
    username: Optional[str] = Field(None, min_length=3, max_length=50)
    email: Optional[EmailStr] = None
    full_name: Optional[str] = Field(None, min_length=2, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)
    address: Optional[str] = Field(None, max_length=500)
    is_active: Optional[bool] = None

# Esquema para respuesta de la API
class UserResponse(UserBase):
    """Esquema para respuesta de usuario"""
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Esquema con detalles y relaciones
class UserDetail(UserResponse):
    """Esquema detallado de usuario con relaciones"""
    loans: List['LoanResponse'] = []
    
    class Config:
        orm_mode = True

# Para evitar import circular
from .loan import LoanResponse
UserDetail.update_forward_refs()