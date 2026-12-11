import React from "react";
import VehicleCards from "../VehicleCards";

const ListingSection = ({ filterVehicle, addToCart }) => {
  return (
    <div className="bg-linear-to-b from-[#171717] to-[#0a0a0a] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterVehicle?.map((vehicle) => {
            return (
              <VehicleCards
                key={vehicle.id}
                vehicle={vehicle}
                addToCart={addToCart}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ListingSection;
