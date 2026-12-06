import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { FaBars, FaXmark } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Discover", path: "/discover" },
    { name: "Movie Release", path: "/movie-relase" },
    { name: "Forum", path: "/forum" },
    { name: "About", path: "/about" },
  ];

  return (
    <header className="w-full absolute top-0 left-0 z-50 bg-black/20">
      <div className="flex items-center justify-between px-5 md:px-8 lg:px-12 py-5">

        {/* Logo */}
        <NavLink to="/">
          <img
            src="/images/Logo.png"
            alt="SaintStream"
            className="w-28 md:w-32 lg:w-36"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? "text-[#00925D]"
                    : "text-white hover:text-[#00925D]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="cursor-pointer text-white">
            <IoSearchOutline className="text-2xl" />
          </button>

          <button className="px-4 py-2 border border-white/40 rounded-lg text-white hover:bg-white/10 transition">
            Sign Up
          </button>

          <button className="px-4 py-2 bg-[#00925D] text-white rounded-lg hover:bg-[#007C4F] transition">
            Login
          </button>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white text-2xl"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {/* Mobile / Tablet Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#141414] border-t border-white/10 px-6 py-6">

          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `transition ${
                    isActive
                      ? "text-[#00925D]"
                      : "text-white hover:text-[#00925D]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center gap-4 mt-6 pt-5 border-t border-white/10">
            <button className="text-white text-xl">
              <IoSearchOutline />
            </button>

            <button className="flex-1 py-2 border border-white/30 rounded-lg text-white">
              Sign Up
            </button>

            <button className="flex-1 py-2 bg-[#00925D] rounded-lg text-white">
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;