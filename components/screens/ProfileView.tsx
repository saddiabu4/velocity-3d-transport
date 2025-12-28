
import React from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

const ProfileIDHub: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.z += 0.005;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color="#3b82f6" 
          wireframe 
          emissive="#3b82f6" 
          emissiveIntensity={0.5} 
        />
        <mesh scale={[0.8, 0.8, 0.8]}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshDistortMaterial
            color="#a855f7"
            speed={3}
            distort={0.4}
            radius={1}
          />
        </mesh>
      </mesh>
    </Float>
  );
};

export const ProfileView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const stats = [
    { label: 'Trips', value: '128' },
    { label: 'Miles', value: '2.4k' },
    { label: 'Points', value: '850' },
  ];

  return (
    <div className="p-8 pb-24 h-full flex flex-col">
      <header className="flex justify-between items-center mb-8">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-slate-900/50 backdrop-blur-md flex items-center justify-center border border-white/10"
        >
          ←
        </button>
        <h1 className="text-xl font-black text-white uppercase tracking-widest">Profile</h1>
        <div className="w-10 h-10" /> {/* Spacer */}
      </header>

      <div className="relative h-48 mb-12">
        <Canvas camera={{ position: [0, 0, 3] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} />
          <ProfileIDHub />
        </Canvas>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="mt-40">
            <h2 className="text-2xl font-black text-white">Alex Volkov</h2>
            <p className="text-blue-400 font-bold text-xs uppercase tracking-tighter">Elite Voyager Member</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900/50 border border-white/5 p-4 rounded-3xl text-center">
            <div className="text-white font-black text-lg">{stat.value}</div>
            <div className="text-slate-500 text-[10px] font-bold uppercase">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4 flex-1">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Account Settings</h3>
        
        <motion.button 
          whileTap={{ scale: 0.98 }}
          className="w-full p-5 bg-slate-900/40 border border-slate-800 rounded-3xl flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <span className="text-xl">💳</span>
            <span className="font-bold text-slate-200">Payment Methods</span>
          </div>
          <span className="text-slate-600">→</span>
        </motion.button>

        <motion.button 
          whileTap={{ scale: 0.98 }}
          className="w-full p-5 bg-slate-900/40 border border-slate-800 rounded-3xl flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <span className="text-xl">🛡️</span>
            <span className="font-bold text-slate-200">Security & Privacy</span>
          </div>
          <span className="text-slate-600">→</span>
        </motion.button>

        <motion.button 
          whileTap={{ scale: 0.98 }}
          className="w-full p-5 bg-slate-900/40 border border-slate-800 rounded-3xl flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <span className="text-xl">🌍</span>
            <span className="font-bold text-slate-200">Travel Preferences</span>
          </div>
          <span className="text-slate-600">→</span>
        </motion.button>
      </div>

      <button
        onClick={onBack}
        className="w-full py-5 bg-slate-800/50 border border-red-500/20 text-red-400 rounded-3xl font-bold active:bg-red-500/10 transition-all mt-8"
      >
        Sign Out
      </button>
    </div>
  );
};
