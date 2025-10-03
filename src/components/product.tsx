import React from "react";

const Product = async () => {
  await new Promise((resolve) => setTimeout(resolve, 4000));

  return <div>product</div>;
};

export default Product;
