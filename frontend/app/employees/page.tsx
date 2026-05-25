"use client";

import { useEffect, useState } from "react";

import api from "@/services/api";

import EmployeeTable from "@/components/EmployeeTable";

import Navbar from "@/components/Navbar";

import Link from "next/link";

export default function EmployeesPage() {

  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const limit = 20;

  useEffect(() => {

    fetchEmployees(page, search);

  }, [page, search]);

  const fetchEmployees = async (
    currentPage = 1,
    searchQuery = ""
  ) => {

    try {

      const response = await api.get(
        `/employees?page=${currentPage}&limit=${limit}&search=${searchQuery}`
      );

      console.log(
        "API RESPONSE:",
        response.data
      );

      // Employee list
      setEmployees(
        response.data.data
      );

      // Total pages
      setTotalPages(
        Math.ceil(
          response.data.total / limit
        )
      );

    } catch (error) {

      console.error(error);
    }
  };

  const handleSearch = (
    value: string
  ) => {

    setSearch(value);

    setPage(1);
  };

  const handleDelete = async (
    id: number
  ) => {

    try {

      await api.delete(
        `/employees/${id}`
      );

      fetchEmployees(page, search);

    } catch (error) {

      console.error(error);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="p-8">

        {/* HEADER */}

        <div className="flex justify-between mb-6">

          <h1 className="text-3xl font-bold">
            Employees
          </h1>

          <div className="flex gap-4">

            {/* SEARCH */}

            <input
              type="text"
              placeholder="Search employee"
              value={search}
              onChange={(e) =>
                handleSearch(
                  e.target.value
                )
              }
              className="border p-2 rounded"
            />

            {/* ADD BUTTON */}

            <Link
              href="/employees/add"
              className="bg-black text-white px-4 py-2 rounded"
            >
              Add Employee
            </Link>

          </div>

        </div>

        {/* EMPLOYEE TABLE */}

        <EmployeeTable
          employees={employees}
          onDelete={handleDelete}
        />

        {/* PAGINATION */}

        <div className="flex justify-center items-center gap-2 mt-6">

          {/* PREVIOUS */}

          <button
            onClick={() =>
              setPage((prev) =>
                Math.max(prev - 1, 1)
              )
            }
            disabled={page === 1}
            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          >
            Previous
          </button>

          {/* SMART PAGE NUMBERS */}

          {Array.from(
            {
              length: Math.min(
                totalPages,
                5
              ),
            },
            (_, index) => {

              let pageNumber;

              // STARTING PAGES
              if (page <= 3) {

                pageNumber =
                  index + 1;

              }

              // ENDING PAGES
              else if (
                page >=
                totalPages - 2
              ) {

                pageNumber =
                  totalPages - 4 + index;

              }

              // MIDDLE PAGES
              else {

                pageNumber =
                  page - 2 + index;

              }

              return (

                <button
                  key={pageNumber}
                  onClick={() =>
                    setPage(
                      pageNumber
                    )
                  }
                  className={`px-4 py-2 rounded ${
                    page ===
                    pageNumber
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {pageNumber}
                </button>

              );
            }
          )}

          {/* NEXT */}

          <button
            onClick={() =>
              setPage((prev) =>
                Math.min(
                  prev + 1,
                  totalPages
                )
              )
            }
            disabled={
              page === totalPages
            }
            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}