import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex gap-6">
      <Link href="/">Dashboard</Link>

      <Link href="/employees">Employees</Link>

      {/* <Link href="/analytics/job-title">
        Job Title Analytics
      </Link> */}
    </nav>
  );
}