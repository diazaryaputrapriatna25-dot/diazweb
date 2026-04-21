
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import AccountCard from './components/AccountCard';
import JokiService from './components/JokiService';
import PaymentModal from './components/PaymentModal';
import { ACCOUNTS, ADMIN_PHONE } from './constants';
import { MLAccount } from './types';
import { getAIRecommendation } from './services/gemini';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState<MLAccount | null>(null);
  const [aiResponse, setAiResponse] = useState<string>("");
  const [budget, setBudget] = useState<string>("500000");
  const [pref, setPref] = useState<string>("Skin Collector");
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const askAI = async () => {
    setIsAiLoading(true);
    const res = await getAIRecommendation(Number(budget), pref);
    setAiResponse(res || "");
    setIsAiLoading(false);
  };

  if (loading) return <Preloader />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-purple-600/30">
      <Navbar />

      {/* Hero Section */}
      <header className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[url('https://picsum.photos/seed/mlbg/1920/1080')] bg-cover bg-center opacity-10 grayscale"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-950/50 via-slate-950 to-slate-950"></div>
        
        <div className="relative z-20 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl font-gaming">
            <span className="block">Dominate the Lane with</span>
            <span className="block text-purple-500 mt-2 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">YAZZSTORE Accounts</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Pusat akun Mobile Legends termurah, terpercaya, dan jasa push rank professional di Indonesia.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#accounts" className="rounded-full bg-purple-600 px-8 py-3.5 text-lg font-bold text-white hover:bg-purple-700 transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)]">
              Browse Accounts
            </a>
            <a href="#joki" className="rounded-full bg-slate-900 border border-slate-700 px-8 py-3.5 text-lg font-bold text-white hover:bg-slate-800 transition-all">
              Rank Services
            </a>
          </div>
        </div>
      </header>

      {/* AI Assistant Section */}
      <section className="py-12 bg-slate-900/50 border-y border-slate-900">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-2 mb-4 bg-purple-900/30 px-3 py-1 rounded-full border border-purple-500/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">AI Consultant Active</span>
          </div>
          <h2 className="text-2xl font-bold mb-6 text-white">Bantu saya memilih?</h2>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input 
              type="number" 
              placeholder="Budget (Rp)" 
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 focus:ring-2 ring-purple-500 outline-none"
            />
            <input 
              type="text" 
              placeholder="Preferensi (Contoh: Skin KOF)" 
              value={pref}
              onChange={(e) => setPref(e.target.value)}
              className="flex-[2] bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 focus:ring-2 ring-purple-500 outline-none"
            />
            <button 
              onClick={askAI}
              disabled={isAiLoading}
              className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl transition-all"
            >
              {isAiLoading ? "Thinking..." : "Tanya AI"}
            </button>
          </div>

          {aiResponse && (
            <div className="p-6 bg-slate-950 rounded-2xl border border-purple-900/50 text-left relative overflow-hidden">
               <div className="absolute top-0 right-0 p-2 opacity-5">
                <svg className="h-12 w-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <p className="italic text-slate-300 relative z-10 leading-relaxed">"{aiResponse}"</p>
            </div>
          )}
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        
        {/* Featured Accounts */}
        <div id="accounts" className="mb-24">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white font-gaming">Account <span className="text-purple-500">Catalogue</span></h2>
              <p className="text-slate-500 mt-2">Koleksi akun pilihan dengan keamanan terjamin.</p>
            </div>
            <a href="#" className="text-purple-400 font-bold hover:underline hidden sm:block">Lihat Semua →</a>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACCOUNTS.map(account => (
              <AccountCard 
                key={account.id} 
                account={account} 
                onSelect={(acc) => setSelectedAccount(acc)}
              />
            ))}
          </div>
        </div>

        {/* Joki Section */}
        <JokiService />

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Akun Terjual', val: '2.5k+' },
            { label: 'Pelanggan Joki', val: '800+' },
            { label: 'Rating Store', val: '4.9/5' },
            { label: 'Admin Online', val: '24/7' },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 text-center">
              <div className="text-3xl font-bold text-white mb-1 font-gaming">{stat.val}</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-purple-600 font-bold text-white text-xl">Y</div>
                <span className="text-2xl font-bold tracking-tighter text-white font-gaming">
                  YAZZ<span className="text-purple-500">STORE</span>
                </span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                YazzStore adalah platform terpercaya untuk kebutuhan gaming Mobile Legends Anda. Kami mengutamakan keamanan dan kepuasan pelanggan di setiap transaksi.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Navigation</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-purple-400">Home</a></li>
                <li><a href="#accounts" className="hover:text-purple-400">Katalog Akun</a></li>
                <li><a href="#joki" className="hover:text-purple-400">Jasa Joki</a></li>
                <li><a href="#" className="hover:text-purple-400">Testimoni</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Customer Support</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href={`https://wa.me/${ADMIN_PHONE}`} className="hover:text-purple-400">WhatsApp: {ADMIN_PHONE}</a></li>
                <li><a href="#" className="hover:text-purple-400">Email: help@yazzstore.com</a></li>
                <li><a href="#" className="hover:text-purple-400">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-purple-400">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between text-slate-600 text-xs">
            <p>© 2024 YazzStore. All rights reserved.</p>
            <p className="mt-4 md:mt-0 flex gap-4">
              <span>Made with ❤️ for MLBB Community</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <PaymentModal 
        account={selectedAccount} 
        onClose={() => setSelectedAccount(null)} 
      />

      {/* WhatsApp Floating Button */}
      <a 
        href={`https://wa.me/${ADMIN_PHONE}`} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.185-.573c.948.517 1.947.887 3.145.887 3.181 0 5.767-2.586 5.767-5.766 0-3.18-2.587-5.766-5.767-5.766zm3.444 8.273c-.147.415-.849.762-1.163.811-.314.05-1.029.145-2.091-.298-1.062-.444-1.949-1.51-2.091-1.702-.141-.193-1.144-1.521-1.144-2.905 0-1.385.726-2.066 1.035-2.355.309-.29.626-.339.833-.339.208 0 .416.002.597.01.181.008.411-.072.642.487.231.558.789 1.92.857 2.056.069.135.115.293.023.48-.092.185-.141.293-.277.457-.136.164-.29.367-.414.492-.14.139-.286.291-.123.57.163.279.726 1.198 1.557 1.94.831.741 1.53.972 1.809 1.11.279.14.442.118.604-.07.163-.189.697-.811.882-1.09.185-.279.37-.233.623-.14.254.094 1.614.762 1.892.902.278.14.462.209.531.328.07.119.07.691-.177 1.106z"/>
        </svg>
      </a>
    </div>
  );
};

export default App;
