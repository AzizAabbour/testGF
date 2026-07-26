import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Mail, Code, Globe, MessageSquare } from 'lucide-react';
import HeroSphere from '../components/three/HeroSphere';

export default function HeroSection({ isDark }) {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column Text */}
        <div className="space-y-6 text-center lg:text-left rtl:lg:text-right z-10">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 rounded-full border border-gold/30 glass-panel text-xs text-gold font-medium">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span>{t('hero.badge')}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading tracking-tight leading-none">
            AZIZ <br className="hidden sm:inline" />
            <span className="gold-gradient-text">AABBOUR</span>
          </h1>

          <p className="text-xl sm:text-2xl font-semibold font-alt text-gray-300 dark:text-gray-300">
            {t('hero.tagline')}
          </p>

          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto lg:mx-0">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-gold hover:bg-gold-bright text-black font-bold text-sm transition-all shadow-lg hover:shadow-gold/20 flex items-center space-x-2 rtl:space-x-reverse"
            >
              <span>{t('hero.primaryCta')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-full border border-gold/40 hover:border-gold glass-panel text-sm font-semibold transition-all"
            >
              {t('hero.secondaryCta')}
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center lg:justify-start space-x-6 rtl:space-x-reverse pt-6 text-gray-400">
            <a href="#" className="hover:text-gold transition-colors"><Code className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gold transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gold transition-colors"><MessageSquare className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gold transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Right Column 3D Interactive Element */}
        <div className="relative flex justify-center items-center">
          <HeroSphere isDark={isDark} />
        </div>
      </div>
    </section>
  );
}
