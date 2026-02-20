import { Link } from 'react-router-dom';
import {
  HardHat,
  Receipt,
  ClipboardCheck,
  FileQuestion,
  CalendarDays,
  Calculator,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import CrossProductLinks from '../components/CrossProductLinks';

const features = [
  {
    icon: HardHat,
    title: 'Gestión de Obras',
    desc: 'Controla tareas, incidencias, partidas y avance en tiempo real.',
  },
  {
    icon: Receipt,
    title: 'Control de Gastos',
    desc: 'Registra gastos con fotos de boletas, aprueba o rechaza con un click.',
  },
  {
    icon: ClipboardCheck,
    title: 'Inspecciones',
    desc: 'Crea plantillas personalizadas, registra hallazgos con fotos y seguimiento.',
  },
  {
    icon: FileQuestion,
    title: 'RFIs',
    desc: 'Gestiona solicitudes de información con adjuntos y trazabilidad completa.',
  },
  {
    icon: CalendarDays,
    title: 'Programa de Obra',
    desc: 'Planifica actividades con diagrama Gantt y seguimiento de hitos.',
  },
  {
    icon: Calculator,
    title: 'Estimador',
    desc: 'Calcula presupuestos por partida con costos unitarios y materiales.',
  },
];

const plans = [
  {
    name: 'Starter',
    price: 'Gratis',
    popular: false,
    features: [
      '3 obras activas',
      '5 usuarios',
      'Gestión básica',
      'Control de gastos',
      'Soporte email',
    ],
  },
  {
    name: 'Pro',
    price: '$49.990/mes',
    popular: true,
    features: [
      'Obras ilimitadas',
      '25 usuarios',
      'Inspecciones',
      'RFIs',
      'Gantt',
      'Estimador',
      'Reportes PDF',
      '10 GB almacenamiento',
      'Soporte prioritario',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Personalizado',
    popular: false,
    features: [
      'Todo de Pro',
      'Usuarios ilimitados',
      'Almacenamiento ilimitado',
      'API',
      'SSO',
      'Soporte dedicado',
      'Capacitación',
    ],
  },
];

export default function ObraXPage() {
  return (
    <main className="min-h-screen bg-ns-black text-ns-text">
      {/* ─── Hero ─── */}
      <section className="pt-32 lg:pt-40 pb-24 lg:pb-36 relative text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-radial-obra pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <img
            src="/logos/obrax-icon.svg"
            alt="ObraX"
            className="w-20 h-20 mx-auto mb-8 rounded-2xl shadow-lg"
          />

          <p className="font-mono text-xs tracking-widest uppercase text-obra mb-6 animate-slide-up">
            OBRAX — CONTROL TOTAL DE OBRA
          </p>

          <h1 className="font-display text-5xl lg:text-6xl font-bold text-ns-white tracking-tighter mb-6 animate-slide-up">
            Obra<span className="text-obra">X</span>
          </h1>

          <p className="text-lg text-ns-muted max-w-2xl mx-auto animate-slide-up-delay">
            Plataforma de gestión y control de proyectos de construcción. Desde
            actas de reunión hasta seguimiento de compromisos y avance.
          </p>

          <div className="mt-10 animate-slide-up-delay">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-obra text-ns-black px-8 py-4 font-bold hover:bg-obra-light transition"
            >
              Comenzar con ObraX
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-obra mb-4">
            FUNCIONALIDADES
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-12">
            Todo para tu obra
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-ns-surface border border-ns-border rounded-xl p-8 hover:border-obra/40 transition"
              >
                <f.icon className="w-6 h-6 text-obra mb-4" />
                <h3 className="font-display font-semibold text-ns-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-ns-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-obra mb-4">
            PLANES
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-12">
            Planes simples, sin sorpresas
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-ns-surface rounded-2xl p-8 ${
                  plan.popular
                    ? 'border border-obra ring-1 ring-obra shadow-lg'
                    : 'border border-ns-border'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="font-display text-xl font-bold text-ns-white">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="bg-obra text-ns-black text-xs font-bold px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                </div>

                <p className="font-display text-4xl font-bold text-ns-white mb-8">
                  {plan.price}
                </p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-ns-muted">
                      <CheckCircle2 className="w-4 h-4 text-turno mt-0.5 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`w-full block text-center rounded-xl py-3 font-semibold transition ${
                    plan.popular
                      ? 'bg-obra text-ns-black hover:bg-obra-light'
                      : 'border border-ns-border text-ns-text hover:border-obra'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Contactar ventas' : 'Comenzar'}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Cross-product ─── */}
      <CrossProductLinks current="obrax" />
    </main>
  );
}
