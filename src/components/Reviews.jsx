import { motion } from 'framer-motion';
import { ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../data/business';

export default function Reviews() {
  return (
    <section id="reviews" className="py-18 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Prominent 5.0 Google Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0052CC]/10 text-[#0052CC] text-xs font-bold uppercase tracking-wider mb-3">
              Customer Reviews
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight">
              Loved by EV Riders in Jaipur
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Honest feedback from electric scooter owners who trust ElectroFix EV Care for
              dependable repairs and friendly service.
            </p>
          </div>

          <a
            href={BUSINESS.mapsLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 px-5 py-4 rounded-2xl bg-[#F4F7FC] border border-slate-200/80 hover:border-[#0052CC]/40 shadow-xs transition-colors shrink-0 self-start md:self-auto"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#0B1F4D] text-[#FF5C00] font-display font-extrabold text-lg">
              {BUSINESS.rating}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-[#FF5C00]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FF5C00]" />
                ))}
              </div>
              <p className="text-xs font-bold text-[#0F172A] mt-1 inline-flex items-center gap-1">
                {BUSINESS.reviewCount} Google Reviews
                <ExternalLink className="w-3 h-3 text-[#0052CC]" />
              </p>
            </div>
          </a>
        </motion.div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex flex-col h-full rounded-2xl p-6 border transition-shadow hover:shadow-[0_14px_30px_rgba(11,31,77,0.08)] ${
                review.isHighlighted
                  ? 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                  : 'bg-[#F4F7FC] text-[#0F172A] border-slate-200/80'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-0.5 text-[#FF5C00]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FF5C00]" />
                  ))}
                </div>
                <Quote
                  className={`w-5 h-5 ${
                    review.isHighlighted ? 'text-white/25' : 'text-[#0052CC]/25'
                  }`}
                />
              </div>

              <p
                className={`text-sm leading-relaxed flex-grow ${
                  review.isHighlighted ? 'text-slate-100' : 'text-[#334155]'
                }`}
              >
                &ldquo;{review.quote}&rdquo;
              </p>

              <div
                className={`mt-5 pt-4 border-t ${
                  review.isHighlighted ? 'border-white/15' : 'border-slate-200/80'
                }`}
              >
                <p
                  className={`font-display font-bold text-sm ${
                    review.isHighlighted ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {review.name}
                </p>
                <p
                  className={`text-xs mt-0.5 ${
                    review.isHighlighted ? 'text-sky-200' : 'text-[#475569]'
                  }`}
                >
                  {review.scooter}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
