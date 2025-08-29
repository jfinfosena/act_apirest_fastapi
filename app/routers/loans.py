from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.crud import loans as crud_loans
from app.schemas import loan as loan_schemas
from app.database.database import get_db

router = APIRouter()

@router.post("/", response_model=loan_schemas.LoanResponse, status_code=201)
def create_loan(loan: loan_schemas.LoanCreate, db: Session = Depends(get_db)):
    db_loan = crud_loans.create_loan(db=db, loan=loan)
    return db_loan

@router.get("/", response_model=List[loan_schemas.LoanResponse])
def read_loans(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud_loans.get_all_loans(db, skip=skip, limit=limit)

@router.get("/{loan_id}", response_model=loan_schemas.LoanDetail)
def read_loan(loan_id: int, db: Session = Depends(get_db)):
    db_loan = crud_loans.get_loan(db, loan_id=loan_id)
    if db_loan is None:
        raise HTTPException(status_code=404, detail="Loan not found")
    return db_loan

@router.put("/{loan_id}", response_model=loan_schemas.LoanResponse)
def update_loan(loan_id: int, loan: loan_schemas.LoanUpdate, db: Session = Depends(get_db)):
    db_loan = crud_loans.update_loan(db, loan_id=loan_id, loan=loan)
    if db_loan is None:
        raise HTTPException(status_code=404, detail="Loan not found")
    return db_loan

@router.delete("/{loan_id}", status_code=204)
def delete_loan(loan_id: int, db: Session = Depends(get_db)):
    db_loan = crud_loans.delete_loan(db, loan_id=loan_id)
    if db_loan is None:
        raise HTTPException(status_code=404, detail="Loan not found")
    return None