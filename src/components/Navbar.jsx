import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "ObraX", path: "/obrax", colorClass: "text-obra" },
  { name: "Turnomatico", path: "/turnomatico", colorClass: "text-turno" },
  { name: "ClubSync", path: "/clubsync", colorClass: "text-club" },
  { name: "Synkro", path: "/synkro", colorClass: "text-synkro" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-ns-black/90 backdrop-blur-md border-b border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="font-display font-bold text-2xl select-none">
            <span className="text-ns-white">Next</span>
            <span className="text-gradient-blue">Soft</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    font-display font-semibold text-sm tracking-wide transition-all duration-300
                    ${link.colorClass}
                    ${isActive ? "opacity-100" : "opacity-60 hover:opacity-100"}
                  `}
                >
                  {link.name}
                  {isActive && (
                    <span className="block h-0.5 mt-1 rounded-full bg-current" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden text-ns-white p-2 -mr-2"
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-ns-black/98 backdrop-blur-xl flex flex-col items-center justify-center gap-10 animate-fade-in">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`
                  font-display font-bold text-3xl tracking-wide transition-all duration-300
                  ${link.colorClass}
                  ${isActive ? "opacity-100" : "opacity-60 hover:opacity-100"}
                `}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
