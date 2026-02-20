import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "INÍCIO", href: "/" },
    { name: "SOBRE", href: isHome ? "#sobre" : "/#sobre" },
    { name: "QUARTOS", href: "/quartos" },
    { name: "ROTA", href: isHome ? "#rota" : "/#rota" },
    { name: "CONTATO", href: isHome ? "#contato" : "/#contato" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || !isHome ? "bg-brand-cream/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-brand-olive">
          POUSADA <span className="italic">Monte Belo</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium tracking-widest hover:text-brand-olive transition-colors ${!isScrolled && isHome ? "text-white" : "text-brand-ink"}`}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://www.booking.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-brand-olive text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest hover:bg-brand-olive/90 transition-all"
          >
            RESERVE AGORA
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden ${!isScrolled && isHome ? "text-white" : "text-brand-olive"}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-cream border-b border-brand-olive/10 px-6 py-8 flex flex-col space-y-6"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-serif font-medium tracking-wide text-brand-ink"
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
};
