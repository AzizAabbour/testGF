import React from 'react';
import { skillsGrouped } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Tech Ecosystem</span>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading">Technologies & Frameworks</h2>
          <p className="text-gray-400">A battle-tested stack built for scalability, speed, and sleek interactive interfaces.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillsGrouped).map(([category, skills]) => (
            <div key={category} className="p-8 rounded-2xl glass-panel border border-gray-800 space-y-6">
              <h3 className="text-xl font-bold font-heading capitalize gold-gradient-text">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 text-xs font-medium rounded-full bg-dark-bg border border-gray-800 hover:border-gold/40 text-gray-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
