import React from "react"; // ممكن تحذفيه لو React >=17
import product from "../Product";

const Name = () => {
  return <h5> {product.name} </h5>;
};

export default Name;
