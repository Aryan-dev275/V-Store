import React, { useState } from "react";
import CollectionHeader from "../Home/CollectionHeader";
import ListingSection from "../Home/ListingSection";

//this is for the filtering and rendering vehicle cards

const VehicleCollection = ({ vehicles, addToCart }) => {
  const [filter, setFilter] = useState("all");

  const allVehicles = vehicles ?? [];

  const filterVehicle =
    filter === "all"
      ? allVehicles
      : allVehicles?.filter((v) => v.type === filter);
  return (
    <>
      <CollectionHeader
        vehicles={vehicles}
        setFilter={setFilter}
        filter={filter}
        filterVehicle={filterVehicle}
      />
      <ListingSection filterVehicle={filterVehicle} addToCart={addToCart} />
    </>
  );
};
export default VehicleCollection;
