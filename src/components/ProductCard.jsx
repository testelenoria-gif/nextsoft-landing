import { Link } from "react-router-dom";

const colorMap = {
  obra: {
    text: "text-obra",
    border: "border-obra",
    glowShadow: "shadow-[0_8px_40px_rgba(245,158,11,0.15)]",
    barGradient: "from-obra to-obra-light",
    iconBg: "bg-obra/15",
    iconBorder: "border-obra/30",
  },
  turno: {
    text: "text-turno",
    border: "border-turno",
    glowShadow: "shadow-[0_8px_40px_rgba(16,185,129,0.15)]",
    barGradient: "from-turno to-turno-light",
    iconBg: "bg-turno/15",
    iconBorder: "border-turno/30",
  },
  club: {
    text: "text-club",
    border: "border-club",
    glowShadow: "shadow-[0_8px_40px_rgba(139,92,246,0.15)]",
    barGradient: "from-club to-club-light",
    iconBg: "bg-club/15",
    iconBorder: "border-club/30",
  },
  synkro: {
    text: "text-synkro",
    border: "border-synkro",
    glowShadow: "shadow-[0_8px_40px_rgba(239,68,68,0.15)]",
    barGradient: "from-synkro to-synkro-light",
    iconBg: "bg-synkro/15",
    iconBorder: "border-synkro/30",
  },
};

export default function ProductCard({ name, tagline, description, features = [], color, icon, slug }) {
  const c = colorMap[color] || colorMap.obra;

  return (
    <Link
      to={slug}
      className={`
        group relative block
        bg-ns-surface border border-ns-border rounded-2xl p-10 lg:p-12
        transition-all duration-400 overflow-hidden
        hover:-translate-y-1.5 hover:${c.border} hover:${c.glowShadow}
      `}
    >
      {/* Colored top bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${c.barGradient} opacity-60 group-hover:opacity-100 transition-opacity duration-400`}
      />

      {/* Icon */}
      <div
        className={`
          w-14 h-14 rounded-xl flex items-center justify-center mb-6
          border ${c.iconBg} ${c.iconBorder}
        `}
      >
        <img src={icon} alt={`${name} icon`} className="w-8 h-8" />
      </div>

      {/* Tagline */}
      <p className={`font-mono text-xs tracking-widest uppercase mb-2 ${c.text}`}>
        {tagline}
      </p>

      {/* Name */}
      <h3 className="font-display text-2xl lg:text-3xl font-bold text-ns-white mb-4">
        {name}
      </h3>

      {/* Description */}
      <p className="text-ns-muted text-sm lg:text-base leading-relaxed mb-6">
        {description}
      </p>

      {/* Features */}
      {features.length > 0 && (
        <ul className="space-y-2 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-ns-text text-sm">
              <span className="font-mono text-ns-muted shrink-0">→</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      {/* CTA */}
      <span
        className={`
          inline-flex items-center gap-1 font-display font-semibold text-sm
          ${c.text} group-hover:gap-2 transition-all duration-300
        `}
      >
        Conocer mas
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
