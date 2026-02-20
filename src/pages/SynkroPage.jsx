import { Link } from 'react-router-dom';
import {
  Fingerprint,
  Clock,
  MapPin,
  BarChart3,
  Smartphone,
  UserCheck,
  ArrowRight,
} from 'lucide-react';
import CrossProductLinks from '../components/CrossProductLinks';

const features = [
  {
    icon: Fingerprint,
    title: 'Control de Asistencia',
    desc: 'Registro biométrico, QR o NFC. Marcación de entrada y salida en tiempo real.',
  },
  {
    icon: Clock,
    title: 'Gestión de Turnos',
    desc: 'Planifica turnos rotativos, nocturnos y especiales con calendario visual.',
  },
  {
    icon: MapPin,
    title: 'Geolocalización',
    desc: 'Verifica ubicación al momento del marcaje. Ideal para equipos en terreno.',
  },
  {
    icon: BarChart3,
    title: 'Reportes y Métricas',
    desc: 'Dashboard con horas trabajadas, atrasos, inasistencias y horas extra.',
  },
  {
    icon: Smartphone,
    title: 'App Móvil',
    desc: 'Los empleados marcan desde su celular con verificación de identidad.',
  },
  {
    icon: UserCheck,
    title: 'Multi-empresa',
    desc: 'Gestiona múltiples empresas y sucursales desde un panel centralizado.',
  },
];

const devices = [
  { emoji: '📱', name: 'App Móvil', desc: 'iOS y Android' },
  { emoji: '🖥️', name: 'Web', desc: 'Panel admin' },
  { emoji: '📟', name: 'Reloj Control', desc: 'Dispositivo NFC' },
  { emoji: '📷', name: 'QR Code', desc: 'Escaneo rápido' },
  { emoji: '👆', name: 'Biométrico', desc: 'Huella digital' },
];

export default function SynkroPage() {
  return (
    <main className="min-h-screen bg-ns-black text-ns-text">
      {/* ─── Hero ─── */}
      <section className="pt-32 lg:pt-40 pb-24 lg:pb-36 relative text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-radial-synkro pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <img
            src="/logos/synkro-icon.svg"
            alt="Synkro"
            className="w-20 h-20 mx-auto mb-8 rounded-2xl shadow-lg"
          />

          <p className="font-mono text-xs tracking-widest uppercase text-synkro mb-6 animate-slide-up">
            SYNKRO — ASISTENCIA INTELIGENTE
          </p>

          <h1 className="font-display text-5xl lg:text-6xl font-bold text-ns-white tracking-tighter mb-6 animate-slide-up">
            Syn<span className="text-synkro">kro</span>
          </h1>

          <p className="text-lg text-ns-muted max-w-2xl mx-auto animate-slide-up-delay">
            Plataforma de control de asistencia y gestión de RRHH. Turnos,
            marcación biométrica, reportes y geolocalización en un solo lugar.
          </p>

          <div className="mt-10 animate-slide-up-delay">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-synkro text-white px-8 py-4 font-bold hover:bg-synkro-light transition"
            >
              Comenzar con Synkro
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-synkro mb-4">
            FUNCIONALIDADES
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-12">
            Control total de asistencia
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-ns-surface border border-ns-border rounded-xl p-8 hover:border-synkro/40 transition"
              >
                <f.icon className="w-6 h-6 text-synkro mb-4" />
                <h3 className="font-display font-semibold text-ns-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-ns-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Devices ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-synkro mb-4">
            DISPOSITIVOS
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-4">
            Marca desde cualquier lugar
          </h2>
          <p className="text-lg text-ns-muted max-w-2xl mb-12">
            Synkro se integra con múltiples métodos de marcación para adaptarse
            a tu empresa.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {devices.map((device) => (
              <div
                key={device.name}
                className="bg-ns-surface border border-ns-border rounded-xl p-6 text-center hover:border-synkro/40 transition"
              >
                <span className="text-[32px] mb-2 block">{device.emoji}</span>
                <h3 className="font-display font-semibold text-ns-white text-sm mb-1">
                  {device.name}
                </h3>
                <p className="text-xs text-ns-muted">{device.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Cross-product ─── */}
      <CrossProductLinks current="synkro" />
    </main>
  );
}
