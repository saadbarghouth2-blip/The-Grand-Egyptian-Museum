import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { Crown, User, Ship, History, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  tutankhamun: Crown,
  ramses: User,
  'solar-boat': Ship,
  prehistoric: History,
};

export default function Exhibits() {
  const { language, isRTL } = useLanguage();
  const t = content[language].exhibits;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeGallery, setActiveGallery] = useState(0);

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
      id="exhibits"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#1a1510] to-[#231a14]"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl" />
      </div>

      <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRTL ? 'rtl' : 'ltr'}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <span className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 inline-flex items-center gap-2 text-amber-500 text-sm font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-4 h-4" />
            {t.subtitle}
          </span>
          <h2 className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-100 text-4xl sm:text-5xl font-bold text-amber-100 mb-6 font-english">
            {t.title}
          </h2>
          <p className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-200 max-w-3xl mx-auto text-lg text-amber-100/60 leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Gallery Navigation */}
        <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-300 mb-8">
          <div className={`flex flex-wrap justify-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {t.galleries.map((gallery, index) => {
              const Icon = iconMap[gallery.id] || Crown;
              return (
                <button
                  key={gallery.id}
                  onClick={() => setActiveGallery(index)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeGallery === index
                      ? 'bg-amber-500 text-[#1a1510]'
                      : 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {gallery.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Gallery Display */}
        <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-400">
          {t.galleries.map((gallery, index) => (
            <div
              key={gallery.id}
              className={`${activeGallery === index ? 'block' : 'hidden'}`}
            >
              <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${isRTL ? 'rtl' : 'ltr'}`}>
                {/* Gallery Image Placeholder */}
                <div className="relative group">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-amber-500/20 to-amber-900/20 border border-amber-500/20">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-amber-500/20 flex items-center justify-center">
                          {(() => {
                            const Icon = iconMap[gallery.id] || Crown;
                            return <Icon className="w-12 h-12 text-amber-400" />;
                          })()}
                        </div>
                        <span className="text-amber-400/60 text-sm">{gallery.title}</span>
                      </div>
                    </div>
                    {/* Decorative frame */}
                    <div className="absolute inset-4 border border-amber-500/20 rounded-xl pointer-events-none" />
                    <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-500/40" />
                    <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-amber-500/40" />
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-amber-500/40" />
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-500/40" />
                  </div>
                </div>

                {/* Gallery Info */}
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h3 className="text-3xl sm:text-4xl font-bold text-amber-100 mb-4 font-english">
                    {gallery.title}
                  </h3>
                  <p className="text-lg text-amber-100/70 mb-6 leading-relaxed">
                    {gallery.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-3">
                      {language === 'ar' ? 'أبرز المعالم' : 'Highlights'}
                    </h4>
                    <div className={`flex flex-wrap gap-2 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                      {gallery.highlights.map((highlight, hIndex) => (
                        <span
                          key={hIndex}
                          className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Navigation Arrows */}
                  <div className={`flex gap-3 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                    <button
                      onClick={() => setActiveGallery((prev) => (prev === 0 ? t.galleries.length - 1 : prev - 1))}
                      className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-[#1a1510] transition-all duration-300 flex items-center justify-center"
                    >
                      {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => setActiveGallery((prev) => (prev === t.galleries.length - 1 ? 0 : prev + 1))}
                      className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-[#1a1510] transition-all duration-300 flex items-center justify-center"
                    >
                      {isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Indicators */}
        <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-500 flex justify-center gap-2 mt-8">
          {t.galleries.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveGallery(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeGallery === index
                  ? 'w-8 bg-amber-500'
                  : 'bg-amber-500/30 hover:bg-amber-500/50'
              }`}
            />
          ))}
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
