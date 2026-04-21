
import React, { useState } from 'react';
import { MLAccount, PaymentStatus } from '../types';

interface Props {
  account: MLAccount | null;
  onClose: () => void;
}

const PaymentModal: React.FC<Props> = ({ account, onClose }) => {
  const [status, setStatus] = useState<PaymentStatus>(PaymentStatus.IDLE);
  
  if (!account) return null;

  const handlePay = () => {
    setStatus(PaymentStatus.PROCESSING);
    setTimeout(() => {
      setStatus(PaymentStatus.SUCCESS);
    }, 2000);
  };

  const methods = [
    { name: 'DANA', icon: '🏦' },
    { name: 'OVO', icon: '🟣' },
    { name: 'GoPay', icon: '🧤' },
    { name: 'Bank Transfer', icon: '💳' },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-purple-900/40 p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">✕</button>
        
        {status === PaymentStatus.IDLE && (
          <>
            <h2 className="text-2xl font-bold text-white mb-2">Checkout Account</h2>
            <p className="text-sm text-slate-400 mb-6">{account.title}</p>
            
            <div className="space-y-3 mb-8">
              <p className="text-xs font-bold text-slate-500 uppercase">Pilih Metode Pembayaran</p>
              {methods.map((m) => (
                <button 
                  key={m.name} 
                  className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-800/50 p-4 hover:border-purple-500 transition-all"
                >
                  <div className="flex items-center gap-3 text-white font-medium">
                    <span>{m.icon}</span>
                    {m.name}
                  </div>
                  <div className="h-4 w-4 rounded-full border border-slate-600"></div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div>
                <span className="block text-xs text-slate-500">Total Tagihan</span>
                <span className="text-xl font-bold text-white">Rp {account.price.toLocaleString('id-ID')}</span>
              </div>
              <button 
                onClick={handlePay}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 px-6 rounded-lg transition-all"
              >
                Bayar Sekarang
              </button>
            </div>
          </>
        )}

        {status === PaymentStatus.PROCESSING && (
          <div className="py-12 flex flex-col items-center justify-center">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mb-6"></div>
            <p className="text-lg font-bold text-white">Memproses Pembayaran...</p>
          </div>
        )}

        {status === PaymentStatus.SUCCESS && (
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <div className="h-20 w-20 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-4xl mb-6">✓</div>
            <h3 className="text-2xl font-bold text-white mb-2">Pembayaran Berhasil!</h3>
            <p className="text-slate-400 mb-8">Data akun akan segera dikirimkan oleh admin kami melalui WhatsApp dalam 5-10 menit.</p>
            <button 
              onClick={onClose}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl"
            >
              Tutup
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
