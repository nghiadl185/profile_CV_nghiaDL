
import React, { useEffect, useState, useCallback } from 'react';
import Layout from './components/Layout';
import Resume from './components/Resume';
import AdminDashboard from './components/AdminDashboard';
import { trackVisit } from './services/analytics';
import { translateCVData } from './services/gemini';
import { storage } from './services/storage';
import { CVData, Locale } from './types';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [locale, setLocale] = useState<Locale>('en');
  const [currentData, setCurrentData] = useState<CVData>(storage.getCVData());
  const [isTranslating, setIsTranslating] = useState(false);
  const [cachedTranslations, setCachedTranslations] = useState<{ [key: string]: CVData }>({
    en: storage.getCVData()
  });

  useEffect(() => {
    // Check if user is already "logged in" for the session
    const auth = sessionStorage.getItem('admin_auth');
    if (auth === 'true') setIsAdmin(true);

    // Track visit on public home
    if (!isAdmin && (window.location.hash === '#/' || window.location.hash === '')) {
      trackVisit();
    }
  }, [isAdmin]);

  const handleLanguageSwitch = useCallback(async (newLocale: Locale) => {
    if (newLocale === locale) return;
    
    if (cachedTranslations[newLocale]) {
      setLocale(newLocale);
      setCurrentData(cachedTranslations[newLocale]);
      return;
    }

    if (newLocale === 'vi') {
      setIsTranslating(true);
      try {
        const translated = await translateCVData(currentData);
        setCachedTranslations(prev => ({ ...prev, vi: translated }));
        setCurrentData(translated);
        setLocale(newLocale);
      } catch (error) {
        alert("Failed to translate via AI. Please try again later.");
      } finally {
        setIsTranslating(false);
      }
    } else {
      setLocale('en');
      setCurrentData(storage.getCVData());
    }
  }, [locale, cachedTranslations, currentData]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'nghiadl185') { // Simple demo password
      setIsAdmin(true);
      setShowLogin(false);
      sessionStorage.setItem('admin_auth', 'true');
    } else {
      alert('Incorrect password');
    }
  };

  const handleDataUpdate = (newData: CVData) => {
    storage.saveCVData(newData);
    setCurrentData(newData);
    // Invalidate VI cache when base data changes
    setCachedTranslations({ en: newData });
    if (locale === 'vi') setLocale('en');
  };

  if (isAdmin) {
    return (
      <AdminDashboard 
        data={currentData} 
        onUpdate={handleDataUpdate} 
        onLogout={() => {
          setIsAdmin(false);
          setPassword(''); // Clear password on logout
          sessionStorage.removeItem('admin_auth');
        }} 
      />
    );
  }

  return (
    <Layout 
      locale={locale} 
      onLanguageSwitch={handleLanguageSwitch} 
      name={currentData.profile.name}
    >
      <div className="relative">
        <button 
          onClick={() => setShowLogin(true)}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-sky-500 transition-all z-40"
          title="Admin Login"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
        </button>

        {showLogin && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="glass-card p-8 rounded-3xl w-full max-w-sm space-y-6">
              <h2 className="text-2xl font-bold text-white text-center">Admin Access</h2>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <input 
                  type="password" 
                  autoFocus
                  placeholder="Enter Password" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-sky-500 outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="flex gap-3">
                  <button type="button" onClick={() => { setShowLogin(false); setPassword(''); }} className="flex-1 py-3 rounded-xl border border-slate-800 text-slate-400 font-bold text-sm">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl bg-sky-600 text-white font-bold text-sm">Login</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {isTranslating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]/60 backdrop-blur-xl">
            <div className="flex flex-col items-center space-y-6 glass-card p-12 rounded-[3rem] border-sky-500/30">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="text-sky-500 animate-pulse font-black text-xs">AI</span>
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-bold text-white">Gemini is translating...</p>
                <p className="text-sm text-slate-400">Context-aware professional translation</p>
              </div>
            </div>
          </div>
        )}
        <Resume data={currentData} />
      </div>
    </Layout>
  );
};

export default App;
