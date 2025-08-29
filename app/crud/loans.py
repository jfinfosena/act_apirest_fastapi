from sqlalchemy.orm import Session
from datetime import datetime

from app.models import loan as loan_model
from app.schemas import loan as loan_schemas

def get_loan(db: Session, loan_id: int):
    return db.query(loan_model.Loan).filter(loan_model.Loan.id == loan_id).first()

def get_all_loans(db: Session, skip: int = 0, limit: int = 100):
    return db.query(loan_model.Loan).offset(skip).limit(limit).all()

def create_loan(db: Session, loan: loan_schemas.LoanCreate):
    db_loan = loan_model.Loan(**loan.dict())
    db.add(db_loan)
    db.commit()
    db.refresh(db_loan)
    return db_loan

def update_loan(db: Session, loan_id: int, loan: loan_schemas.LoanUpdate):
    db_loan = db.query(loan_model.Loan).filter(loan_model.Loan.id == loan_id).first()
    if db_loan:
        for var, value in loan.dict(exclude_unset=True).items():
            if value is not None:
                setattr(db_loan, var, value)
        db.add(db_loan)
        db.commit()
        db.refresh(db_loan)
    return db_loan

def delete_loan(db: Session, loan_id: int):
    db_loan = db.query(loan_model.Loan).filter(loan_model.Loan.id == loan_id).first()
    if db_loan:
        db.delete(db_loan)
        db.commit()
    return db_loan