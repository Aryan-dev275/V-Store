import React from "react";
import VehicleCards from "../VehicleCards";

const CollectionHeader = ({ setFilter, filter, filterVehicle, vehicles }) => {
  const filters = [
    { label: "All Vehicle", value: "all" },
    { label: "Cars", value: "car" },
    { label: "Bikes", value: "bike" },
  ];

  const activeIndex = filters.findIndex((item) => item.value === filter);
  const vehicleCount = filterVehicle?.length ?? 0;
  const handleFilterChange = (filterType) => {
    setFilter(filterType);
  };
  return (
    <>
      <section className="w-full bg-linear-to-b from-[#171717] to-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h4 className="text-sm font-bold text-orange-400 uppercase tracking-[0.3em] mb-3">
            Curated for you
          </h4>
          <h2 className="text-3xl font-bold">Explore the Collection</h2>
          <p className="text-gray-400 max-w-xl leading-relaxed mt-2">
            Find the right machine for your next adventure.
          </p>
        </div>
        <div className="flex justify-start mb-6 px-4 max-w-7xl mx-auto">
          <div className="relative flex gap-2 rounded-full bg-[#222222] p-1">
            <div
              className="absolute top-1 bottom-1 left-1 w-28 rounded-full bg-orange-400 transition-transform duration-300 ease-in-out"
              style={{
                transform: `translateX(${activeIndex * 108}%)`,
              }}
            ></div>
            {filters.map((items) => (
              <button
                key={items.value}
                onClick={() => handleFilterChange(items.value)}
                className={`relative z-10 w-28 py-2 rounded-full cursor-pointer whitespace-nowrap transition-colors duration-300 ${filter === items.value ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                {items.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mx-auto max-w-7xl px-4 py-2 text-gray-400 leading-relaxed">
          {vehicleCount} available vehicles
        </p>
      </section>
    </>
  );
};

export default CollectionHeader;
