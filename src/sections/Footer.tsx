import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';
import { Pyramid, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  const { language, isRTL } = useLanguage();
  const t = content[language].footer;

  const quickLinks = [
    { name: language === 'ar' ? 'الرئيسية' : 'Home', href: '#hero' },
    { name: language === 'ar' ? 'عن المتحف' : 'About', href: '#about' },
    { name: language === 'ar' ? 'المعارض' : 'Exhibits', href: '#exhibits' },
    { name: language === 'ar' ? 'الزيارة' : 'Visit', href: '#visit' },
    { name: language === 'ar' ? 'التذاكر' : 'Tickets', href: '#tickets' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0d0a08] border-t border-amber-500/10">
      {/* Main Footer */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                <Pyramid className="w-6 h-6 text-[#1a1510]" />
              </div>
              <span className="text-xl font-bold text-amber-100">
                {language === 'ar' ? 'المتحف المصري الكبير' : 'Grand Egyptian Museum'}
              </span>
            </div>
            <p className="text-amber-100/60 mb-6 max-w-md leading-relaxed">
              {t.description}
            </p>
            <div className="space-y-3">
              <div className={`flex items-center gap-3 text-amber-100/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <MapPin className="w-5 h-5 text-amber-500" />
                <span className="text-sm">{t.address}</span>
              </div>
              <div className={`flex items-center gap-3 text-amber-100/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Phone className="w-5 h-5 text-amber-500" />
                <span className="text-sm">{t.phone}</span>
              </div>
              <div className={`flex items-center gap-3 text-amber-100/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Mail className="w-5 h-5 text-amber-500" />
                <span className="text-sm">{t.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-amber-100 mb-6">{t.quickLinks}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-amber-100/60 hover:text-amber-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Links */}
          <div>
            <h3 className="text-lg font-bold text-amber-100 mb-6">
              {language === 'ar' ? 'روابط رسمية' : 'Official Links'}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://gem.eg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 text-amber-100/60 hover:text-amber-400 transition-colors duration-300 text-sm ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  {language === 'ar' ? 'الموقع الرسمي' : 'Official Website'}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.mota.gov.eg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 text-amber-100/60 hover:text-amber-400 transition-colors duration-300 text-sm ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  {language === 'ar' ? 'وزارة السياحة والآثار' : 'Ministry of Tourism & Antiquities'}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <p className="text-amber-100/40 text-sm text-center sm:text-left">
              {t.copyright}
            </p>
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <span className="text-amber-100/40 text-sm">
                {language === 'ar' ? 'صنع بحب لمصر' : 'Made with love for Egypt'}
              </span>
              <span className="text-amber-500">♥</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
