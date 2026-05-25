"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import Navbar from "@/components/Navbar";
import JobTitleChart from "@/components/JobTitleChart";

export default function JobTitleAnalytics() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get("/analytics/job-title-average");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6">
          Job Title Analytics
        </h1>

        <div className="bg-white p-6 rounded-xl shadow">
          <JobTitleChart data={data} />
        </div>

        {/* TABLE */}
        <div className="bg-white p-6 rounded-xl shadow mt-6">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">Country</th>
                <th className="p-2 border">Job Title</th>
                <th className="p-2 border">Avg Salary</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td className="p-2 border">{item.country}</td>
                  <td className="p-2 border">{item.job_title}</td>
                  <td className="p-2 border">
                    {Math.round(item.avg_salary)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}