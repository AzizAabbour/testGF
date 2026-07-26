import React from 'react';
import { servicesData } from '../data/portfolioData';
import { Code, Layout, Smartphone, Palette, Rocket, Database } from 'lucide-react';

const iconMap = {
  web: Code,
  fullstack: Layout,
  mobile: Smartphone,
  uiux: Palette,
  saas: Rocket,
  backend: Database,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-dark-secondary/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Services</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading">High-Impact Capabilities</h2>
          <p className="text-gray-400">Tailored digital engineering services for ambitious startups and global brands.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.id] || Code;
            return (
              <div
                key={service.id}
                className="p-8 rounded-2xl glass-panel border border-gray-800 hover:border-gold/50 transition-all duration-300 group hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all">
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-3">{service.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
