"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import api from "@/services/api";
import Navbar from "@/components/Navbar";

export default function EditEmployeePage() {
  const params = useParams();
  const router = useRouter();

  const employeeId = params.id;

  const [loading, setLoading] =
    useState(true);

  const [formData, setFormData] =
    useState({
      full_name: "",
      email: "",
      job_title: "",
      country: "",
      department: "",
      salary: "",
    });

  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
    try {
      const response = await api.get(
        `/employees/${Number(employeeId)}`
      );

      const employee = response.data;

      setFormData({
        full_name: employee.full_name,
        email: employee.email,
        job_title: employee.job_title,
        country: employee.country,
        department: employee.department,
        salary: employee.salary,
      });

      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (
  e: React.FormEvent
) => {
  e.preventDefault();

  try {

    console.log(
      "Updating employee:",
      employeeId
    );

    const response = await api.put(
      `/employees/${employeeId}`,
      {
        ...formData,
        salary: Number(
          formData.salary
        ),
      }
    );

    console.log(response.data);

    alert(
      "Employee updated successfully"
    );

    router.push("/employees");

  } catch (error: any) {

    console.log(
      error.response
    );

    alert(
      "Update failed"
    );
  }
};

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">
          Edit Employee
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded shadow"
        >
          <div className="mb-4">
            <label className="block mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Job Title
            </label>

            <input
              type="text"
              name="job_title"
              value={formData.job_title}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Country
            </label>

            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Department
            </label>

            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2">
              Salary
            </label>

            <input
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-black text-white px-6 py-2 rounded"
          >
            Update Employee
          </button>
        </form>
      </div>
    </div>
  );
}