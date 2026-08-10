import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
  FiSmartphone,
  FiMonitor,
  FiHeadphones,
  FiShield,
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-primary text-white border-t border-white/10">
      <div className="container-x py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* ================= Company ================= */}
        <div>
           <Link to="/" className="flex items-center gap-3">
          <img
            src="/logoremove.png"
            alt="VoltCart Logo"
            className="h-20 w-auto object-contain"
          />
          
        </Link>

          <p className="mt-5 text-sm leading-7 text-white/70">
            VoltCart is your trusted destination for premium electronics,
            smartphones, laptops, gaming accessories, smart gadgets,
            home appliances and much more from the world's leading brands.
          </p>

          <div className="grid grid-cols-2 gap-3 mt-6 text-sm">
            <div className="flex items-center gap-2 text-white/80">
              <FiShield className="text-accent" />
              Genuine Products
            </div>

            <div className="flex items-center gap-2 text-white/80">
              <FiHeadphones className="text-accent" />
              24×7 Support
            </div>

            <div className="flex items-center gap-2 text-white/80">
              <FiSmartphone className="text-accent" />
              Latest Gadgets
            </div>

            <div className="flex items-center gap-2 text-white/80">
              <FiMonitor className="text-accent" />
              Top Brands
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4 mt-8">

            <a
              href="#"
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-all duration-300 flex items-center justify-center"
            >
              <FiFacebook size={18} />
            </a>

            <a
              href="#"
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-all duration-300 flex items-center justify-center"
            >
              <FiInstagram size={18} />
            </a>

            <a
              href="#"
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-all duration-300 flex items-center justify-center"
            >
              <FiTwitter size={18} />
            </a>

            <a
              href="#"
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-all duration-300 flex items-center justify-center"
            >
              <FiLinkedin size={18} />
            </a>

          </div>
        </div>

        {/* ================= Quick Links ================= */}
        <div>
          <h3 className="text-lg font-bold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm text-white/70">

            <li>
              <Link
                to="/"
                className="hover:text-accent transition"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/shop"
                className="hover:text-accent transition"
              >
                Shop
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-accent transition"
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-accent transition"
              >
                Contact Us
              </Link>
            </li>

            <li>
              <Link
                to="/profile"
                className="hover:text-accent transition"
              >
                My Account
              </Link>
            </li>

          </ul>
        </div>
                {/* ================= Customer Support ================= */}
        <div>
          <h3 className="text-lg font-bold mb-6">
            Customer Support
          </h3>

          <ul className="space-y-4 text-sm text-white/70">

            <li>
              <Link
                to="/cart"
                className="hover:text-accent transition"
              >
                Shopping Cart
              </Link>
            </li>

            <li>
              <Link
                to="/wishlist"
                className="hover:text-accent transition"
              >
                Wishlist
              </Link>
            </li>

            <li>
              <Link
                to="/orders"
                className="hover:text-accent transition"
              >
                Track Order
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-accent transition"
              >
                Help Center
              </Link>
            </li>

            <li>
              <Link
                to="/privacy-policy"
                className="hover:text-accent transition"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                to="/terms"
                className="hover:text-accent transition"
              >
                Terms & Conditions
              </Link>
            </li>

          </ul>
        </div>

        {/* ================= Contact ================= */}
        <div>
          <h3 className="text-lg font-bold mb-6">
            Contact Us
          </h3>

          <div className="space-y-5 text-sm text-white/70">

            <div className="flex items-start gap-3">
              <FiMapPin
                className="text-accent mt-1"
                size={18}
              />
              <span>
                New Delhi,
                <br />
                India
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FiPhone
                className="text-accent"
                size={18}
              />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex items-center gap-3">
              <FiMail
                className="text-accent"
                size={18}
              />
              <span>support@voltcart.com</span>
            </div>

          </div>

          {/* Newsletter */}
          <div className="mt-8">
            <h4 className="font-semibold mb-3">
              Subscribe Newsletter
            </h4>

            <div className="flex flex-col gap-3">

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl px-4 py-3 bg-white/10 border border-white/20 placeholder:text-white/50 focus:outline-none focus:border-accent"
              />

              <button className="btn-primary justify-center">
                Subscribe
              </button>

            </div>
          </div>
        </div>

      </div>

      {/* ================= Bottom ================= */}
      <div className="border-t border-white/10">

        <div className="container-x py-6 flex flex-col lg:flex-row items-center justify-between gap-4">

          <p className="text-sm text-white/50 text-center lg:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="text-accent font-semibold">
              VoltCart
            </span>
            . All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">

            <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
              Apple
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
              Samsung
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
              Dell
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
              HP
            </span>

            <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
              Sony
            </span>

            <span className="px-3 py-1 rounded-full bg-accent text-primary text-xs font-semibold">
              100% Genuine
            </span>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;