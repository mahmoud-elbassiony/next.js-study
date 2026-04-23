import Modal from "./Modal";

export default async function ProductModal({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  return (
    <Modal>
      <h2>Product {productId}</h2>
      <p>This is being displayed in a modal!</p>
    </Modal>
  );
}
