import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Trophy,
  CreditCard,
  Smartphone,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import CrossProductLinks from '../components/CrossProductLinks';

const features = [
  {
    icon: CalendarDays,
    title: 'Reserva de Canchas',
    desc: 'Sistema de reservas online con vista de disponibilidad por hora y cancha.',
  },
  {
    icon: Trophy,
    title: 'Torneos y Ligas',
    desc: 'Gestiona torneos completos con brackets, fixtures y resultados automáticos.',
  },
  {
    icon: CreditCard,
    title: 'Membresías y Pagos',
    desc: 'Planes de socio, cobros recurrentes y control de morosidad.',
  },
  {
    icon: Smartphone,
    title: 'App para Socios',
    desc: 'Aplicación móvil para que los socios reserven y consulten actividades.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard',
    desc: 'Métricas de rentabilidad por cancha, horarios peak y ocupación.',
  },
];

const sports = [
  { emoji: '🎾', name: 'Pádel' },
  { emoji: '🎾', name: 'Tenis' },
  { emoji: '⚽', name: 'Fútbol' },
  { emoji: '🏀', name: 'Básquetbol' },
  { emoji: '🏐', name: 'Voleibol' },
  { emoji: '🏊', name: 'Natación' },
];

export default function ClubSyncPage() {
  return (
    <main className="min-h-screen bg-ns-black text-ns-text">
      {/* ─── Hero ─── */}
      <section className="pt-32 lg:pt-40 pb-24 lg:pb-36 relative text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-radial-club pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <img
            src="/logos/clubsync-icon.svg"
            alt="ClubSync"
            className="w-20 h-20 mx-auto mb-8 rounded-2xl shadow-lg"
          />

          <p className="font-mono text-xs tracking-widest uppercase text-club mb-6 animate-slide-up">
            CLUBSYNC — GESTIÓN DEPORTIVA
          </p>

          <h1 className="font-display text-5xl lg:text-6xl font-bold text-ns-white tracking-tighter mb-6 animate-slide-up">
            Club<span className="text-club">Sync</span>
          </h1>

          <p className="text-lg text-ns-muted max-w-2xl mx-auto animate-slide-up-delay">
            Plataforma integral para administración de clubes deportivos.
            Reservas, arriendo de canchas, torneos y membresías en un solo
            lugar.
          </p>

          <div className="mt-10 animate-slide-up-delay">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-club text-white px-8 py-4 font-bold hover:bg-club-light transition"
            >
              Comenzar con ClubSync
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-club mb-4">
            FUNCIONALIDADES
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-12">
            Tu club, profesionalizado
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-ns-surface border border-ns-border rounded-xl p-8 hover:border-club/40 transition"
              >
                <f.icon className="w-6 h-6 text-club mb-4" />
                <h3 className="font-display font-semibold text-ns-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-ns-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Sports ─── */}
      <section className="py-24 border-t border-ns-border">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <p className="font-mono text-xs tracking-widest uppercase text-club mb-4">
            DEPORTES
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-ns-white tracking-tight mb-4">
            Para todos los deportes
          </h2>
          <p className="text-lg text-ns-muted max-w-2xl mb-12">
            ClubSync se adapta a cualquier disciplina deportiva.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {sports.map((sport) => (
              <div
                key={sport.name}
                className="bg-ns-surface border border-ns-border rounded-xl p-6 text-center hover:border-club/40 transition"
              >
                <span className="text-[32px] mb-2 block">{sport.emoji}</span>
                <h3 className="font-display font-semibold text-ns-white text-sm">
                  {sport.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Cross-product ─── */}
      <CrossProductLinks current="clubsync" />
    </main>
  );
}
