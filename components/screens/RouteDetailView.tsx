
import React from 'react';
import { Route } from '../../types';
import { Canvas } from '@react-three/fiber';
import { LowPolyPath } from '../SceneObjects';
import { motion } from 'framer-motion';

export const RouteDetailView: React.FC<{ route: Route; onBook: () => void }> = ({ route, onBook }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="h-[35%] relative">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
          <LowPolyPath />
        </Canvas>
        <div className="absolute top-8 left-6">
          <button onClick={() => window.history.back()} className="w-10 h-10 rounded-full bg-slate-900/50 backdrop-blur-md flex items-center justify-center border border-white/10">
            ←
          </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-900/50 backdrop-blur-2xl rounded-t-[3rem] p-8 -mt-12 border-t border-white/5 space-y-8">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
            Active Now
          </span>
          <h1 className="text-4xl font-extrabold text-white">{route.name}</h1>
          <p className="text-slate-400 mt-2">Next departure from Platform B in 4 minutes. Ultra-low latency connection detected.</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-800/50 p-4 rounded-2xl text-center border border-white/5">
            <div className="text-slate-500 text-xs uppercase font-bold">Est. Time</div>
            <div className="text-white font-bold text-lg">{route.time}</div>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-2xl text-center border border-white/5">
            <div className="text-slate-500 text-xs uppercase font-bold">Fare</div>
            <div className="text-white font-bold text-lg">{route.price}</div>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-2xl text-center border border-white/5">
            <div className="text-slate-500 text-xs uppercase font-bold">Safety</div>
            <div className="text-green-400 font-bold text-lg">AAA</div>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h3 className="text-sm font-bold text-slate-500 uppercase">Trip Details</h3>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
            <div className="flex-1 border-b border-slate-800 pb-2 text-slate-300">Origin: North Station</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
            <div className="flex-1 text-slate-300">Destination: South Port</div>
          </div>
        </div>

        <button
          onClick={onBook}
          className="w-full py-5 bg-blue-600 rounded-3xl font-black text-xl shadow-xl shadow-blue-600/20 active:scale-[0.98] transition-all"
        >
          Confirm Voyage
        </button>
      </div>
    </div>
  );
};
