import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-gray-800 bg-dark-bg text-center text-xs text-gray-500">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-heading font-bold text-sm tracking-wider text-white">
          AZIZ <span className="gold-gradient-text">AABBOUR</span>
        </div>
        <div>
          © 2026 AZIZ AABBOUR. All rights reserved. Full-Stack Developer • Mobile Developer • UI/UX Designer
        </div>
      </div>
    </footer>
  );
}
