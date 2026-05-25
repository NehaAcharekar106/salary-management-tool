"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import Navbar from "@/components/Navbar";
import DashboardCard from "@/components/DashboardCard";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [dashboard, setDashboard] = useState<any>(null);

  const [jobTitleData, setJobTitleData] =
    useState<any[]>([]);

  const [selectedCountry, setSelectedCountry] =
    useState("All");

  useEffect(() => {
    fetchDashboard();
    fetchJobTitleAnalytics();
  }, []);

  // Dashboard cards API
  const fetchDashboard = async () => {
    try {
      const response = await api.get(
        "/analytics/dashboard"
      );

      setDashboard(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Job title analytics API
  const fetchJobTitleAnalytics = async () => {
    try {
      const response = await api.get(
        "/analytics/job-title-average"
      );

      setJobTitleData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Country dropdown values
  const countries = Array.from(
    new Set(
      jobTitleData.map(
        (item: any) => item.country
      )
    )
  );

  // Filtered data
  const filteredData =
    selectedCountry === "All"
      ? jobTitleData
      : jobTitleData.filter(
          (item: any) =>
            item.country === selectedCountry
        );

  // Transform for grouped chart
  const transformedData = Object.values(
    filteredData.reduce(
      (acc: any, item: any) => {
        if (!acc[item.job_title]) {
          acc[item.job_title] = {
            job_title: item.job_title,
          };
        }

        acc[item.job_title][item.country] =
          item.avg_salary;

        return acc;
      },
      {}
    )
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8">
        <h1 className="text-3xl font-bold mb-8">
          Salary Dashboard
        </h1>

        {/* DASHBOARD CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <DashboardCard
            title="Total Employees"
            value={
              dashboard?.total_employees || 0
            }
          />

          <DashboardCard
            title="Average Salary"
            value={Math.round(
              dashboard?.average_salary || 0
            )}
          />

          <DashboardCard
            title="Maximum Salary"
            value={
              dashboard?.max_salary || 0
            }
          />

          <DashboardCard
            title="Minimum Salary"
            value={
              dashboard?.min_salary || 0
            }
          />
        </div>

        {/* FILTER */}
        <div className="mt-10 flex items-center gap-4">
          <label className="font-semibold">
            Filter by Country:
          </label>

          <select
            value={selectedCountry}
            onChange={(e) =>
              setSelectedCountry(
                e.target.value
              )
            }
            className="border rounded-lg px-4 py-2 bg-white"
          >
            <option value="All">
              All Countries
            </option>

            {countries.map(
              (country: any) => (
                <option
                  key={country}
                  value={country}
                >
                  {country}
                </option>
              )
            )}
          </select>
        </div>

        {/* CHART */}
        <div className="mt-6 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Job Title Salary Insights
          </h2>

          <ResponsiveContainer
            width="100%"
            height={400}
          >
            <BarChart data={transformedData}>
              <XAxis dataKey="job_title" />

              <YAxis />

              <Tooltip />

              <Legend />

              {countries.map(
                (
                  country: string,
                  index: number
                ) => (
                  <Bar
                    key={country}
                    dataKey={country}
                    fill={
                      [
                        "#4f46e5",
                        "#16a34a",
                        "#f59e0b",
                        "#ef4444",
                        "#0ea5e9",
                      ][index % 5]
                    }
                  />
                )
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* TABLE */}
        <div className="mt-6 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Job Title Breakdown
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 border">
                    Country
                  </th>

                  <th className="p-3 border">
                    Job Title
                  </th>

                  <th className="p-3 border">
                    Average Salary
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredData.map(
                  (
                    item: any,
                    index: number
                  ) => (
                    <tr key={index}>
                      <td className="p-3 border">
                        {item.country}
                      </td>

                      <td className="p-3 border">
                        {item.job_title}
                      </td>

                      <td className="p-3 border">
                        $
                        {Math.round(
                          item.avg_salary
                        )}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}