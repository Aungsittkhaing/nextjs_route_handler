"use client";
import React, { useState } from "react";
import { ClientComponentTwo } from "./ClientComponentTwo";

const ClientComponentOne = ({ children }: { children: React.ReactNode }) => {
  const [name, setName] = useState("ask");
  return (
    <div>
      <h1>ClientComponent One</h1>
      <p>{name}</p>
      {children}
      <ClientComponentTwo />
    </div>
  );
};

export default ClientComponentOne;
