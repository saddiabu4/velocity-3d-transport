
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { SuccessStar } from '../SceneObjects';
import { motion } from 'framer-motion';

export const ConfirmationView: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  return (
    <div className="h-full flex flex-col p-8 items-center justify-center text-center">
      <div className="w-64 h-64 mb-8">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.8} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <SuccessStar />
        </Canvas>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <div className="inline-block px-4 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
          Payment Successful
        </div>
        <h1 className="text-5xl font-black text-white leading-tight">Boarding Confirmed!</h1>
        <p className="text-slate-400 text-lg max-w-[280px] mx-auto">
          Your digital pass has been added to your wallet. Gate E-42 is now open.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-12 w-full space-y-4"
      >
        <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 text-left">
          <div className="flex justify-between items-center mb-4">
            <span className="text-slate-500 font-bold uppercase text-[10px]">Pass ID</span>
            <span className="text-blue-400 font-mono text-xs">VLCTY-9X2-K99</span>
          </div>
          <div className="w-full h-12 bg-[repeating-linear-gradient(90deg,#fff,#fff_2px,#000_2px,#000_8px)] opacity-30 rounded" />
        </div>

        <button
          onClick={onDone}
          className="w-full py-5 bg-slate-100 text-slate-950 rounded-3xl font-black text-xl active:scale-95 transition-all shadow-xl shadow-white/10"
        >
          View Dashboard
        </button>
      </motion.div>
    </div>
  );
};
