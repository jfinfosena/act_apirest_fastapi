from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.database.base import BaseModel

# SQLAlchemy ORM Model
class Category(BaseModel):
    __tablename__ = "categories"
    
    name = Column(String(100), unique=True, index=True, nullable=False)
    description = Column(String(500), nullable=True)
    
    # Relationships
    items = relationship("Item", back_populates="category")
