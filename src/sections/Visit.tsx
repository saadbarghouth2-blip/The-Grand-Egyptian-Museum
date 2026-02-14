import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { MapPin, Clock, Users, Accessibility, Utensils, ShoppingBag, Baby, Eye, Headphones, Wifi } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  MapPin,
  Clock,
  Users,
  Accessibility,
};

const amenityIconMap: Record<string, React.ElementType> = {
  'Panorama Restaurant': Utensils,
  'مطعم بانوراما': Utensils,
  'Gift Shop': ShoppingBag,
  'المتجر الهدايا': ShoppingBag,
  "Children's Museum": Baby,
  'متحف الأطفال': Baby,
  'Conservation Center Tours': Eye,
  'جولات مركز الحفظ': Eye,
  'Audio Guides': Headphones,
  'الأدلة الصوتية': Headphones,
  'Free WiFi': Wifi,
  'واي فاي مجاني': Wifi,
};

export default function Visit() {
  const { language, isRTL } = useLanguage();
  const t = content[language].visit;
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
      id="visit"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#231a14]"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRTL ? 'rtl' : 'ltr'}`}>
        {/* Header */}
        <div className="text-center mb-16">
          <span className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 text-amber-500 text-sm font-semibold tracking-wider uppercase mb-4 block">
            {t.subtitle}
          </span>
          <h2 className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-100 text-4xl sm:text-5xl font-bold text-amber-100 mb-6 font-english">
            {t.title}
          </h2>
          <p className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-200 max-w-3xl mx-auto text-lg text-amber-100/60 leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.info.map((item, index) => {
            const Icon = iconMap[item.icon] || MapPin;
            return (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 group"
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <div className="h-full p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-[#1a1510]" />
                  </div>
                  <h3 className="text-lg font-bold text-amber-100 mb-2">{item.title}</h3>
                  <p className="text-amber-100/80 mb-1">{item.content}</p>
                  <p className="text-sm text-amber-100/50">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Amenities */}
        <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-700">
          <h3 className="text-2xl font-bold text-amber-100 text-center mb-8">
            {language === 'ar' ? 'المرافق والخدمات' : 'Amenities & Services'}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.amenities.map((amenity, index) => {
              const Icon = amenityIconMap[amenity.name] || Utensils;
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 hover:border-amber-500/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-100">{amenity.name}</h4>
                    <p className="text-sm text-amber-100/50">{amenity.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-600 delay-800 mt-12">
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-amber-500/10 to-amber-900/10 border border-amber-500/20">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-amber-400" />
                </div>
                <p className="text-amber-100 font-semibold mb-1">
                  {language === 'ar' ? 'هضبة الجيزة، القاهرة، مصر' : 'Giza Plateau, Cairo, Egypt'}
                </p>
                <p className="text-amber-100/50 text-sm">
                  {language === 'ar' ? '2 كم من الأهرامات الكبرى' : '2 km from the Great Pyramids'}
                </p>
              </div>
            </div>
            {/* Decorative grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `linear-gradient(rgba(212, 175, 55, 0.3) 1px, transparent 1px),
                                  linear-gradient(90deg, rgba(212, 175, 55, 0.3) 1px, transparent 1px)`,
                backgroundSize: '50px 50px',
              }}
            />
          </div>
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
