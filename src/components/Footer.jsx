import { Link } from "react-router-dom";

const products = [
  { name: "ObraX", path: "/obrax", borderClass: "border-obra", textClass: "text-obra" },
  { name: "Turnomatico", path: "/turnomatico", borderClass: "border-turno", textClass: "text-turno" },
  { name: "ClubSync", path: "/clubsync", borderClass: "border-club", textClass: "text-club" },
  { name: "Synkro", path: "/synkro", borderClass: "border-synkro", textClass: "text-synkro" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ns-border bg-ns-black">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 py-16 flex flex-col items-center gap-8">
        {/* Logo */}
        <Link to="/" className="font-display font-bold text-2xl select-none">
          <span className="text-ns-white">Next</span>
          <span className="text-ns-primary">Soft</span>
        </Link>

        {/* Product pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {products.map((product) => (
            <Link
              key={product.path}
              to={product.path}
              className={`
                rounded-full border px-5 py-1.5 text-sm font-display font-semibold
                transition-all duration-300 hover:scale-105
                ${product.borderClass} ${product.textClass}
              `}
            >
              {product.name}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-ns-muted text-sm font-mono text-center">
          Brand Identity Guide v1.0 — NextSoft © 2026 — Chile
        </p>
      </div>
    </footer>
  );
}
