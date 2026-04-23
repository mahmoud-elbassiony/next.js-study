import Link from "next/link";

export default async function RevenuePage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <div className="box">
      Revenue Page (Analytics Subpage)
      <Link href="/dashboard" className="text-blue-400 underline">
        ⬅️Back to Analytics
      </Link>
    </div>
  );
}
