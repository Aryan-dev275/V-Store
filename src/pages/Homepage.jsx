import React from "react";
import Hero from "../components/Home/Hero";
import VehicleCollection from "../components/pages/Vehiclecollection";

const Homepage = ({ hero, loading, error, vehicles, addToCart }) => {
  return (
    <>
      <Hero hero={hero} />
      <VehicleCollection
        loading={loading}
        error={error}
        addToCart={addToCart}
        vehicles={vehicles}
      />
    </>
  );
};

export default Homepage;
