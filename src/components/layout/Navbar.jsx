import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon, Globe, Menu, X } from 'lucide-react';

export default function Navbar({ isDark, toggleTheme, currentLang, changeLang }) {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.skills'), href: '#skills' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.experience'), href: '#experience' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'py-3 glass-panel shadow-lg' : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-xl md:text-2xl font-bold font-heading tracking-wider">
          AZIZ <span className="gold-gradient-text">AABBOUR</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-gold dark:hover:text-gold-bright"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Controls & CTA */}
        <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
          {/* Language Switcher */}
          <div className="flex items-center space-x-1 text-xs border border-gray-700 dark:border-gray-800 rounded-full p-1 glass-panel">
            {['en', 'fr', 'ar'].map((lang) => (
              <button
                key={lang}
                onClick={() => changeLang(lang)}
                className={`px-2 py-1 rounded-full uppercase transition-all ${
                  currentLang === lang ? 'bg-gold text-black font-bold' : 'hover:text-gold'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-gray-700 dark:border-gray-800 hover:border-gold transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4 text-gold-bright" /> : <Moon className="w-4 h-4 text-gray-800" />}
          </button>

          {/* CTA */}
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-semibold rounded-full bg-gold hover:bg-gold-bright text-black transition-all shadow-md hover:shadow-gold/20"
          >
            {t('nav.cta')}
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center space-x-3 rtl:space-x-reverse">
          <button onClick={toggleTheme} className="p-2">
            {isDark ? <Sun className="w-5 h-5 text-gold" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-t border-gray-800 px-6 py-6 space-y-4">
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-medium hover:text-gold"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-4 border-t border-gray-800">
            <div className="flex space-x-2">
              {['en', 'fr', 'ar'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => { changeLang(lang); setMobileMenuOpen(false); }}
                  className={`px-3 py-1 rounded text-xs uppercase ${
                    currentLang === lang ? 'bg-gold text-black font-bold' : 'border border-gray-700'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2 text-xs font-semibold rounded bg-gold text-black"
            >
              {t('nav.cta')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
