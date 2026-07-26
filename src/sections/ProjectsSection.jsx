import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { ExternalLink, Code } from 'lucide-react';

const categories = ["All", "Web", "Mobile", "UI/UX", "Full-Stack"];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-dark-secondary/40 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold font-semibold">Selected Work</span>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading">Featured Projects</h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs font-semibold rounded-full transition-all ${
                  activeCategory === cat
                    ? 'bg-gold text-black shadow-md shadow-gold/20'
                    : 'glass-panel border border-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl glass-panel border border-gray-800 overflow-hidden group hover:border-gold/50 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 text-xs font-bold rounded-full bg-black/70 backdrop-blur-md border border-gold/30 text-gold">
                  {project.category}
                </span>
              </div>

              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold font-heading group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="text-xs text-gray-500 font-mono">
                      #{tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4 rtl:space-x-reverse pt-4 border-t border-gray-800">
                  <a
                    href={project.liveDemo}
                    className="flex items-center space-x-2 text-xs font-bold text-gold hover:underline"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center space-x-2 text-xs font-bold text-gray-400 hover:text-white"
                  >
                    <span>Source Code</span>
                    <Code className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
