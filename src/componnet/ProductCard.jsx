import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  
  return (
    <Link to={`/product/${product.id}`}>
      <div className="shadow-lg rounded-md cursor-pointer">
        <img src={product.image} className="p-2"/>

        <div className="bg-gray-50 p-4">
          <h2 className="text-lg font-semibold my-4">
            {product.title.substring(0, 20) + "..."}
          </h2>
          <p className="text-sm bg-zinc-100 border-b-2 pb-4">
            {product.description.substring(0, 75) + "..."}
          </p>

          <div className="flex justify-between items-center mt-4">
            <p className="font-semibold">${product.price}</p>
            <p>View Details</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
