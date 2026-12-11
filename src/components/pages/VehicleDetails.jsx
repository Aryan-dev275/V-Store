import React from "react";
import { Link, useParams } from "react-router-dom";

const VehicleDetails = ({ vehicles, addToCart }) => {
  const { id } = useParams();
  const product = vehicles?.find((v) => v.id == id);
  // Wait for data
  if (!vehicles || vehicles.length === 0) {
    return <p>Loading...</p>;
  }
  // If product not found
  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div className="bg-linear-to-b from-[#171717] to-[#0a0a0a]   min-h-screen text-white p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-full h-96 object-cover rounded-xl shadow-lg"
          />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 ">
            {product.name}
          </h1>
          <p className="text-xl capitalize text-gray-300 mb-2">
            {product.type}
          </p>
          <p className="text-xl md:text-2xl mb-4">{product.description}</p>
          <p className="text-2xl font-semibold mb-6">
            ₹ {product.price.toLocaleString()}
          </p>
        </div>
        <div className="flex justify-evenly">
          <button
            onClick={() => addToCart(product)}
            className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
          >
            Add to Cart
          </button>
          <Link to={`/cart`}>
            <button
              onClick={() => addToCart(product)}
              className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
            >
              Go to Cart
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
