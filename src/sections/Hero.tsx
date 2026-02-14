import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { ChevronRight, ChevronLeft, Pyramid } from 'lucide-react';

export default function Hero() {
  const { language, isRTL } = useLanguage();
  const t = content[language].hero;
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a08] via-[#1a1510] to-[#2a2018]">
        {/* Decorative pyramid shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-10">
            <div className="absolute inset-0 bg-gradient-to-b from-amber-500/20 to-transparent" 
              style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} 
            />
          </div>
          <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] opacity-5">
            <div className="absolute inset-0 bg-gradient-to-b from-amber-400/30 to-transparent" 
              style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} 
            />
          </div>
          <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] opacity-5">
            <div className="absolute inset-0 bg-gradient-to-b from-amber-400/30 to-transparent" 
              style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} 
            />
          </div>
        </div>
        
        {/* Stars effect */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-amber-200 rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: Math.random() * 0.5 + 0.2,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="text-center">
          {/* Icon */}
          <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 shadow-lg shadow-amber-500/30">
              <Pyramid className="w-10 h-10 text-[#1a1510]" />
            </div>
          </div>

          {/* Subtitle */}
          <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-100 mb-4">
            <span className="inline-block px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-medium tracking-wider uppercase">
              {t.subtitle}
            </span>
          </div>

          {/* Title */}
          <h1 className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-200 mb-6">
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600 font-english tracking-tight">
              {t.title}
            </span>
          </h1>

          {/* Description */}
          <p className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-300 max-w-3xl mx-auto text-lg sm:text-xl text-amber-100/70 mb-10 leading-relaxed">
            {t.description}
          </p>

          {/* CTA Buttons */}
          <div className={`animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-400 flex flex-col sm:flex-row gap-4 justify-center mb-16 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <button
              onClick={() => scrollToSection('#tickets')}
              className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-[#1a1510] font-semibold rounded-full hover:shadow-lg hover:shadow-amber-500/40 transition-all duration-300 flex items-center justify-center gap-2"
            >
              {t.ctaPrimary}
              {isRTL ? (
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
            <button
              onClick={() => scrollToSection('#exhibits')}
              className="px-8 py-4 border-2 border-amber-500/50 text-amber-400 font-semibold rounded-full hover:bg-amber-500/10 hover:border-amber-500 transition-all duration-300"
            >
              {t.ctaSecondary}
            </button>
          </div>

          {/* Stats */}
          <div className={`animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-500 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 ${isRTL ? 'rtl' : 'ltr'}`}>
            {t.stats.map((stat, index) => (
              <div
                key={index}
                className="group p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 hover:border-amber-500/30 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl font-bold text-amber-400 mb-1 font-english">
                  {stat.value}
                </div>
                <div className="text-sm text-amber-100/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1a1510] to-transparent" />

      <style>{`
        .animate-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
