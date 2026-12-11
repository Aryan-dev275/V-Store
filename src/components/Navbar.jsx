import { Link, NavLink } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-[#111111]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-black tracking-tight text-white">
          V<span className="text-orange-500">/</span>STORE
        </Link>
        <div className="flex items-center gap-5 sm:gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm transition ${
                isActive ? "text-orange-500" : "text-zinc-300 hover:text-white"
              }`
            }
          >
            Explore
          </NavLink>

          <Link
            to="/cart"
            className="flex items-center gap-2 text-sm text-zinc-200 transition hover:text-orange-500"
          >
            <span>Cart</span>
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-orange-600 px-1.5 text-xs font-bold text-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
