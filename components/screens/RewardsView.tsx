
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { VelocityCoin } from '../SceneObjects';
import { motion } from 'framer-motion';

export const RewardsView: React.FC = () => {
  return (
    <div className="p-8 h-full flex flex-col">
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black text-white">Loyalty</h1>
          <p className="text-slate-500 text-sm">Tier: Silver Voyager</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-xl text-center min-w-[60px]">
          <div className="text-yellow-500 font-black text-lg">850</div>
          <div className="text-[8px] text-slate-500 font-bold uppercase">Points</div>
        </div>
      </header>

      <div className="h-48 w-full relative mb-8">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} />
          <VelocityCoin />
        </Canvas>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-32 text-slate-500 text-xs font-bold uppercase"
          >
            Velocity Token #829
          </motion.div>
        </div>
      </div>

      <div className="space-y-4 flex-1">
        <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-6 rounded-[2rem] border border-white/5 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-white font-bold mb-1">Next Tier Progress</h3>
            <p className="text-slate-500 text-xs mb-4">150 points away from Gold membership</p>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]" />
            </div>
          </div>
        </div>

        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 mt-6 ml-1">Redeem Rewards</h3>
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-slate-900/50 border border-slate-800 p-4 rounded-3xl text-left active:bg-blue-600/10 transition-all">
            <div className="text-2xl mb-2">🥤</div>
            <div className="text-white font-bold text-sm">Station Perk</div>
            <div className="text-slate-500 text-[10px] uppercase">200 pts</div>
          </button>
          <button className="bg-slate-900/50 border border-slate-800 p-4 rounded-3xl text-left active:bg-blue-600/10 transition-all">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-white font-bold text-sm">Speed Boost</div>
            <div className="text-slate-500 text-[10px] uppercase">500 pts</div>
          </button>
        </div>
      </div>
    </div>
  );
};
