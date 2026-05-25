"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function JobTitleChart({ data }: any) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        <XAxis dataKey="job_title" />
        <YAxis />
        <Tooltip />
        <Legend />

        <Bar dataKey="avg_salary" fill="#4f46e5" />
      </BarChart>
    </ResponsiveContainer>
  );
}