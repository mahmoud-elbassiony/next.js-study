import Link from "next/link";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  return (
    <div>
      <h2 className="mb-4">Product {productId} Page</h2>
      <Link href="/products" className="text-blue-400 underline">
        ⬅️Back to Products
      </Link>
    </div>
  );
}
