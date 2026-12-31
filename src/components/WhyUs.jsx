import { motion } from 'framer-motion';
import { Clock, Cpu, FileCheck2, ShieldCheck } from 'lucide-react';
import { EV_BRANDS, WHY_US_FEATURES } from '../data/business';

const ICON_MAP = {
  cpu: Cpu,
  fileCheck: FileCheck2,
  clock: Clock,
  shieldCheck: ShieldCheck,
};

export default function WhyUs() {
  return (
    <section id="why-us" className="py-18 sm:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF5C00]/10 text-[#C84600] text-xs font-bold uppercase tracking-wider mb-3">
              Why ElectroFix EV Care
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight leading-tight">
              Built for Electric Scooters, Trusted Across Jaipur
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Electric two-wheelers require proper voltage testing, clean soldering, sealed
              connectors, and BMS knowledge. We focus exclusively on getting your EV back on the
              road safely without inflated service bills.
            </p>

            {/* Brands Supported */}
            <div className="mt-7 p-5 rounded-2xl bg-[#F4F7FC] border border-slate-200/70">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F4D] mb-3">
                Major EV Brands Serviced
              </p>
              <div className="flex flex-wrap gap-2">
                {EV_BRANDS.map((brand) => (
                  <span
                    key={brand}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200/80 text-xs font-semibold text-[#0B1F4D] shadow-2xs"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Feature Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_US_FEATURES.map((feature, idx) => {
              const Icon = ICON_MAP[feature.icon] || ShieldCheck;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-6 rounded-2xl bg-[#F4F7FC]/75 border border-slate-200/70 hover:bg-white hover:shadow-[0_12px_28px_rgba(11,31,77,0.07)] transition-all"
                >
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#0B1F4D] text-[#FF5C00] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0F172A] leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
