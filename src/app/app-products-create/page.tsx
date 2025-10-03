import { Submit } from "@/components/Submit";
import { addProduct } from "@/prisma-db";
import { redirect } from "next/navigation";
import { useActionState } from "react";

export type Errors = {
  title?: string;
  price?: string;
  description?: string;
};
export type formState = {
  errors: Errors;
};
export default function AddProductPage() {
  const initialState: formState = {
    errors: {},
  };

  async function createProduct(formData: FormData) {
    const title = formData.get("title") as string;
    const price = formData.get("price") as string;
    const description = formData.get("description") as string;
    await addProduct(title, parseInt(price), description);
    redirect("/products-db");
  }
  return (
    <div className="flex flex-col justify-center">
      <div className="">
        <form action={createProduct} className="max-w-md mx-auto">
          <div className="mt-5">
            <label
              htmlFor="title"
              className="block text-gray-600 font-semibold mb-2"
            >
              Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="Title"
            />
          </div>
          <div className="mt-5">
            <label
              htmlFor="price"
              className="block text-gray-600 font-semibold mb-2"
            >
              Price
            </label>
            <input
              type="text"
              name="price"
              id="price"
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="Price"
            />
          </div>
          <div className="mt-5">
            <label
              htmlFor="description"
              className="block text-gray-600 font-semibold mb-2"
            >
              Description
            </label>
            <textarea
              name="description"
              id="description"
              className="w-full p-2 border border-gray-300 rounded-md"
              rows={5}
              placeholder="Description"
            ></textarea>
          </div>
          <div className="">
            {/* <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition w-full mt-5 cursor-pointer">
              Add Product
            </button> */}
            <Submit />
          </div>
        </form>
      </div>
    </div>
  );
}
