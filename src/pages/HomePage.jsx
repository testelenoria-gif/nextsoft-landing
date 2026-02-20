import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ArrowDown } from 'lucide-react';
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
];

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
      <section className="min-h-screen flex flex-col justify-center items-center text-center relative">
        {/* Background glow */}
        <div className="absolute bg-radial-blue w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-ns-border rounded-full px-4 py-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-ns-primary animate-pulse-dot" />
            <span className="font-mono text-xs tracking-widest uppercase text-ns-primary-light">
              Ecosistema SaaS — 2026
            </span>
          </div>

          {/* Logo */}
          <h1 className="font-display text-7xl sm:text-8xl lg:text-[96px] font-bold text-ns-white tracking-tighter animate-slide-up">
            Next<span className="text-gradient-blue">Soft</span>
          </h1>

          {/* Tagline */}
          <p className="font-mono text-sm tracking-[6px] uppercase text-ns-muted mt-6 animate-slide-up-delay">
            Software que impulsa negocios
          </p>

          {/* Description */}
          <p className="max-w-xl text-lg text-ns-muted mt-10 animate-slide-up-delay-2">
            Soluciones SaaS para gestion de obras, turnos inteligentes y clubes
            deportivos. Disenado en Chile, pensado para Latinoamerica.
          </p>

          {/* CTA */}
          <Link
            to="#productos"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-ns-primary px-8 py-4 text-white font-semibold hover:bg-ns-primary-light transition"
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
          <span className="font-mono text-xs tracking-widest uppercase text-ns-muted">
            Scroll
          </span>
        </div>
      </section>

      {/* ─── PRODUCTS ─── */}
      <section id="productos" className="py-24 lg:py-32 border-t border-ns-border">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <p className="font-mono text-xs tracking-[4px] uppercase text-ns-primary-light mb-4">
            01 — Productos
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-ns-white tracking-tight mb-6">
            Ecosistema NextSoft
          </h2>
          <p className="text-lg text-ns-muted max-w-xl mb-16">
            Tres plataformas SaaS independientes, cada una con identidad visual
            propia dentro del sistema de marca NextSoft.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── MISSION ─── */}
      <section className="py-24 lg:py-32 border-t border-ns-border">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <p className="font-mono text-xs tracking-[4px] uppercase text-ns-primary-light mb-4">
            02 — Proposito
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
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 text-center">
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
                className="inline-flex items-center gap-2 border border-ns-border text-ns-text rounded-xl px-8 py-4 font-semibold hover:border-ns-primary hover:text-ns-white transition"
              >
                Ver Turnomatico
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
