"use client";
import { useFormStatus } from "react-dom";

export const Submit = () => {
  const { pending } = useFormStatus();
  return (
    <button
      className="bg-blue-500 disabled:bg-gray-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition w-full mt-5 cursor-pointer"
      disabled={pending}
    >
      Submit
    </button>
  );
};
