import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUtensils } from "react-icons/fa";
import { HiBars3, HiXMark } from "react-icons/hi2";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    "Home",
    "About",
    "Menu",
    "Gallery",
    "Testimonials",
    "Contact",
  ];

  // Navbar background on scroll
  useEffect(() => {
  const handleScroll = () => {
    const sections = document.querySelectorAll("section[id]");

    let current = "";

    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;

      if (
        window.scrollY >= top &&
        window.scrollY < top + height
      ) {
        current = section.id;
      }
    });

    if (current) {
      setActiveSection(current);
    }
  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500 rounded-full ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl shadow-2xl border border-white/10"
          : "bg-black/40 backdrop-blur-md border border-white/10"
      }`}
    >
      <div className="px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <FaUtensils className="text-[#D4AF37] text-2xl" />

          <h1 className="text-2xl font-bold">
            Lumière <span className="text-[#D4AF37]">Dining</span>
          </h1>
        </a>

        {/* Desktop Menu */}
            <ul className="hidden md:flex items-center gap-10 uppercase text-sm tracking-widest">
          {navLinks.map((link) => (
            <li key={link} className="relative">
              <motion.a
                href={`#${link.toLowerCase()}`}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2 }}
                className={`relative inline-block ${
                  activeSection === link.toLowerCase()
                    ? "text-[#D4AF37] font-semibold"
                    : "text-white hover:text-[#D4AF37]"
                }`}
              >
                {link}

                <AnimatePresence>
                  {activeSection === link.toLowerCase() && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute left-0 right-0 -bottom-2 h-[2px] bg-[#D4AF37] rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                      }}
                    />
                  )}
                </AnimatePresence>
              </motion.a>
            </li>
          ))}
        </ul>

        {/* Book Button */}
        <button className="hidden md:block bg-[#D4AF37] text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition duration-300">
          Book Table
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiXMark /> : <HiBars3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/95 backdrop-blur-xl rounded-b-3xl"
          >
            <ul className="flex flex-col items-center gap-8 py-10 uppercase tracking-widest">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className={`transition duration-300 ${
                      activeSection === link.toLowerCase()
                        ? "text-[#D4AF37] font-semibold"
                        : "text-white hover:text-[#D4AF37]"
                    }`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;