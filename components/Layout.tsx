
import React, { useState, useEffect } from 'react';
import { UI_TEXT } from '../constants';
import { Locale } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  locale: Locale;
  onLanguageSwitch: (locale: Locale) => void;
  name: string; // Dynamic name from profile
}

const Layout: React.FC<LayoutProps> = ({ children, locale, onLanguageSwitch, name }) => {
  const [scrolled, setScrolled] = useState(false);
  const t = UI_TEXT[locale];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const menuItems = [
    { key: 'skills', label: t.skills },
    { key: 'experience', label: t.experience },
    { key: 'projects', label: t.projects },
    { key: 'education', label: t.education },
    { key: 'contact', label: t.contactMe }
  ];

  // Helper to get the last word of the name
  const getLogoText = () => {
    if (!name) return 'NGHIA';
    const parts = name.trim().split(/\s+/);
    return parts[parts.length - 1].toUpperCase();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020617]">
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#020617]/80 backdrop-blur-md py-4 border-b border-slate-800/50' : 'bg-transparent py-8'
      }`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div 
            className="flex items-center space-x-2 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="text-xl font-bold tracking-tighter text-white">
              <span className="text-sky-500">&lt;</span> {getLogoText()} <span className="text-sky-500">/&gt;</span>
            </span>
          </div>
          
          <div className="flex items-center space-x-4 md:space-x-10">
            <div className="hidden lg:flex items-center space-x-8 text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">
              {menuItems.map((item) => (
                <button 
                  key={item.key}
                  onClick={() => scrollToSection(item.key)} 
                  className="hover:text-sky-400 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center bg-slate-900/50 border border-slate-800 rounded-full p-1 self-center">
              <button 
                onClick={() => onLanguageSwitch('en')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                  locale === 'en' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                EN
              </button>
              <button 
                onClick={() => onLanguageSwitch('vi')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  locale === 'vi' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {locale === 'en' && <svg className="w-2.5 h-2.5 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z"/></svg>}
                VI
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-grow pt-20">
        {children}
      </main>

      <footer className="bg-[#020617] border-t border-slate-800/50 py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col items-center space-y-6">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
              © {new Date().getFullYear()} {name.toUpperCase()}. All rights reserved.
            </p>
            <div className="flex space-x-8">
              <a href="#" className="text-slate-500 hover:text-sky-500 transition-colors font-bold text-xs">LinkedIn</a>
              <a href="#" className="text-slate-500 hover:text-sky-500 transition-colors font-bold text-xs">GitHub</a>
            </div>
            <p className="text-[9px] text-slate-600 font-medium">Built with React & Gemini AI Translation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
