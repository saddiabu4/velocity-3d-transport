
import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { LowPolyVehicle, LowPolyGlobe, LowPolyPath } from '../SceneObjects';
import { OnboardingSlide } from '../../types';

const SLIDES: OnboardingSlide[] = [
  {
    title: "Future of Transit",
    description: "Travel smarter with hyper-efficient 3D routed shuttles.",
    model: 'vehicle'
  },
  {
    title: "Global Network",
    description: "Connect instantly to every corner of the metropolitan grid.",
    model: 'globe'
  },
  {
    title: "Seamless Flow",
    description: "Predictive AI optimizes your path for zero-latency arrivals.",
    model: 'path'
  }
];

export const OnboardingView: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < SLIDES.length - 1) {
      setIndex(index + 1);
    } else {
      onComplete();
    }
  };

  const renderModel = (type: string) => {
    switch (type) {
      case 'vehicle': return <LowPolyVehicle />;
      case 'globe': return <LowPolyGlobe />;
      case 'path': return <LowPolyPath />;
      default: return null;
    }
  };

  return (
    <div className="h-full flex flex-col p-8 text-center justify-between">
      <div className="h-[40%] mt-12">
        <Canvas camera={{ position: [0, 0, 5], fov: 40 }} gl={{ alpha: true }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          {renderModel(SLIDES[index].model)}
        </Canvas>
      </div>

      <div className="flex flex-col gap-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              {SLIDES[index].title}
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              {SLIDES[index].description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-2 mt-4">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-blue-500' : 'w-2 bg-slate-800'
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl font-bold text-lg shadow-lg shadow-blue-500/20 active:scale-95 transition-transform"
        >
          {index === SLIDES.length - 1 ? 'Get Started' : 'Next'}
        </button>
      </div>
    </div>
  );
};
