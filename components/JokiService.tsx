
import React, { useState } from 'react';
import { JOKI_PACKAGES, RANKS, ADMIN_PHONE } from '../constants';

const JokiService: React.FC = () => {
  const [currentRank, setCurrentRank] = useState(RANKS[4]); // Epic
  const [targetRank, setTargetRank] = useState(RANKS[6]); // Mythic
  const [stars, setStars] = useState(1);

  const calculateTotal = () => {
    // Simplified logic for demo
    const basePrice = 10000; 
    return (basePrice * stars) + (RANKS.indexOf(targetRank) * 5000);
  };

  const handleOrder = () => {
    const message = `Halo YazzStore, saya ingin order Joki Rank dari ${currentRank} ke ${targetRank} (${stars} Star/Point). Berapa totalnya?`;
    window.open(`https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div id="joki" className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 p-6 border border-purple-900/30 shadow-2xl">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-white font-gaming mb-4">
            Professional <span className="text-purple-500">Joki Service</span>
          </h2>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Kami menyediakan jasa push rank Mobile Legends dengan pengerjaan cepat dan aman 100%. Tim kami terdiri dari mantan pro player dan player Mythic Immortal top global.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {JOKI_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                <h4 className="font-bold text-purple-400">{pkg.name}</h4>
                <p className="text-xs text-slate-500 mb-2">{pkg.description}</p>
                <span className="text-sm font-bold text-white">Mulai Rp {pkg.pricePerStar.toLocaleString('id-ID')}/Star</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full md:w-96 bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <svg className="h-5 w-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0z" />
            </svg>
            Estimator Harga
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Current Rank</label>
              <select 
                value={currentRank}
                onChange={(e) => setCurrentRank(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-purple-500"
              >
                {RANKS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Target Rank</label>
              <select 
                value={targetRank}
                onChange={(e) => setTargetRank(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-purple-500"
              >
                {RANKS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Stars / Match Count ({stars})</label>
              <input 
                type="range" min="1" max="100" value={stars}
                onChange={(e) => setStars(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            <div className="pt-4 border-t border-slate-800 mt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-400">Total Estimasi:</span>
                <span className="text-2xl font-bold text-white">Rp {calculateTotal().toLocaleString('id-ID')}</span>
              </div>
              <button 
                onClick={handleOrder}
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg transition-all"
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JokiService;
