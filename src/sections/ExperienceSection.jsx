import React from 'react';
import { timelineData } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Career Journey</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading">Experience & Milestones</h2>
        </div>

        <div className="relative border-l-2 border-gold/20 rtl:border-r-2 rtl:border-l-0 ml-4 rtl:mr-4 rtl:ml-0 space-y-12">
          {timelineData.map((item, idx) => (
            <div key={idx} className="relative pl-8 rtl:pr-8 rtl:pl-0 group">
              <div className="absolute -left-[9px] rtl:-right-[9px] top-1.5 w-4 h-4 rounded-full bg-black border-2 border-gold group-hover:bg-gold transition-colors" />
              <div className="p-6 rounded-2xl glass-panel border border-gray-800 space-y-2">
                <span className="text-xs font-bold text-gold font-mono">{item.year}</span>
                <h3 className="text-xl font-bold font-heading">{item.role}</h3>
                <h4 className="text-sm font-semibold text-gray-400">{item.company}</h4>
                <p className="text-sm text-gray-400 pt-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
