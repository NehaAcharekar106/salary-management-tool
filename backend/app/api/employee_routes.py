from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.employee import Employee
from app.schemas.employee_schema import EmployeeCreate

router = APIRouter(prefix="/employees", tags=["Employees"])


@router.post("/")
def create_employee(payload: EmployeeCreate, db: Session= Depends(get_db)):
    employee = Employee(**payload.dict())

    db.add(employee)
    db.commit()
    db.refresh(employee)

    return employee

@router.get("/")
def get_employees(
    page: int = 1,
    limit: int = 20,
    search: str = "",
    db: Session = Depends(get_db)
):
    query = db.query(Employee)

    if search:
        query = query.filter(Employee.full_name.like(f"%{search}%"))

    employees = query.offset((page - 1) * limit).limit(limit).all()

    total = query.count()

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "data": employees
    }

@router.get("/{employee_id}")
def get_employee_by_id(
    employee_id: int,
    db: Session = Depends(get_db)
):

    employee = db.query(Employee).filter(
        Employee.id == employee_id
    ).first()

    if not employee:
        return {
            "message": "Employee not found"
        }

    return employee

@router.put("/{employee_id}")
def update_employee(employee_id: int, payload: EmployeeCreate, db: Session = Depends(get_db)):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()

    for key, value in payload.dict().items():
        setattr(employee, key, value)

    db.commit()

    return employee

@router.delete("/{employee_id}")
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()

    db.delete(employee)
    db.commit()

    return {"message": "Employee deleted successfully"}

@router.get("/employees")
def get_employees(
    page: int = 1,
    limit: int = 20,
    db: Session = Depends(get_db)
):

    offset = (page - 1) * limit

    total = db.query(Employee).count()

    employees = (
        db.query(Employee)
        .offset(offset)
        .limit(limit)
        .all()
    )

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "data": employees
    }