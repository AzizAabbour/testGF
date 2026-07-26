import React from 'react';
import { useTranslation } from 'react-i18next';
import photoProfile from '../assets/photoProfile.png';

export default function AboutSection() {
  const { t } = useTranslation();

  const stats = [
    { number: "25+", label: t('about.stat1') },
    { number: "15+", label: t('about.stat2') },
    { number: "4+", label: t('about.stat3') },
    { number: "100%", label: t('about.stat4') },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column Profile Image */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden border border-gold/30 shadow-2xl glass-panel">
              <img
                src={photoProfile}
                alt="AZIZ AABBOUR"
                className="w-full h-full object-cover object-center filter grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Right Column Bio */}
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest text-gold font-semibold">
              {t('about.title')}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading">
              {t('about.subtitle')}
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              {t('about.p1')}
            </p>

            {/* Stats Counter */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-gray-800">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl font-extrabold font-heading gold-gradient-text">
                    {stat.number}
                  </div>
                  <div className="text-xs text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
