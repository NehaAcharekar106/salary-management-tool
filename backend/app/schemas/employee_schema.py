from pydantic import BaseModel, EmailStr

class EmployeeCreate(BaseModel):
    full_name: str
    job_title: str
    country: str
    department: str
    salary: float
    email: str


class EmployeeResponse(EmployeeCreate):
    id: int

    class Config:
        from_attributes = True