import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Zap,
} from 'lucide-react';
import { BUSINESS } from '../data/business';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Book Service', href: '#booking' },
  { label: 'Reviews', href: '#reviews' },
];

export default function LocationFooter() {
  return (
    <div id="contact">
      {/* Location & Map Band */}
      <section className="py-16 sm:py-20 bg-[#F4F7FC] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0052CC]/10 text-[#0052CC] text-xs font-bold uppercase tracking-wider mb-3">
                Visit Our Workshop
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight">
                Find ElectroFix EV Care in Jhotwara
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#475569] flex items-start gap-2 max-w-2xl">
                <MapPin className="w-4 h-4 text-[#FF5C00] shrink-0 mt-1" />
                <span>{BUSINESS.address}</span>
              </p>
            </div>

            <a
              href={BUSINESS.mapsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1F4D] hover:bg-[#0052CC] text-white text-sm font-bold transition-colors shrink-0 self-start md:self-auto"
            >
              Get Directions
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-slate-200 shadow-[0_12px_36px_rgba(11,31,77,0.08)] bg-white"
          >
            <iframe
              title="ElectroFix EV Care Location Map - Jhotwara, Jaipur"
              src={BUSINESS.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* Midnight Navy Footer */}
      <footer className="bg-[#061332] text-[#F8FAFC] pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Summary */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B1F4D] border border-white/10">
                  <Zap className="w-5 h-5 text-[#FF5C00] fill-[#FF5C00]" />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-2 right-2 h-1 rounded-full bg-[#FF5C00]"
                  />
                </div>
                <span className="font-display font-extrabold text-xl tracking-tight">
                  <span className="text-[#4D94FF]">ElectroFix</span>{' '}
                  <span className="text-white">EV Care</span>
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                {BUSINESS.tagline}. Specialists in electric scooter general service, battery &amp;
                BMS diagnostics, motor &amp; controller repairs, and genuine spare parts.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <Clock className="w-4 h-4" />
                {BUSINESS.timings}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-300 hover:text-[#FF7B29] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Numbers */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
                Contact Numbers
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href={BUSINESS.primaryPhoneTel}
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#FF7B29] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FF5C00]" />
                    {BUSINESS.primaryPhoneDisplay}
                    <span className="px-2 py-0.5 rounded-full bg-[#FF5C00]/20 text-[#FF8F4D] text-[10px] font-bold uppercase">
                      Primary
                    </span>
                  </a>
                </li>
                {BUSINESS.secondaryPhones.map((num) => (
                  <li key={num.display}>
                    <a
                      href={num.tel}
                      className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#FF7B29] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-sky-400" />
                      {num.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address & Instagram */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
                Connect &amp; Follow
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {BUSINESS.shortAddress}, Rajasthan 302012
              </p>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF5C00] to-[#E04E00] hover:from-[#FF6E1F] hover:to-[#FF5C00] text-white text-sm font-bold shadow-md transition-all"
              >
                <Instagram className="w-4 h-4" />
                Follow {BUSINESS.instagramHandle}
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 ElectroFix EV Care. All rights reserved.</p>
            <p>Serving Jhotwara &amp; All of Jaipur, Rajasthan</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
