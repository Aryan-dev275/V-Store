import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./components/pages/Cart";
import Navbar from "./components/Navbar";
import Homepage from "./pages/Homepage";
import VehicleDetails from "./components/pages/VehicleDetails";

const fetchApiData = async () => {
  const response = await fetch("/data.json");

  if (!response.ok) {
    throw new Error("Unable to load vehicles. Please try again.");
  }

  return response.json();
};

const App = () => {
  const [vehicles, setVehicles] = useState([]);
  const [hero, setHero] = useState({});
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchApiData();
        setVehicles(data.vehicles ?? []);
        setHero(data.hero ?? {});
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#111111] text-zinc-100">
        <Navbar cartCount={cartCount} />

        <Routes>
          <Route
            path="/"
            element={
              <Homepage
                hero={hero}
                loading={loading}
                error={error}
                vehicles={vehicles}
                addToCart={addToCart}
              />
            }
          />

          <Route
            path="/product/:id"
            element={
              <VehicleDetails
                vehicles={vehicles}
                loading={loading}
                addToCart={addToCart}
              />
            }
          />

          <Route path="/cart" element={<Cart cart={cart} />} />
        </Routes>

        <footer className="border-t border-zinc-800 px-4 py-6 text-center text-sm text-zinc-500">
          © 2026 V/STORE — Made for the love of the drive.
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
