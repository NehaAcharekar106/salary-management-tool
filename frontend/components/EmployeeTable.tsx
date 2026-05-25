import Link from "next/link";

type Props = {
  employees: any[];
  onDelete: (id: number) => void;
};

export default function EmployeeTable({
  employees,
  onDelete,
}: Props) {
  return (
    <table className="w-full bg-white border">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Job Title</th>
          <th className="p-3 text-left">Country</th>
          <th className="p-3 text-left">Department</th>
          <th className="p-3 text-left">Salary</th>
          <th className="p-3 text-left">Actions</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((employee) => (
          <tr
            key={employee.id}
            className="border-t"
          >
            <td className="p-3">
              {employee.full_name}
            </td>

            <td className="p-3">
              {employee.job_title}
            </td>

            <td className="p-3">
              {employee.country}
            </td>

            <td className="p-3">
              {employee.department}
            </td>

            <td className="p-3">
              ₹ {employee.salary}
            </td>
            <td className="p-3 flex gap-2">
              <Link
                href={`/employees/edit/${employee.id}`}
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                Edit
              </Link>

              <button
                onClick={() =>
                  onDelete(employee.id)
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}