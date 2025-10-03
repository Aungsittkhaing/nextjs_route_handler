"use client";
import { useState } from "react";

export default function DashboardPage() {
  const [input, setInput] = useState("");
  console.log("client component");
  return (
    <div>
      <h1>Dashboard Page - {input}</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </div>
  );
}
