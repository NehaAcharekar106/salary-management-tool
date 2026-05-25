"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import Navbar from "@/components/Navbar";
import SalaryChart from "@/components/SalaryChart";

export default function CountryAnalytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get("/analytics/country-salary");
    setData(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6">
          Country Salary Analytics
        </h1>

        <SalaryChart data={data} />
      </div>
    </div>
  );
}