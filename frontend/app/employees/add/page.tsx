"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import Navbar from "@/components/Navbar";

export default function AddEmployeePage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    full_name: "",
    job_title: "",
    country: "",
    department: "",
    salary: "",
    email: ""
  });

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
      await api.post("/employees", {
        ...formData,
        salary: Number(formData.salary),
      });

      alert("Employee added successfully");

      router.push("/employees");
    } catch (error) {
      console.error(error);

      alert("Failed to add employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">
          Add Employee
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
            Add Employee
          </button>
        </form>
      </div>
    </div>
  );
}