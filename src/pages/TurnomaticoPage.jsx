import { Link } from 'react-router-dom';
import {
  Users,
  Monitor,
  Smartphone,
  Timer,
  MapPin,
  Tablet,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import CrossProductLinks from '../components/CrossProductLinks';

const features = [
  {
    icon: Users,
    title: 'Filas Virtuales',
    desc: 'Filas presenciales y virtuales con seguimiento en tiempo real para tus clientes.',
  },
  {
    icon: Monitor,
    title: 'Pantallas de Llamado',
    desc: 'Pantallas configurables para llamar turnos en salas de espera y oficinas.',
  },
  {
    icon: Smartphone,
    title: 'Notificaciones',
    desc: 'Alertas por SMS y WhatsApp cuando el turno está próximo.',
  },
  {
    icon: Timer,
    title: 'Métricas de Espera',
    desc: 'Dashboard con tiempos de espera, atención promedio y eficiencia por ventanilla.',
  },
  {
    icon: MapPin,
    title: 'Multi-sucursal',
    desc: 'Gestiona múltiples sucursales desde un solo panel centralizado.',
  },
];

const apps = [
  { icon: Tablet, name: 'Tótem', desc: 'Autoservicio para clientes' },
  { icon: Monitor, name: 'Pantalla', desc: 'Display de llamado' },
  { icon: Users, name: 'Ventanilla', desc: 'App del operador' },
  { icon: BarChart3, name: 'Portal', desc: 'Admin y reportes' },
  { icon: Smartphone, name: 'App Móvil', desc: 'Para clientes' },
];

export default function TurnomaticoPage() {
  return (
    <main className="min-h-screen bg-ns-black text-ns-text">
      {/* ─── Hero ─── */}
      <section className="pt-32 lg:pt-40 pb-24 lg:pb-36 relative text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-radial-turno pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <img
            src="/logos/turnomatico-icon.svg"
            alt="Turnomático"
            className="w-20 h-20 mx-auto mb-8 rounded-2xl shadow-lg"
          />

          <p className="font-mono text-xs tracking-widest uppercase text-turno mb-6 animate-slide-up">
            TURNOMÁTICO — TURNOS INTELIGENTES
          </p>

          <h1 className="font-display text-5xl lg:text-6xl font-bold text-ns-white tracking-tighter mb-6 animate-slide-up">
            Turno<span className="text-turno">mático</span>
          </h1>

          <p className="text-lg text-ns-muted max-w-2xl mx-auto animate-slide-up-delay">
            Sistema de gestión de turnos y filas digitales. Optimiza la atención
            al público con pantallas, notificaciones y métricas en tiempo real.
          </p>

          <div className="mt-10 animate-slide-up-delay">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-turno text-ns-black px-8 py-4 font-bold hover:bg-turno-light transition"
            >
              Comenzar con Turnomático
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-turno mb-4">
            FUNCIONALIDADES
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-12">
            Atención al público, reinventada
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-ns-surface border border-ns-border rounded-xl p-8 hover:border-turno/40 transition"
              >
                <f.icon className="w-6 h-6 text-turno mb-4" />
                <h3 className="font-display font-semibold text-ns-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-ns-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Apps ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-turno mb-4">
            APLICACIONES
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-4">
            Un ecosistema de apps
          </h2>
          <p className="text-lg text-ns-muted max-w-2xl mb-12">
            Turnomático se compone de 5 aplicaciones especializadas que trabajan
            juntas.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {apps.map((app) => (
              <div
                key={app.name}
                className="bg-ns-surface border border-ns-border rounded-xl p-6 text-center hover:border-turno/40 transition"
              >
                <app.icon className="h-8 w-8 text-turno mb-3 mx-auto" />
                <h3 className="font-display font-semibold text-ns-white text-sm mb-1">
                  {app.name}
                </h3>
                <p className="text-xs text-ns-muted">{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Cross-product ─── */}
      <CrossProductLinks current="turnomatico" />
    </main>
  );
}
