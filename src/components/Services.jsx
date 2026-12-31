import { motion } from 'framer-motion';
import {
  ArrowRight,
  BatteryCharging,
  Check,
  Cpu,
  Gauge,
  PlugZap,
  Shield,
  Wrench,
} from 'lucide-react';
import { SERVICES } from '../data/business';

const ICON_MAP = {
  'general-service': Wrench,
  'battery-bms': BatteryCharging,
  'motor-controller': Cpu,
  'charger-repair': PlugZap,
  'brakes-tyres': Shield,
  'software-sensors': Gauge,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services({ onSelectService }) {
  const handleBookClick = (serviceTitle) => {
    onSelectService(serviceTitle);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="py-18 sm:py-24 bg-[#F4F7FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0052CC]/10 text-[#0052CC] text-xs font-bold uppercase tracking-wider mb-3">
            Our EV Services
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight">
            Specialized Electric Two-Wheeler Care
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            From routine maintenance to complex lithium battery, BMS, and controller repairs — all
            handled under one roof in Jhotwara, Jaipur.
          </p>
        </motion.div>

        {/* 3x2 Responsive Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.id] || Wrench;
            const isOrange = service.accent === 'orange';

            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative flex flex-col h-full bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-[0_4px_20px_rgba(11,31,77,0.04)] hover:shadow-[0_16px_38px_rgba(11,31,77,0.1)] hover:border-[#0052CC]/30 transition-shadow"
              >
                {/* Header row: Icon + badge */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className={`flex items-center justify-center w-13 h-13 rounded-2xl shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                      isOrange
                        ? 'bg-[#FF5C00]/12 text-[#FF5C00]'
                        : 'bg-[#0052CC]/10 text-[#0052CC]'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide ${
                      isOrange
                        ? 'bg-[#FF5C00]/10 text-[#C84600]'
                        : 'bg-[#0052CC]/10 text-[#0052CC]'
                    }`}
                  >
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-[#0F172A] leading-snug group-hover:text-[#0B1F4D] transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {service.description}
                </p>

                {/* Micro highlights */}
                <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2 mb-6">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-[#334155]">
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isOrange ? 'text-[#FF5C00]' : 'text-[#0052CC]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Pre-select CTA */}
                <button
                  type="button"
                  onClick={() => handleBookClick(service.title)}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#0052CC] group-hover:text-[#FF5C00] transition-colors cursor-pointer self-start"
                >
                  <span>Book This</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
