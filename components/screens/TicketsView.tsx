
import React from 'react';
import { motion } from 'framer-motion';

const Ticket: React.FC<{ title: string, date: string, price: string, status: 'active' | 'used' }> = ({ title, date, price, status }) => (
  <motion.div 
    whileTap={{ scale: 0.98 }}
    className={`p-5 rounded-3xl border ${status === 'active' ? 'bg-blue-600/10 border-blue-500/20' : 'bg-slate-900/40 border-slate-800'} flex items-center gap-4`}
  >
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${status === 'active' ? 'bg-blue-600' : 'bg-slate-800'}`}>
      {status === 'active' ? '🎫' : '🏁'}
    </div>
    <div className="flex-1">
      <h4 className="text-white font-bold">{title}</h4>
      <p className="text-slate-500 text-xs">{date}</p>
    </div>
    <div className="text-right">
      <div className="text-white font-black">{price}</div>
      <div className={`text-[9px] font-bold uppercase ${status === 'active' ? 'text-blue-400' : 'text-slate-600'}`}>
        {status}
      </div>
    </div>
  </motion.div>
);

export const TicketsView: React.FC = () => {
  return (
    <div className="p-8 h-full">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-white">Your Passes</h1>
        <p className="text-slate-500 text-sm">Upcoming and historical voyages.</p>
      </header>

      <div className="space-y-6">
        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-4 ml-1">Active Now</h3>
          <Ticket title="West-Side Shuttle" date="Today, 4:15 PM" price="$4.50" status="active" />
        </section>

        <section>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 ml-1">Recent History</h3>
          <div className="space-y-3">
            <Ticket title="Downtown Hyperloop" date="March 12, 2024" price="$12.50" status="used" />
            <Ticket title="Sky-Port Drone" date="March 10, 2024" price="$24.00" status="used" />
            <Ticket title="West-Side Shuttle" date="March 08, 2024" price="$4.50" status="used" />
          </div>
        </section>
      </div>
      
      <button className="fixed bottom-28 right-8 w-16 h-16 rounded-full bg-blue-600 shadow-2xl shadow-blue-600/40 flex items-center justify-center text-2xl border-4 border-slate-950">
        ➕
      </button>
    </div>
  );
};
