import { motion } from 'framer-motion';
import {
  BatteryCharging,
  CheckCircle2,
  Clock,
  Cpu,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
  Zap,
} from 'lucide-react';
import { BUSINESS } from '../data/business';

const STATS = [
  { label: 'Google Rating', value: '5.0★', icon: Star, accent: 'text-[#FF5C00]' },
  { label: 'Turnaround', value: 'Same-Day Service', icon: Clock, accent: 'text-sky-300' },
  { label: 'Quality Promise', value: 'Genuine Parts', icon: ShieldCheck, accent: 'text-emerald-300' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#061332] via-[#0B1F4D] to-[#0E2A66] text-[#F8FAFC] pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle blueprint grid */}
      <div aria-hidden="true" className="absolute inset-0 ev-grid-bg opacity-65 pointer-events-none" />

      {/* Animated electric orange & royal blue glow accents */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.28, 0.4, 0.28] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#FF5C00] blur-[120px] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.16, 1], opacity: [0.26, 0.38, 0.26] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#0052CC] blur-[130px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs sm:text-sm font-semibold text-white mb-6"
            >
              <span className="flex items-center gap-1 text-[#FF5C00]">
                <Star className="w-3.5 h-3.5 fill-[#FF5C00]" />
                {BUSINESS.rating}
              </span>
              <span>Rated on Google</span>
              <span className="text-white/40">•</span>
              <span className="text-slate-200 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-300" />
                Jhotwara, Jaipur
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-tight text-white"
            >
              Fast, Reliable{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FF7B29] to-[#FF5C00]">
                EV Two-Wheeler
              </span>{' '}
              Care &amp; Repair
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Expert diagnostics, battery health checks, controller &amp; motor repair, and genuine
              spare parts for all major electric scooters —{' '}
              <span className="text-white font-semibold">
                Ola, Ather, TVS iQube, Bajaj Chetak, Hero Vida
              </span>{' '}
              and more.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5"
            >
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#FF5C00] hover:bg-[#E04E00] text-white text-sm sm:text-base font-bold shadow-[0_10px_30px_rgba(255,92,0,0.35)] hover:shadow-[0_14px_34px_rgba(255,92,0,0.45)] transition-all active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5" />
                Book Service on WhatsApp
              </a>
              <a
                href={BUSINESS.primaryPhoneTel}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 text-white text-sm sm:text-base font-bold backdrop-blur-sm transition-all active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-[#FF5C00]" />
                Call Now: {BUSINESS.primaryPhoneShort}
              </a>
            </motion.div>

            {/* Quick Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-xl mx-auto lg:mx-0"
            >
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-center lg:justify-start gap-3"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/10 shrink-0">
                      <Icon className={`w-5 h-5 ${stat.accent}`} />
                    </div>
                    <div className="text-left">
                      <div className="font-display font-bold text-sm sm:text-base text-white leading-tight">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-300">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Workshop Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-[0_24px_60px_rgba(3,10,28,0.45)]">
              {/* Top Orange Accent */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r from-[#FF5C00] via-[#FF853D] to-[#0052CC]"
              />

              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#FF5C00] text-white shadow-lg shadow-[#FF5C00]/30">
                    <Zap className="w-6 h-6 fill-white" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-white text-base leading-tight">
                      EV Diagnostic Bay
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      {BUSINESS.timings}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#0052CC]/30 border border-sky-400/30 text-[11px] font-semibold text-sky-200">
                  Jaipur Hub
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    icon: BatteryCharging,
                    title: 'Lithium Battery & BMS Check',
                    meta: 'Cell health, range & charging faults',
                    color: 'text-[#FF7B29] bg-[#FF5C00]/15',
                  },
                  {
                    icon: Cpu,
                    title: 'Controller & Motor Repair',
                    meta: 'Hall sensors, phase wires & waterproofing',
                    color: 'text-sky-300 bg-[#0052CC]/25',
                  },
                  {
                    icon: Wrench,
                    title: 'Complete General Service',
                    meta: 'Brakes, suspension, lights & calibration',
                    color: 'text-emerald-300 bg-emerald-500/15',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#061332]/65 border border-white/10"
                    >
                      <div
                        className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${item.color}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white leading-snug">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-300 mt-0.5">{item.meta}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong className="text-white">5.0★</strong> ({BUSINESS.reviewCount} Google
                    Reviews)
                  </span>
                </div>
                <a
                  href="#booking"
                  className="text-xs font-bold text-[#FF7B29] hover:text-white transition-colors"
                >
                  Reserve a slot →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
