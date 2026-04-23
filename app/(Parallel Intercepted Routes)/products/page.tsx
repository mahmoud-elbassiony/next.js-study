import Link from "next/link";

export default function ProductsPage() {
  return (
    <div>
      <h1 className="mb-4">Products Page</h1>
      <div className="flex gap-4">
        <Link href={`/products/1`} className="box">
          Product 1
        </Link>
        <Link href={`/products/2`} className="box">
          Product 2
        </Link>
      </div>
    </div>
  );
}
