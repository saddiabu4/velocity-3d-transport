
import React from 'react';
import { Route } from '../../types';
import { Canvas } from '@react-three/fiber';
import { LowPolyVehicle } from '../SceneObjects';
import { motion } from 'framer-motion';

const RouteCard: React.FC<{ route: Route; onClick: () => void }> = ({ route, onClick }) => {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-slate-900/40 border border-slate-800 rounded-[2rem] p-4 flex items-center gap-4 overflow-hidden backdrop-blur-md"
    >
      <div className="w-24 h-24 shrink-0 rounded-2xl bg-slate-950 overflow-hidden relative">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} />
          <LowPolyVehicle color={route.color} />
        </Canvas>
      </div>
      
      <div className="flex-1">
        <h3 className="font-bold text-lg text-slate-100">{route.name}</h3>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 uppercase tracking-widest font-bold">
            {route.type}
          </span>
          <span className="text-slate-500 text-sm">{route.time}</span>
        </div>
      </div>

      <div className="text-right pr-2">
        <div className="text-lg font-extrabold text-blue-400">{route.price}</div>
        <div className="text-[10px] text-slate-500 uppercase font-bold">ETA 4m</div>
      </div>
    </motion.div>
  );
};

export const HomeView: React.FC<{ routes: Route[]; onSelect: (route: Route) => void; onProfileClick: () => void }> = ({ routes, onSelect, onProfileClick }) => {
  return (
    <div className="p-6 pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-slate-500 text-sm font-bold uppercase tracking-widest">Welcome back</h2>
          <h1 className="text-2xl font-black text-white">Find Your Route</h1>
        </div>
        <button 
          onClick={onProfileClick}
          className="w-12 h-12 rounded-full bg-slate-800 border-2 border-blue-500/30 flex items-center justify-center text-xl active:scale-90 transition-transform overflow-hidden"
        >
          👤
        </button>
      </header>

      <div className="mb-8">
        <div className="bg-slate-900 rounded-2xl p-4 flex items-center gap-3 border border-slate-800">
          <span className="text-xl">🔍</span>
          <input
            type="text"
            placeholder="Where to next?"
            className="bg-transparent border-none outline-none flex-1 text-slate-300 placeholder:text-slate-600"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider px-1">Nearby Services</h2>
        {routes.map((route) => (
          <RouteCard key={route.id} route={route} onClick={() => onSelect(route)} />
        ))}
      </div>
    </div>
  );
};
