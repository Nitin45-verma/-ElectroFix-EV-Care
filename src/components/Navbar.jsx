import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_30px_rgba(11,31,77,0.08)] border-b border-slate-200/80'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-200/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group shrink-0 py-0.5"
            aria-label="ElectroFix EV Care Home"
          >
            <img
              src="/logo.png"
              alt="ElectroFix EV Care"
              className="h-10 sm:h-11 w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[#0B1F4D]/85 hover:text-[#0052CC] hover:bg-[#F4F7FC] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS.primaryPhoneTel}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0B1F4D] hover:text-[#0052CC] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0052CC]" />
              {BUSINESS.primaryPhoneShort}
            </a>
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#FF5C00] hover:bg-[#E04E00] text-white text-sm font-bold shadow-[0_6px_18px_rgba(255,92,0,0.28)] hover:shadow-[0_8px_22px_rgba(255,92,0,0.38)] transition-all active:scale-[0.98]"
            >
              Book Service
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#FF5C00] hover:bg-[#E04E00] text-white text-xs font-bold shadow-sm transition-colors"
            >
              Book Now
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#0B1F4D] hover:bg-[#F4F7FC] transition-colors"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-100 shadow-lg"
          >
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="block px-3.5 py-2.5 rounded-lg text-base font-semibold text-[#0B1F4D] hover:bg-[#F4F7FC] hover:text-[#0052CC] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href={BUSINESS.primaryPhoneTel}
                  onClick={handleNavClick}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#F4F7FC] text-[#0B1F4D] text-sm font-bold"
                >
                  <Phone className="w-4 h-4 text-[#0052CC]" />
                  Call {BUSINESS.primaryPhoneDisplay}
                </a>
                <a
                  href="#booking"
                  onClick={handleNavClick}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#FF5C00] hover:bg-[#E04E00] text-white text-sm font-bold shadow-sm"
                >
                  Book Service
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
