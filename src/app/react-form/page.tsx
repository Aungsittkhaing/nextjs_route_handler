"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function CreatePrducts() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/react-form/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, price, description }),
      });
      if (response.status === 200) {
        router.push("/products-db");
      }
    } catch (e) {
      console.log("Error" + e);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col justify-center">
      <div className="">
        <form className="max-w-md mx-auto" onSubmit={handleSubmit}>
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
              onChange={(e) => setTitle(e.target.value)}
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
              onChange={(e) => setPrice(e.target.value)}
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
              onChange={(e) => setDescription(e.target.value)}
              id="description"
              className="w-full p-2 border border-gray-300 rounded-md"
              rows={5}
              placeholder="Description"
            ></textarea>
          </div>
          <div className="">
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition w-full mt-5 cursor-pointer"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
