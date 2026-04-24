import { Link, NavLink } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../context/useTheme";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold tracking-wide text-cyan-300">
          NeonMembers
        </Link>
        <div className="flex items-center gap-2 text-sm md:gap-4">
          <NavLink to="/" className="rounded-lg px-3 py-2 hover:bg-white/10">
            Home
          </NavLink>
          <NavLink to="/members" className="rounded-lg px-3 py-2 hover:bg-white/10">
            Members
          </NavLink>
          <NavLink to="/add-member" className="rounded-lg px-3 py-2 hover:bg-white/10">
            Add Member
          </NavLink>
          <button
            type="button"
            onClick={toggleTheme}
            className="ml-2 rounded-lg border border-white/20 p-2 hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
