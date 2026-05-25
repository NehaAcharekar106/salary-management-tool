from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from app.database.connection import Base


class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    employee_code = Column(String(50), unique=True)
    full_name = Column(String(255), nullable=False)
    job_title = Column(String(255), index=True)
    country = Column(String(100), index=True)
    department = Column(String(100))
    salary = Column(Float)
    email = Column(String(255), unique=True)
    status = Column(String(50), default="ACTIVE")
    created_at = Column(DateTime, default=datetime.utcnow)