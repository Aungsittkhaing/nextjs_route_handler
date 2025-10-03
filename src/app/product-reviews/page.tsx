import Product from "@/components/product";
import ProductReview from "@/components/ProductReview";
import { Suspense } from "react";

export default function ProductPage() {
  return (
    <div className="">
      <Suspense fallback={<h3>Product is Loading...</h3>}>
        <Product />
      </Suspense>
      <Suspense fallback={<h3>Product Review is Loading...</h3>}>
        <ProductReview />
      </Suspense>
    </div>
  );
}
