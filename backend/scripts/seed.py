import random
import time

from sqlalchemy.orm import Session

from app.database.connection import SessionLocal
from app.models.employee import Employee


TOTAL_EMPLOYEES = 10000


COUNTRIES = [
    "India",
    "USA",
    "Germany",
    "Canada",
    "Singapore",
]

JOB_TITLES = [
    "Software Engineer",
    "Backend Developer",
    "Frontend Developer",
    "Data Scientist",
    "DevOps Engineer",
    "QA Engineer",
    "Product Manager",
    "HR Manager",
]

DEPARTMENTS = [
    "Engineering",
    "Product",
    "HR",
    "Analytics",
    "Operations",
]

STATUSES = [
    "ACTIVE",
    "INACTIVE",
]


# ---------------------------------------------------
# Load names from text files (only once)
# ---------------------------------------------------
def load_names(file_path):

    with open(file_path, "r", encoding="utf-8") as file:

        return [
            line.strip()
            for line in file.readlines()
            if line.strip()
        ]


first_names = load_names(
    "scripts/first_names.txt"
)

last_names = load_names(
    "scripts/last_names.txt"
)


# ---------------------------------------------------
# Generate full name
# ---------------------------------------------------
def generate_full_name():

    return (
        f"{random.choice(first_names)} "
        f"{random.choice(last_names)}"
    )


# ---------------------------------------------------
# Generate email
# ---------------------------------------------------
def generate_email(full_name, index):

    email_name = (
        full_name.lower()
        .replace(" ", ".")
    )

    return f"{email_name}{index}@example.com"


# ---------------------------------------------------
# Main seed function
# ---------------------------------------------------
def seed_employees():

    db: Session = SessionLocal()

    start_time = time.time()

    employees = []

    try:

        print("🚀 Seeding started...")

        # OPTIONAL:
        # Remove old employees before reseeding
        db.query(Employee).delete()
        db.commit()

        for i in range(TOTAL_EMPLOYEES):

            full_name = generate_full_name()

            employees.append(
                {
                    "employee_code": f"EMP{i + 1}",

                    "full_name": full_name,

                    "job_title": random.choice(
                        JOB_TITLES
                    ),

                    "country": random.choice(
                        COUNTRIES
                    ),

                    "department": random.choice(
                        DEPARTMENTS
                    ),

                    "salary": random.randint(
                        40000,
                        200000
                    ),

                    "email": generate_email(
                        full_name,
                        i + 1
                    ),

                    "status": random.choice(
                        STATUSES
                    ),
                }
            )

        # FAST BULK INSERT
        db.bulk_insert_mappings(
            Employee,
            employees
        )

        db.commit()

        end_time = time.time()

        print(
            f"✅ Successfully seeded "
            f"{TOTAL_EMPLOYEES} employees"
        )

        print(
            f"⏱ Time Taken: "
            f"{round(end_time - start_time, 2)} seconds"
        )

    except Exception as e:

        db.rollback()

        print("❌ Error:", e)

    finally:

        db.close()


# ---------------------------------------------------
# Run script
# ---------------------------------------------------
if __name__ == "__main__":

    seed_employees()