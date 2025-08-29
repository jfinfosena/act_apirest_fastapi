from fastapi import HTTPException, status
from typing import Any, Dict, Optional

class InventoryException(HTTPException):
    """Excepción base para el sistema de inventario"""
    def __init__(
        self,
        status_code: int,
        detail: Any = None,
        headers: Optional[Dict[str, Any]] = None,
    ) -> None:
        super().__init__(status_code, detail, headers)

class ResourceNotFoundException(InventoryException):
    """Excepción cuando un recurso no se encuentra"""
    def __init__(self, resource_name: str, resource_id: int):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{resource_name} with id {resource_id} not found"
        )

class ResourceAlreadyExistsException(InventoryException):
    """Excepción cuando un recurso ya existe"""
    def __init__(self, resource_name: str, field_name: str, field_value: str):
        super().__init__(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"{resource_name} with {field_name} '{field_value}' already exists"
        )

class ItemNotAvailableException(InventoryException):
    """Excepción cuando un item no está disponible"""
    def __init__(self, item_id: int):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Item with id {item_id} is not available for loan"
        )

class UserNotActiveException(InventoryException):
    """Excepción cuando un usuario no está activo"""
    def __init__(self, user_id: int):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"User with id {user_id} is not active"
        )

class LoanAlreadyReturnedException(InventoryException):
    """Excepción cuando se intenta devolver un préstamo ya devuelto"""
    def __init__(self, loan_id: int):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Loan with id {loan_id} has already been returned"
        )

class InvalidDateRangeException(InventoryException):
    """Excepción para rangos de fechas inválidos"""
    def __init__(self, message: str = "Invalid date range"):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=message
        )

class ValidationException(InventoryException):
    """Excepción para errores de validación"""
    def __init__(self, message: str):
        super().__init__(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=message
        )