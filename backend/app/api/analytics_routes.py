from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.connection import get_db
from app.models.employee import Employee

router = APIRouter(prefix="/analytics")


@router.get("/dashboard")
def dashboard_stats(db: Session = Depends(get_db)):

    total_employees = db.query(Employee).count()

    average_salary = db.query(
        func.avg(Employee.salary)
    ).scalar()

    max_salary = db.query(
        func.max(Employee.salary)
    ).scalar()

    min_salary = db.query(
        func.min(Employee.salary)
    ).scalar()

    return {
        "total_employees": total_employees,
        "average_salary": round(average_salary or 0, 2),
        "max_salary": max_salary or 0,
        "min_salary": min_salary or 0,
    }


@router.get("/country-salary")
def country_salary_stats(
    db: Session = Depends(get_db)
):

    results = (
        db.query(
            Employee.country,
            func.avg(Employee.salary).label(
                "average_salary"
            ),
        )
        .group_by(Employee.country)
        .all()
    )

    return [
        {
            "country": row.country,
            "average_salary": round(
                row.average_salary, 2
            ),
        }
        for row in results
    ]


@router.get("/department-count")
def department_counts(
    db: Session = Depends(get_db)
):

    results = (
        db.query(
            Employee.department,
            func.count(Employee.id).label(
                "employee_count"
            ),
        )
        .group_by(Employee.department)
        .all()
    )

    return [
        {
            "department": row.department,
            "employee_count": row.employee_count,
        }
        for row in results
    ]

@router.get("/job-title-average")
def job_title_average(
    db: Session = Depends(get_db)
):

    results = (
        db.query(
            Employee.country,
            Employee.job_title,
            func.avg(Employee.salary).label(
                "avg_salary"
            ),
        )
        .group_by(
            Employee.country,
            Employee.job_title,
        )
        .all()
    )

    return [
        {
            "country": row.country,
            "job_title": row.job_title,
            "avg_salary": round(
                row.avg_salary, 2
            ),
        }
        for row in results
    ]