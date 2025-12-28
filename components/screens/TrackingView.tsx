
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { RadarGrid, LowPolyVehicle } from '../SceneObjects';
import { motion } from 'framer-motion';

export const TrackingView: React.FC = () => {
  return (
    <div className="h-full flex flex-col relative">
      <div className="h-[60%] w-full">
        <Canvas camera={{ position: [5, 5, 5], fov: 45 }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} />
          <RadarGrid />
          <LowPolyVehicle color="#3b82f6" />
        </Canvas>
        
        <div className="absolute top-10 left-0 w-full px-6 flex justify-between items-center pointer-events-none">
          <div className="bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-blue-500/30">
            <div className="text-[10px] text-blue-400 font-bold uppercase">Signal</div>
            <div className="text-white font-black">ULTRA-WIDEBAND</div>
          </div>
          <div className="bg-red-500/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-red-500/30 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <div className="text-red-400 font-bold text-xs">LIVE</div>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-slate-900/80 backdrop-blur-3xl rounded-t-[3rem] -mt-12 border-t border-white/5 p-8 z-20">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Active Trip</h2>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-2xl">🏙️</div>
          <div className="flex-1">
            <div className="text-white font-bold">Downtown Hyperloop</div>
            <div className="text-slate-500 text-sm">Approaching Sector 7G</div>
          </div>
          <div className="text-right">
            <div className="text-blue-400 font-black">2.4m</div>
            <div className="text-[10px] text-slate-500 uppercase">Distance</div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-xs font-bold uppercase text-slate-500 px-1">
            <span>Progress</span>
            <span>82%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '82%' }}
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            />
          </div>
        </div>

        <button className="w-full mt-8 py-4 bg-slate-800 border border-white/5 rounded-2xl text-slate-300 font-bold active:scale-95 transition-all">
          Emergency Stop Request
        </button>
      </div>
    </div>
  );
};
