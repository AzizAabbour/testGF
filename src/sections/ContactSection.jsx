import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-24 bg-dark-secondary/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest text-gold font-semibold">Contact</span>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading">
              {t('contact.title')}
            </h2>
            <p className="text-gray-400 text-base leading-relaxed">
              {t('contact.subtitle')}
            </p>

            <div className="space-y-4 pt-6">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">contact@azizaabbour.com</span>
              </div>
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">Worldwide / Remote</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl glass-panel border border-gray-800 space-y-6">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-400 mb-2">{t('contact.name')}</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-gray-800 focus:border-gold outline-none transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-400 mb-2">{t('contact.email')}</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-gray-800 focus:border-gold outline-none transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-400 mb-2">{t('contact.message')}</label>
                <textarea
                  rows="4"
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-gray-800 focus:border-gold outline-none transition-colors text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gold hover:bg-gold-bright text-black font-bold text-sm transition-all shadow-lg flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <span>{t('contact.submit')}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
