import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { Landmark, Leaf, Microscope } from 'lucide-react';

export default function About() {
  const { language, isRTL } = useLanguage();
  const t = content[language].about;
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

  const features = [
    { icon: Landmark, ...t.features[0] },
    { icon: Leaf, ...t.features[1] },
    { icon: Microscope, ...t.features[2] },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#1a1510]"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(212, 175, 55, 0.1) 10px,
              rgba(212, 175, 55, 0.1) 20px
            )`,
          }}
        />
      </div>

      <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRTL ? 'rtl' : 'ltr'}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <span className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 inline-block text-amber-500 text-sm font-semibold tracking-wider uppercase mb-4">
            {t.subtitle}
          </span>
          <h2 className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-100 text-4xl sm:text-5xl font-bold text-amber-100 mb-6 font-english">
            {t.title}
          </h2>
          <p className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-200 max-w-3xl mx-auto text-lg text-amber-100/60 leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Timeline */}
        <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-300 mb-20">
          <div className={`relative ${isRTL ? 'rtl' : 'ltr'}`}>
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent hidden md:block" />
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {t.timeline.map((item, index) => (
                <div
                  key={index}
                  className="group relative"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col items-center text-center p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 hover:border-amber-500/30 transition-all duration-300">
                    <span className="text-2xl font-bold text-amber-500 mb-2 font-english">
                      {item.year}
                    </span>
                    <p className="text-sm text-amber-100/60 leading-snug">
                      {item.event}
                    </p>
                  </div>
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-amber-500 shadow-lg shadow-amber-500/50" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 group"
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className="h-full p-8 rounded-2xl bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/20 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/10 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-[#1a1510]" />
                </div>
                <h3 className="text-xl font-bold text-amber-100 mb-3">
                  {feature.title}
                </h3>
                <p className="text-amber-100/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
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
