import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiGrid,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/bulk-order", label: "Bulk Order" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  const { user, isAdmin, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `relative text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "text-accent"
        : "text-white hover:text-accent"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-primary backdrop-blur-xl border-b border-primary/10 shadow-navbar">
      <div className="container-x flex items-center justify-between h-22">

        {/* ================= Logo ================= */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logoremove.png"
            alt="VoltCart Logo"
            className="h-24 w-auto object-contain"
          />
          
        </Link>

        {/* ================= Desktop Menu ================= */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* ================= Right Side ================= */}
        <div className="hidden lg:flex items-center gap-6">

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-white hover:text-accent transition-colors duration-300"
          >
            <FiShoppingCart size={23} />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-primary text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* User */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenu(!userMenu)}
                className="flex items-center gap-2 text-white hover:text-accent transition-colors duration-300"
              >
                <FiUser size={20} />

                <span className="font-semibold">
                  {user.name?.split(" ")[0]}
                </span>
              </button>

              {userMenu && (
                <div
                  onMouseLeave={() => setUserMenu(false)}
                  className="absolute right-0 mt-4 w-56 bg-white rounded-2xl shadow-xl border border-primary/10 overflow-hidden"
                >
                  <Link
                    to="/profile"
                    onClick={() => setUserMenu(false)}
                    className="block px-5 py-3 text-primary hover:bg-primary/5 transition"
                  >
                    My Profile
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setUserMenu(false)}
                      className="flex items-center gap-2 px-5 py-3 text-primary hover:bg-primary/5 transition"
                    >
                      <FiGrid />
                      Admin Panel
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      navigate("/");
                      setUserMenu(false);
                    }}
                    className="flex items-center gap-2 w-full px-5 py-3 text-red-600 hover:bg-red-50 transition"
                  >
                    <FiLogOut />
                    Logout
                  </button>
                                  </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-6 py-2.5 rounded-xl bg-primary text-white hover:bg-accent hover:text-primary transition-all duration-300 font-semibold"
            >
              Login
            </Link>
          )}
        </div>

        {/* ================= Mobile Menu Button ================= */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-primary transition-colors duration-300"
        >
          {open ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* ================= Mobile Menu ================= */}
      {open && (
        <div className="lg:hidden bg-white border-t border-primary/10 shadow-lg">
          <div className="container-x flex flex-col py-5 gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="font-semibold text-primary hover:text-accent transition-colors duration-300"
            >
              Cart ({totalItems})
            </Link>

            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="font-semibold text-primary hover:text-accent transition-colors duration-300"
                >
                  My Profile
                </Link>

                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="font-semibold text-primary hover:text-accent transition-colors duration-300"
                  >
                    Admin Panel
                  </Link>
                )}

                <button
                  onClick={() => {
                    logout();
                    navigate("/");
                    setOpen(false);
                  }}
                  className="text-left text-red-600 font-semibold hover:text-red-700 transition-colors duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="w-fit px-6 py-3 rounded-xl bg-primary text-white hover:bg-accent hover:text-primary transition-all duration-300 font-semibold"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;