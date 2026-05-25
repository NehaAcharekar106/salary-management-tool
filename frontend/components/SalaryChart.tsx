"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  data: any[];
};

export default function SalaryChart({
  data,
}: Props) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">
        Average Salary By Country
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <XAxis dataKey="country" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="average_salary" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}