import { Link } from "react-router-dom";

const allProducts = [
  {
    slug: "obrax",
    name: "ObraX",
    tagline: "Gestion de obra inteligente",
    icon: "/logos/obrax-icon.svg",
    path: "/obrax",
    textClass: "text-obra",
    borderHover: "hover:border-obra",
    iconBg: "bg-obra/15",
    iconBorder: "border-obra/30",
  },
  {
    slug: "turnomatico",
    name: "Turnomatico",
    tagline: "Turnos sin friccion",
    icon: "/logos/turnomatico-icon.svg",
    path: "/turnomatico",
    textClass: "text-turno",
    borderHover: "hover:border-turno",
    iconBg: "bg-turno/15",
    iconBorder: "border-turno/30",
  },
  {
    slug: "clubsync",
    name: "ClubSync",
    tagline: "Gestion deportiva moderna",
    icon: "/logos/clubsync-icon.svg",
    path: "/clubsync",
    textClass: "text-club",
    borderHover: "hover:border-club",
    iconBg: "bg-club/15",
    iconBorder: "border-club/30",
  },
  {
    slug: "synkro",
    name: "Synkro",
    tagline: "Asistencia inteligente",
    icon: "/logos/synkro-icon.svg",
    path: "/synkro",
    textClass: "text-synkro",
    borderHover: "hover:border-synkro",
    iconBg: "bg-synkro/15",
    iconBorder: "border-synkro/30",
  },
];

export default function CrossProductLinks({ current }) {
  const others = allProducts.filter((p) => p.slug !== current);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Heading */}
        <p className="font-mono text-xs tracking-widest uppercase text-ns-primary-light mb-8 text-center">
          Tambien de NextSoft
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {others.map((product) => (
            <Link
              key={product.slug}
              to={product.path}
              className={`
                group flex items-center gap-4
                bg-ns-surface border border-ns-border rounded-xl p-6
                ${product.borderHover}
                transition-all duration-300
              `}
            >
              {/* Icon */}
              <div
                className={`
                  w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                  border ${product.iconBg} ${product.iconBorder}
                `}
              >
                <img
                  src={product.icon}
                  alt={`${product.name} icon`}
                  className="w-5 h-5"
                />
              </div>

              {/* Text */}
              <div>
                <h4 className="font-display font-semibold text-ns-white text-base">
                  {product.name}
                </h4>
                <p className={`font-mono text-xs ${product.textClass}`}>
                  {product.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
