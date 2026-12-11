import React from "react";
import { Link } from "react-router-dom";

const VehicleCards = ({ vehicle, addToCart }) => {
  return (
    <article className="group overflow-hidden rounded-xl border border-zinc-800 bg-[#1C1C1C] transition duration-300 hover:-translate-y-1 hover:border-zinc-800 hover:shadow-xl hover:shadow-black/20">
      <Link
        to={`/product/${vehicle.id}`}
        className="block"
        aria-label={`View details for ${vehicle.name}`}
      >
        <div className="">
          <img
            src={vehicle.thumbnail}
            alt={vehicle.name}
            loading="lazy"
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/70 px-3 py-1 text-xs font-medium capitalize text-zinc-200 backdrop-blur">
            {vehicle.type}
          </span>
        </div>
      </Link>

      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          {vehicle.brand || "V-store Select"}
        </p>
        <Link to={`/product/${vehicle.id}`}>
          <h3 className="mt-2 truncate text-lg font-semibold text-white transition group-hover:text-orange-400">
            {vehicle.name}
          </h3>
        </Link>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-xs text-zinc-500">Listed price</p>
            <p className="mt-1 text-xl font-bold text-white">
              ₹{vehicle.price}
            </p>
          </div>

          <button
            type="button"
            onClick={() => addToCart(vehicle)}
            className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-[#1C1C1C]"
          >
            + Add
          </button>
        </div>

        <Link
          to="/cart"
          className="mt-3 block rounded-lg border border-zinc-700 px-3 py-2 text-center text-sm text-zinc-300 transition hover:border-orange-500 hover:text-white"
        >
          Go to Cart
        </Link>
      </div>
    </article>
  );
};

export default VehicleCards;
