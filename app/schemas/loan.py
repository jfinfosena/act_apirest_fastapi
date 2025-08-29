from pydantic import BaseModel, Field, validator
from typing import Optional
from datetime import datetime, timedelta
from enum import Enum

class LoanStatus(str, Enum):
    """Estados posibles de un préstamo"""
    ACTIVE = "ACTIVE"
    RETURNED = "RETURNED"
    OVERDUE = "OVERDUE"

# Esquema base con campos comunes
class LoanBase(BaseModel):
    """Esquema base para préstamo"""
    user_id: int = Field(
        ...,
        description="ID del usuario que solicita el préstamo"
    )
    item_id: int = Field(
        ...,
        description="ID del artículo a prestar"
    )
    due_date: datetime = Field(
        ...,
        description="Fecha de vencimiento del préstamo"
    )
    notes: Optional[str] = Field(
        None,
        max_length=500,
        description="Notas adicionales sobre el préstamo"
    )

# Esquema para crear préstamo
class LoanCreate(LoanBase):
    """Esquema para crear un nuevo préstamo"""
    
    @validator('due_date')
    def validate_due_date(cls, v):
        if v <= datetime.now():
            raise ValueError('La fecha de vencimiento debe ser futura')
        # Máximo 30 días de préstamo
        max_date = datetime.now() + timedelta(days=30)
        if v > max_date:
            raise ValueError('El préstamo no puede exceder 30 días')
        return v

# Esquema para actualizar préstamo
class LoanUpdate(BaseModel):
    """Esquema para actualizar préstamo"""
    user_id: Optional[int] = None
    item_id: Optional[int] = None
    due_date: Optional[datetime] = None
    return_date: Optional[datetime] = None
    notes: Optional[str] = Field(None, max_length=500)
    status: Optional[LoanStatus] = None

# Esquema para respuesta de la API
class LoanResponse(LoanBase):
    """Esquema para respuesta de préstamo"""
    id: int
    loan_date: datetime
    return_date: Optional[datetime] = None
    status: LoanStatus
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Esquema con detalles y relaciones
class LoanDetail(LoanResponse):
    """Esquema detallado de préstamo con relaciones"""
    user: Optional['UserResponse'] = None
    item: Optional['ItemResponse'] = None
    
    class Config:
        orm_mode = True

# Para evitar import circular
from .user import UserResponse
from .item import ItemResponse
LoanDetail.update_forward_refs()