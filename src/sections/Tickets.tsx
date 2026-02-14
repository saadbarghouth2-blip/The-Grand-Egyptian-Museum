import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { Check, X, Star, Ticket } from 'lucide-react';

export default function Tickets() {
  const { language, isRTL } = useLanguage();
  const t = content[language].tickets;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="tickets"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#231a14] to-[#1a1510]"
    >
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRTL ? 'rtl' : 'ltr'}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <span className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 inline-flex items-center gap-2 text-amber-500 text-sm font-semibold tracking-wider uppercase mb-4">
            <Ticket className="w-4 h-4" />
            {t.subtitle}
          </span>
          <h2 className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-100 text-4xl sm:text-5xl font-bold text-amber-100 mb-6 font-english">
            {t.title}
          </h2>
          <p className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-200 max-w-3xl mx-auto text-lg text-amber-100/60 leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Ticket Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {t.options.map((option, index) => (
            <div
              key={index}
              className={`animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 relative ${
                option.popular ? 'md:-mt-4 md:mb-4' : ''
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {option.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-[#1a1510] text-sm font-bold">
                    <Star className="w-4 h-4 fill-current" />
                    {language === 'ar' ? 'الأكثر شعبية' : 'Most Popular'}
                  </span>
                </div>
              )}

              <div
                className={`h-full rounded-2xl p-8 ${
                  option.popular
                    ? 'bg-gradient-to-b from-amber-500/20 to-amber-900/10 border-2 border-amber-500/50 shadow-lg shadow-amber-500/20'
                    : 'bg-amber-500/5 border border-amber-500/20 hover:border-amber-500/40'
                } transition-all duration-300`}
              >
                {/* Plan Name */}
                <h3 className="text-xl font-bold text-amber-100 mb-2">{option.name}</h3>
                <p className="text-amber-100/60 text-sm mb-6">{option.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-bold text-amber-400 font-english">
                      {option.price}
                    </span>
                    <span className="text-amber-100/60">{option.currency}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {option.features.map((feature, fIndex) => (
                    <div key={fIndex} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Check className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100/80 text-sm">{feature}</span>
                    </div>
                  ))}
                  {option.notIncluded.map((item, niIndex) => (
                    <div key={niIndex} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <X className="w-5 h-5 text-amber-100/30 flex-shrink-0 mt-0.5" />
                      <span className="text-amber-100/40 text-sm line-through">{item}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-4 rounded-full font-semibold transition-all duration-300 ${
                    option.popular
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-[#1a1510] hover:shadow-lg hover:shadow-amber-500/40'
                      : 'bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                  }`}
                >
                  {option.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-600 text-center">
          <p className="text-amber-100/50 text-sm">{t.note}</p>
        </div>
      </div>

      <style>{`
        .animate-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
