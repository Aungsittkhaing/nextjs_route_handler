import React from "react";
import fs from "fs";
const ServerComponentTwo = () => {
  fs.readFileSync("src/components/ServerComponentTwo.tsx", "utf-8");

  return (
    <div>
      <h1>ServerComponentTwo</h1>
    </div>
  );
};

export default ServerComponentTwo;
