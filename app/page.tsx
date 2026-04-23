import Link from "next/link";

export default function Home() {
  return (
    <div className="flex gap-4">
      <Link
        href="/dashboard"
        className="box hover:bg-blend-difference bg-gray-600"
      >
        Parallel Routes
      </Link>
      <Link
        href="/products"
        className="box hover:bg-blend-difference bg-gray-600"
      >
        Parallel Intercepted Routes
      </Link>
    </div>
  );
}
