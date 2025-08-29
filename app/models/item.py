from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Numeric
from sqlalchemy.orm import relationship
from app.database.base import BaseModel

# SQLAlchemy ORM Model
class Item(BaseModel):
    __tablename__ = "items"
    
    name = Column(String(200), index=True, nullable=False)
    description = Column(String(1000), nullable=True)
    serial_number = Column(String(100), nullable=True)
    brand = Column(String(100), nullable=True)
    model = Column(String(100), nullable=True)
    purchase_price = Column(Numeric(10, 2), nullable=True)
    is_available = Column(Boolean, default=True, nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
    
    # Relationships
    category = relationship("Category", back_populates="items")
    loans = relationship("Loan", back_populates="item")
