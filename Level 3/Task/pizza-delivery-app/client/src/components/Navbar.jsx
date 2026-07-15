import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = ["Menu", "Build Your Pizza", "How It Works", "About"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg/80 backdrop-blur-lg shadow-card" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 h-16">
        <a href="/" className="flex items-center gap-2 focus-ring rounded-md">
          <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-display font-bold text-sm">
            C
          </span>
          <span className="font-display font-semibold text-lg tracking-tight">Crust &amp; Co.</span>
        </a>

        <ul className="hidden md:flex items-center gap-9 text-sm font-medium text-ink/70">
          {links.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-ink transition-colors focus-ring rounded-sm">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden sm:inline-block text-sm font-medium text-ink/70 hover:text-ink transition-colors focus-ring rounded-sm px-2 py-1"
          >
            Log in
          </a>
          <a
            href="#featured"
            className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-card hover:bg-primary-dark transition-colors focus-ring"
          >
            Order Now
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
