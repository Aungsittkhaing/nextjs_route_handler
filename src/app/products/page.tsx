import Link from "next/link";

export default function ProductsPage() {
  return (
    <div>
      <h1>Products Page</h1>
      <Link href={"/products/1"}>Product One</Link>
      <Link href={"/products/2"}>Product Two</Link>
      <Link href={"/products/3"}>Product Three</Link>
    </div>
  );
}
