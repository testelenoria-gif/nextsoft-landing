import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ArrowDown, CheckCircle, Loader, Building2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const products = [
  {
    icon: '/logos/obrax-icon.svg',
    color: 'obra',
    name: 'ObraX',
    tagline: 'Control Total de Obra',
    slug: '/obrax',
    desc: 'Plataforma de gestion y control de proyectos de construccion. Desde inspecciones hasta seguimiento de avance.',
    features: [
      'Gestion de obras',
      'Control de gastos',
      'Inspecciones y Punch List',
      'RFIs y Daily Log',
      'Reportes automaticos PDF',
    ],
  },
  {
    icon: '/logos/turnomatico-icon.svg',
    color: 'turno',
    name: 'Turnomatico',
    tagline: 'Turnos Inteligentes',
    slug: '/turnomatico',
    desc: 'Sistema de gestion de turnos y filas digitales. Optimiza la atencion al publico con pantallas y metricas en tiempo real.',
    features: [
      'Filas virtuales y presenciales',
      'Pantallas de llamado',
      'Notificaciones SMS/WhatsApp',
      'Metricas de espera',
      'Multi-sucursal',
    ],
  },
  {
    icon: '/logos/clubsync-icon.svg',
    color: 'club',
    name: 'ClubSync',
    tagline: 'Gestion Deportiva',
    slug: '/clubsync',
    desc: 'Plataforma integral para administracion de clubes deportivos. Reservas, torneos y membresías en un solo lugar.',
    features: [
      'Reserva online de canchas',
      'Gestion de torneos',
      'Membresías y pagos',
      'App para socios',
      'Dashboard de rentabilidad',
    ],
  },
  {
    icon: '/logos/synkro-icon.svg',
    color: 'synkro',
    name: 'Synkro',
    tagline: 'Asistencia Inteligente',
    slug: '/synkro',
    desc: 'Control de asistencia y gestion de RRHH. Marcacion biometrica, turnos laborales y reportes en tiempo real.',
    features: [
      'Control de asistencia',
      'Gestion de turnos',
      'Geolocalizacion',
      'App movil empleados',
      'Reportes y metricas',
    ],
  },
];

const projectStatus = [
  {
    name: 'ObraX',
    color: 'obra',
    status: 'live',
    statusLabel: 'En Produccion',
    desc: 'Gestion de obras y construccion',
    slug: '/obrax',
  },
  {
    name: 'Turnomatico',
    color: 'turno',
    status: 'live',
    statusLabel: 'En Produccion',
    desc: 'Turnos y filas digitales',
    slug: '/turnomatico',
  },
  {
    name: 'ClubSync',
    color: 'club',
    status: 'live',
    statusLabel: 'En Produccion',
    desc: 'Gestion de clubes deportivos',
    slug: '/clubsync',
  },
  {
    name: 'Synkro',
    color: 'synkro',
    status: 'live',
    statusLabel: 'En Produccion',
    desc: 'Asistencia y RRHH',
    slug: '/synkro',
  },
  {
    name: 'Gcomun',
    color: 'gcomun',
    status: 'dev',
    statusLabel: 'En Desarrollo',
    desc: 'Gestion de gastos comunes y administracion de edificios',
    slug: null,
  },
];

const statusColors = {
  live: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  dev: { bg: 'bg-amber-500/15', text: 'text-amber-400', dot: 'bg-amber-400' },
};

const colorMap = {
  obra: { text: 'text-obra', border: 'border-obra/30', hoverBorder: 'hover:border-obra/60' },
  turno: { text: 'text-turno', border: 'border-turno/30', hoverBorder: 'hover:border-turno/60' },
  club: { text: 'text-club', border: 'border-club/30', hoverBorder: 'hover:border-club/60' },
  synkro: { text: 'text-synkro', border: 'border-synkro/30', hoverBorder: 'hover:border-synkro/60' },
  gcomun: { text: 'text-gcomun', border: 'border-gcomun/30', hoverBorder: 'hover:border-gcomun/60' },
};

