export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <h1>
        Product Details - {id} at {new Date().toLocaleTimeString()}
      </h1>
    </div>
  );
}
