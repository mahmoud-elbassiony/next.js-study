import Link from "next/link";

export default function AnalyticsPage() {
  return (
    <div className="box flex flex-col">
      <span>Analytics Slot</span>
      <Link href="/dashboard/revenue" className="text-blue-400 underline">
        Revenue ➡️
      </Link>
    </div>
  );
}
