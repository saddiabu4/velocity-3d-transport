
import React, { useState } from 'react';
import { Route } from '../../types';
import { motion } from 'framer-motion';

export const BookingView: React.FC<{ route: Route; onConfirm: () => void }> = ({ route, onConfirm }) => {
  const [passengers, setPassengers] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onConfirm();
    }, 1500);
  };

  return (
    <div className="p-8 pb-24 h-full flex flex-col">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-white mb-2">Checkout</h1>
        <p className="text-slate-400">Review your trip details and confirm payment.</p>
      </header>

      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-[2.5rem] border border-white/5 mb-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">🎫</div>
        <div className="relative z-10">
          <div className="text-blue-400 font-bold uppercase text-[10px] tracking-widest mb-1">Voyage Pass</div>
          <h2 className="text-xl font-bold text-white mb-6">{route.name}</h2>
          
          <div className="flex justify-between items-end">
            <div>
              <div className="text-slate-500 text-[10px] uppercase font-bold">Total Fare</div>
              <div className="text-3xl font-black text-white">{(parseFloat(route.price.slice(1)) * passengers).toFixed(2)}$</div>
            </div>
            <div className="text-right">
              <div className="text-slate-500 text-[10px] uppercase font-bold">Gate</div>
              <div className="text-lg font-bold text-white">E-42</div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 flex-1">
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Passengers</label>
          <div className="flex items-center gap-4 bg-slate-900 rounded-2xl p-2 border border-slate-800">
            <button 
              onClick={() => setPassengers(Math.max(1, passengers - 1))}
              className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xl active:bg-slate-700"
            >
              -
            </button>
            <div className="flex-1 text-center font-bold text-xl">{passengers}</div>
            <button 
              onClick={() => setPassengers(passengers + 1)}
              className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xl active:bg-slate-700"
            >
              +
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Payment Method</label>
          <div className="bg-slate-900 rounded-2xl p-4 flex items-center gap-4 border border-blue-500/30">
            <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">💳</div>
            <div className="flex-1">
              <div className="font-bold text-slate-200">Apple Pay</div>
              <div className="text-xs text-slate-500">**** 8291</div>
            </div>
            <div className="text-blue-400">✓</div>
          </div>
        </div>
      </div>

      <button
        onClick={handleConfirm}
        disabled={isProcessing}
        className="w-full py-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl font-black text-xl shadow-xl shadow-blue-600/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Authorizing...
          </>
        ) : (
          'Confirm & Pay'
        )}
      </button>
    </div>
  );
};
