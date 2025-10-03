import fs from "fs";
import React from "react";
import ServerComponentTwo from "./ServerComponentTwo";
const ServerComponentOne = () => {
  fs.readFileSync("src/components/ServerComponentOne.tsx", "utf-8");
  return (
    <div>
      <h1>ServerComponentOne</h1>
      <ServerComponentTwo />
    </div>
  );
};

export default ServerComponentOne;
