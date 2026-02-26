import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "ABOUT US", path: "/about" },
    { name: "SERVICES", path: "/services" },
    { name: "OUR PORTFOLIO", path: "/portfolio" },
    { name: "TESTIMONIALS", path: "/testimonials" },
    { name: "CONTACT US", path: "/contact" },
  ];

  return (
    <header className="w-full bg-white border-b">
      <nav className="max-w-6xl mx-auto py-2 px-4  lg:px-6">
        <div className="flex items-center justify-between h-20">
          {/* <NavLink to="/" className="flex items-center space-x-3">
            <img
              src="/logo.png"
              alt="Kushel Digi Solutions Logo"
              className="h-12 w-auto"
            />
          </NavLink> */}
          <div className="flex items-center justify-between h-20">
            <NavLink to="/" className="flex items-center">
              <div className="leading-tight">
                <h1 className="text-2xl font-extrabold tracking-wide text-[#2a3855]">
                  Kushel Digi
                </h1>
                <span className="text-sm font-semibold tracking-[4px] text-primary uppercase">
                  Solutions
                </span>
              </div>
            </NavLink>
          </div>

          <ul className="hidden lg:flex items-center space-x-10 text-sm tracking-wide font-medium text-gray-700">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `transition duration-300 ${
                      isActive ? "text-primary" : "hover:text-primary/80"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <a
              href="tel:9045301702"
              className="bg-primary text-white px-2 py-3 text-sm font-medium shadow-xl hover:bg-primary/80 transition"
            >
              CALL NOW : 9045301702
            </a>
          </div>

          <button
            className="lg:hidden text-2xl text-[#2a3855]"
            onClick={() => setIsOpen(!isOpen)}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="block"
                >
                  <FaTimes />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="block"
                >
                  <FaBars />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden border-t"
            >
              <div className="py-6">
                <ul className="flex flex-col space-y-4 text-gray-700 font-medium">
                  {navLinks.map((link, index) => (
                    <li key={index}>
                      <NavLink
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="block hover:text-primary transition"
                      >
                        {link.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <a
                  href="tel:9045301702"
                  className="mt-6 inline-block bg-primary text-white px-6 py-3 text-sm font-semibold rounded-md shadow-md hover:bg-primary/90 transition"
                >
                  CALL NOW : 9045301702
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
