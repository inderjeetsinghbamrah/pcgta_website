import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/association-logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Objectives", href: "#objectives" },
  { label: "News", href: "#news" },
  { label: "Gallery", href: "#gallery" },
  { label: "Documents", href: "#documents" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50 shadow-sm">
        <div className="container mx-auto flex items-center justify-between h-16 md:h-20">
          <button onClick={() => scrollTo("#home")} className="flex items-center gap-3">
            <img src={logo} alt="GPTGA Logo" className="h-10 w-10 md:h-12 md:w-12 object-contain" />
            <div className="text-left">
            <span className="block text-base md:text-lg font-heading font-bold text-primary leading-tight">
              PCGTA Punjab
            </span>
              <span className="block text-xs md:text-sm text-muted-foreground leading-tight">
              Polytechnic College Gazetted Teachers' Association
            </span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
                <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="px-3 py-2 text-base font-medium text-foreground/80 hover:text-accent transition-colors rounded-md hover:bg-accent/10"
                >
                  {link.label}
                </button>
            ))}
            <Link
                to="/login"
                className="ml-3 px-5 py-2 text-base font-semibold bg-accent text-accent-foreground rounded-md hover:bg-accent/90 transition-colors"
            >
              Admin Login
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
              <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden bg-card border-b border-border overflow-hidden"
              >
                <div className="container mx-auto py-4 flex flex-col gap-1">
                  {navLinks.map((link) => (
                      <button
                          key={link.href}
                          onClick={() => scrollTo(link.href)}
                          className="px-4 py-3 text-base font-medium text-foreground/80 hover:text-accent hover:bg-accent/10 rounded-md text-left transition-colors"
                      >
                        {link.label}
                      </button>
                  ))}
                  <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="mt-2 mx-4 px-5 py-2.5 text-base font-semibold bg-accent text-accent-foreground rounded-md text-center hover:bg-accent/90 transition-colors"
                  >
                    Admin Login
                  </Link>
                </div>
              </motion.div>
          )}
        </AnimatePresence>
      </nav>
  );
};

export default Navbar;
