
import React from 'react';
import { MLAccount } from '../types';

interface Props {
  account: MLAccount;
  onSelect: (account: MLAccount) => void;
}

const AccountCard: React.FC<Props> = ({ account, onSelect }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 shadow-lg">
      <div className="aspect-video w-full overflow-hidden">
        <img 
          src={account.imageUrl} 
          alt={account.title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {account.featured && (
          <div className="absolute top-2 left-2 rounded bg-yellow-500 px-2 py-1 text-[10px] font-bold uppercase text-slate-900">
            Premium
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors truncate">
          {account.title}
        </h3>
        
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-purple-300 bg-purple-900/30 px-2 py-0.5 rounded">
            {account.rank}
          </span>
          <div className="flex gap-3 text-slate-400 text-xs">
            <span>🛡️ {account.skins} Skins</span>
            <span>👤 {account.heroes} Heroes</span>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Price</span>
            <span className="text-xl font-bold text-white">
              Rp {account.price.toLocaleString('id-ID')}
            </span>
          </div>
          <button 
            onClick={() => onSelect(account)}
            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-bold text-white hover:bg-purple-700 transition-colors"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
