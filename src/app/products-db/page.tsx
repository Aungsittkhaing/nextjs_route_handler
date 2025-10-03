import { getProducts } from "@/prisma-db";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string | null;
};
export default async function ProductDBPage() {
  const products: Product[] = await getProducts();
  return (
    <div>
      <ul className="space-y-4 p-4">
        {products.map((product) => {
          return (
            <div className="p-4 bg-white text-gray-500 shadow" key={product.id}>
              <li>
                <h2>Product Name = {product.title}</h2>
                <p> Price = {product.price}</p>
                <p>Description = {product.description}</p>
              </li>
            </div>
          );
        })}
      </ul>
    </div>
  );
}