const values = [
  {
    title: 'Simplicidad Radical',
    desc: 'Interfaces limpias que cualquier persona pueda usar sin capacitacion.',
  },
  {
    title: 'Hecho para LATAM',
    desc: 'Entendemos el mercado local. Facturacion, regulaciones e idioma nativos.',
  },
  {
    title: 'Impacto Medible',
    desc: 'Cada funcionalidad existe para ahorrar tiempo o generar ingresos.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center relative px-6 lg:px-10 pt-20">
        {/* Background glow */}
        <div className="absolute bg-radial-blue w-[700px] h-[700px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center animate-fade-in max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 border border-ns-border rounded-full px-6 py-2.5 mb-12">
            <span className="w-2 h-2 rounded-full bg-ns-primary animate-pulse-dot" />
            <span className="font-mono text-[11px] tracking-[3px] uppercase text-ns-primary-light">
              Ecosistema SaaS — 2026
            </span>
          </div>

          {/* Logo */}
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[110px] font-bold text-ns-white tracking-[-3px] leading-none animate-slide-up">
            Next<span className="text-gradient-blue">Soft</span>
          </h1>

          {/* Tagline */}
          <p className="font-mono text-xs sm:text-sm tracking-[6px] uppercase text-ns-muted mt-8 animate-slide-up-delay">
            Software que impulsa negocios
          </p>

          {/* Description */}
          <p className="max-w-lg text-base sm:text-lg text-ns-muted mt-10 leading-relaxed animate-slide-up-delay-2">
            Soluciones SaaS para gestion de obras, turnos inteligentes, clubes
            deportivos, asistencia laboral y gastos comunes. Disenado en Chile, pensado para Latinoamerica.
          </p>

          {/* CTA */}
          <Link
            to="#productos"
            className="mt-12 inline-flex items-center gap-2.5 rounded-xl bg-ns-primary px-8 py-4 text-white font-semibold text-base hover:bg-ns-primary-light transition-all shadow-lg shadow-ns-primary/20 hover:shadow-xl hover:shadow-ns-primary/30"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explorar Productos
            <ArrowDown className="w-4 h-4" />
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce-slow">
          <ChevronDown className="w-5 h-5 text-ns-muted" />
          <span className="font-mono text-[10px] tracking-[3px] uppercase text-ns-muted">
            Scroll
          </span>
        </div>
      </section>

      {/* ─── PRODUCTS ─── */}
      <section id="productos" className="py-24 lg:py-32 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-[4px] uppercase text-ns-primary-light mb-4">
            01 — Productos
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-ns-white tracking-tight mb-6">
            Ecosistema NextSoft
          </h2>
          <p className="text-lg text-ns-muted max-w-xl mb-16">
            Cinco plataformas SaaS independientes, cada una con identidad visual
            propia dentro del sistema de marca NextSoft.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROJECT STATUS ─── */}
      <section className="py-24 lg:py-32 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-[4px] uppercase text-ns-primary-light mb-4">
            02 — Roadmap
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-ns-white tracking-tight mb-6">
            Estado de Proyectos
          </h2>
          <p className="text-lg text-ns-muted max-w-xl mb-16">
            Seguimiento en tiempo real del ecosistema NextSoft. Productos en
            produccion y los que vienen en camino.
          </p>

          <div className="grid gap-4">
            {projectStatus.map((project) => {
              const colors = colorMap[project.color];
              const status = statusColors[project.status];
              const Wrapper = project.slug ? Link : 'div';
              const wrapperProps = project.slug
                ? { to: project.slug }
                : {};

              return (
                <Wrapper
                  key={project.name}
                  {...wrapperProps}
                  className={`
                    group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6
                    bg-ns-surface border ${colors.border} ${colors.hoverBorder}
                    rounded-2xl p-6 transition-all duration-300
                    ${project.slug ? 'hover:-translate-y-0.5 cursor-pointer' : ''}
                  `}
                >
                  {/* Name & desc */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={`font-display font-bold text-lg ${colors.text}`}>
                        {project.name}
                      </h3>
                      {project.status === 'dev' && (
                        <Building2 className="w-4 h-4 text-gcomun opacity-60" />
                      )}
                    </div>
                    <p className="text-sm text-ns-muted truncate">
                      {project.desc}
                    </p>
                  </div>

                  {/* Status badge */}
                  <div className={`inline-flex items-center gap-2 ${status.bg} rounded-full px-4 py-1.5 shrink-0`}>
                    <span className={`w-2 h-2 rounded-full ${status.dot} ${project.status === 'dev' ? 'animate-progress-pulse' : ''}`} />
                    <span className={`font-mono text-xs tracking-wide ${status.text}`}>
                      {project.statusLabel}
                    </span>
                  </div>

                  {/* Arrow for live products */}
                  {project.slug && (
                    <ArrowRight className="w-4 h-4 text-ns-muted group-hover:text-ns-white transition-colors hidden sm:block shrink-0" />
                  )}
                </Wrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── MISSION ─── */}
      <section className="py-24 lg:py-32 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-[4px] uppercase text-ns-primary-light mb-4">
            03 — Proposito
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-ns-white tracking-tight mb-6">
            Nuestra Mision
          </h2>

          <div className="bg-ns-surface border border-ns-border rounded-3xl p-12 lg:p-16 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-radial-blue pointer-events-none" />

            {/* Quote */}
            <p className="font-display text-2xl lg:text-3xl font-medium text-ns-white leading-relaxed tracking-tight max-w-2xl relative z-10">
              &ldquo;Crear{' '}
              <span className="text-ns-primary-light">
                software simple y poderoso
              </span>{' '}
              que transforme la manera en que las empresas latinoamericanas
              gestionan sus operaciones del dia a dia.&rdquo;
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 relative z-10">
              {values.map((value) => (
                <div key={value.title} className="border-t border-ns-border pt-6">
                  <h3 className="font-display font-semibold text-ns-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-ns-muted leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 lg:py-32 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-6">
              Transforma tu negocio con NextSoft
            </h2>
            <p className="text-lg text-ns-muted mb-10">
              Soluciones que se adaptan a tu industria. Comienza gratis y escala
              cuando lo necesites.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to="/obrax"
                className="inline-flex items-center gap-2 bg-ns-primary text-white rounded-xl px-8 py-4 font-semibold hover:bg-ns-primary-light transition"
              >
                Conocer ObraX
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/turnomatico"
                className="inline-flex items-center gap-2 border border-ns-border text-ns-text rounded-xl px-8 py-4 font-semibold hover:border-turno hover:text-ns-white transition"
              >
                Ver Turnomatico
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/clubsync"
                className="inline-flex items-center gap-2 border border-ns-border text-ns-text rounded-xl px-8 py-4 font-semibold hover:border-club hover:text-ns-white transition"
              >
                Ver ClubSync
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/synkro"
                className="inline-flex items-center gap-2 border border-ns-border text-ns-text rounded-xl px-8 py-4 font-semibold hover:border-synkro hover:text-ns-white transition"
              >
                Ver Synkro
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
