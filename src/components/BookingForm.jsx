import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Zap,
} from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/business';

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const getTodayDate = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().split('T')[0];
};

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'General Inquiry / Other',
];

export default function BookingForm({ selectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    model: '',
    service: selectedService || SERVICE_OPTIONS[0],
    date: getTodayDate(),
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Sync service dropdown whenever user clicks "Book This ->" on a service card
  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanDigits = formData.phone.replace(/\D/g, '');
    if (!cleanDigits) {
      nextErrors.phone = 'Please enter your 10-digit mobile number.';
    } else if (cleanDigits.length !== 10) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!formData.model.trim()) {
      nextErrors.model = 'Please enter your EV brand or model.';
    }
    if (!formData.date) {
      nextErrors.date = 'Please select a preferred service date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanPhone = formData.phone.replace(/\D/g, '');
    const notesValue = formData.notes.trim() || 'Not specified';

    const message = `*New Service Booking - ElectroFix EV Care* ⚡\n\n*Name:* ${formData.name.trim()}\n*Phone:* ${cleanPhone}\n*EV Model:* ${formData.model.trim()}\n*Service:* ${formData.service}\n*Preferred Date:* ${formData.date}\n*Issue/Notes:* ${notesValue}`;

    const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-18 sm:py-24 bg-[#F4F7FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF5C00]/10 text-[#C84600] text-xs font-bold uppercase tracking-wider mb-3">
            Instant WhatsApp Booking
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight">
            Book Your EV Service in 30 Seconds
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Fill in your scooter details below — we&apos;ll open WhatsApp with your pre-filled
            booking so our team confirms your slot right away.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Column: Dark Navy Quick Contact Card */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0B1F4D] to-[#061332] text-[#F8FAFC] p-7 sm:p-9 shadow-[0_20px_50px_rgba(11,31,77,0.22)] relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-20 w-56 h-56 rounded-full bg-[#0052CC]/35 blur-[70px] pointer-events-none"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-sky-200 mb-5">
                <Zap className="w-3.5 h-3.5 text-[#FF5C00] fill-[#FF5C00]" />
                Direct Workshop Desk
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Quick Contact Info
              </h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                Need urgent pickup advice, battery diagnostics, or spare part availability? Reach
                ElectroFix EV Care directly.
              </p>

              {/* Contact Items */}
              <div className="mt-7 space-y-5">
                {/* Primary Number */}
                <div className="flex items-start gap-3.5">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF5C00] text-white shrink-0 shadow-md shadow-[#FF5C00]/30">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Primary WhatsApp &amp; Calling
                    </p>
                    <a
                      href={BUSINESS.primaryPhoneTel}
                      className="block font-display font-bold text-lg text-white hover:text-[#FF7B29] transition-colors mt-0.5"
                    >
                      {BUSINESS.primaryPhoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Secondary Numbers */}
                <div className="flex items-start gap-3.5">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-sky-300 border border-white/10 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Secondary Contact Numbers
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {BUSINESS.secondaryPhones.map((num) => (
                        <a
                          key={num.display}
                          href={num.tel}
                          className="text-sm font-semibold text-white hover:text-[#FF7B29] transition-colors"
                        >
                          {num.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start gap-3.5">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-emerald-300 border border-white/10 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Service Center Timings
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">{BUSINESS.timings}</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-[#FF7B29] border border-white/10 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Workshop Address
                    </p>
                    <p className="text-sm text-slate-200 leading-relaxed mt-0.5">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Social CTA */}
            <div className="relative mt-8 pt-6 border-t border-white/12 flex flex-wrap gap-3">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#FF7B29]" />
                {BUSINESS.instagramHandle}
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-sm font-semibold text-[#86EFAC] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Directly
              </a>
            </div>
          </motion.aside>

          {/* Right Column: Crisp White Form Card with Electric Orange Top Border */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 border-t-4 border-t-[#FF5C00] p-7 sm:p-9 shadow-[0_14px_40px_rgba(11,31,77,0.07)]"
          >
            <h3 className="font-display font-bold text-2xl text-[#0F172A]">
              Service Booking Form
            </h3>
            <p className="text-sm text-[#475569] mt-1">
              Fields marked with <span className="text-[#FF5C00] font-bold">*</span> are required.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    Full Name <span className="text-[#FF5C00]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g., Rohan Verma"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-[#F4F7FC]/60 focus:bg-white transition-colors outline-none ${
                      errors.name
                        ? 'border-red-500 ring-2 ring-red-100'
                        : 'border-slate-200 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    Mobile Number <span className="text-[#FF5C00]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500 select-none">
                      +91
                    </span>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      autoComplete="tel-national"
                      placeholder="95299 48612"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-[#F4F7FC]/60 focus:bg-white transition-colors outline-none ${
                        errors.phone
                          ? 'border-red-500 ring-2 ring-red-100'
                          : 'border-slate-200 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* EV Brand / Model */}
                <div>
                  <label
                    htmlFor="booking-model"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    EV Brand / Model <span className="text-[#FF5C00]">*</span>
                  </label>
                  <input
                    id="booking-model"
                    name="model"
                    type="text"
                    placeholder="e.g., Ola S1 Pro, Ather, iQube, Other"
                    value={formData.model}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-[#F4F7FC]/60 focus:bg-white transition-colors outline-none ${
                      errors.model
                        ? 'border-red-500 ring-2 ring-red-100'
                        : 'border-slate-200 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15'
                    }`}
                  />
                  {errors.model && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.model}
                    </p>
                  )}
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                  >
                    Preferred Date <span className="text-[#FF5C00]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={getTodayDate()}
                    value={formData.date}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0F172A] bg-[#F4F7FC]/60 focus:bg-white transition-colors outline-none ${
                      errors.date
                        ? 'border-red-500 ring-2 ring-red-100'
                        : 'border-slate-200 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15'
                    }`}
                  />
                  {errors.date && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.date}
                    </p>
                  )}
                </div>
              </div>

              {/* Service Required Dropdown */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                >
                  Service Required <span className="text-[#FF5C00]">*</span>
                </label>
                <select
                  id="booking-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#0F172A] bg-[#F4F7FC]/60 focus:bg-white focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 transition-colors outline-none cursor-pointer"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                >
                  Problem Description / Notes{' '}
                  <span className="text-xs font-normal text-slate-400">(Optional)</span>
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  rows={3}
                  placeholder="Describe any issue such as sudden range drop, error code, charging failure, brake noise..."
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 bg-[#F4F7FC]/60 focus:bg-white focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 transition-colors outline-none resize-none"
                />
              </div>

              {/* Success Confirmation Banner */}
              {submitted && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    WhatsApp opened with your booking details for{' '}
                    <strong>{BUSINESS.primaryPhoneDisplay}</strong>. Tap <strong>Send</strong> in
                    WhatsApp to confirm your slot!
                  </span>
                </div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-[#FF5C00] hover:bg-[#E04E00] text-white font-display font-bold text-base shadow-[0_10px_28px_rgba(255,92,0,0.32)] hover:shadow-[0_14px_34px_rgba(255,92,0,0.42)] transition-all cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Confirm Booking via WhatsApp</span>
              </motion.button>

              <p className="text-center text-xs text-slate-500">
                No advance payment required • Transparent estimate shared on WhatsApp first.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
