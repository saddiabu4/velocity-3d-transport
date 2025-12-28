
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

export const MobileLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col h-screen w-full max-w-[430px] mx-auto bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[-10%] left-[-20%] w-[100%] h-[40%] bg-blue-600/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[100%] h-[40%] bg-purple-600/10 blur-[100px] pointer-events-none rounded-full" />
      
      <main className="flex-1 overflow-y-auto scroll-smooth z-10 pb-24">
        {children}
      </main>
    </div>
  );
};

export const BottomNav: React.FC<{ active: string; onNavigate: (screen: any) => void }> = ({ active, onNavigate }) => {
  const items = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'tickets', icon: '🎫', label: 'Passes' },
    { id: 'tracking', icon: '📡', label: 'Track' },
    { id: 'rewards', icon: '💎', label: 'Club' },
    { id: 'profile', icon: '👤', label: 'Account' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-20 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 flex items-center justify-around px-2 z-50">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`flex flex-col items-center gap-1 transition-all flex-1 ${
            active === item.id ? 'text-blue-400 scale-110' : 'text-slate-500'
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-[9px] font-bold uppercase tracking-tight">{item.label}</span>
          {active === item.id && (
            <motion.div layoutId="nav-pill" className="w-1 h-1 bg-blue-400 rounded-full mt-0.5" />
          )}
        </button>
      ))}
    </div>
  );
};
