from sqlalchemy import Column, Integer, DateTime, ForeignKey, String, Enum as SQLEnum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from app.database.base import BaseModel

class LoanStatus(enum.Enum):
    """Estados posibles de un préstamo"""
    ACTIVE = "ACTIVE"
    RETURNED = "RETURNED"
    OVERDUE = "OVERDUE"

# SQLAlchemy ORM Model for Loan
class Loan(BaseModel):
    __tablename__ = "loans"
    
    loan_date = Column(DateTime, default=datetime.utcnow, nullable=False)
    due_date = Column(DateTime, nullable=False)
    return_date = Column(DateTime, nullable=True)
    status = Column(SQLEnum(LoanStatus), default=LoanStatus.ACTIVE, nullable=False)
    notes = Column(String(500), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    item_id = Column(Integer, ForeignKey("items.id"), nullable=False)
    
    # Relationships
    user = relationship("User", back_populates="loans")
    item = relationship("Item", back_populates="loans")