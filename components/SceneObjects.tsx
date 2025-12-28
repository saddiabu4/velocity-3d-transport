
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, MeshWobbleMaterial, Grid } from '@react-three/drei';
import * as THREE from 'three';

export const VelocityCoin: React.FC = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.03;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });
  return (
    <Float speed={5} rotationIntensity={2}>
      <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1, 1, 0.2, 32]} />
        <meshStandardMaterial color="#fbbf24" metalness={1} roughness={0.1} emissive="#f59e0b" emissiveIntensity={0.2} />
        <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.7, 0.05, 16, 32]} />
          <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={0.5} />
        </mesh>
      </mesh>
    </Float>
  );
};

export const RadarGrid: React.FC = () => {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });
  return (
    <group ref={group}>
      <Grid infiniteGrid fadeDistance={20} cellColor="#1e293b" sectionColor="#3b82f6" sectionSize={3} fadeStrength={5} />
      <mesh position={[2, 0.2, 3]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#3b82f6" />
      </mesh>
      <mesh position={[-3, 0.2, -2]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#a855f7" />
      </mesh>
    </group>
  );
};

export const LowPolyVehicle: React.FC<{ color?: string }> = ({ color = "#3b82f6" }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1, 0.4, 2]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        <mesh position={[0.6, -0.2, 0.7]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <mesh position={[-0.6, -0.2, 0.7]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <mesh position={[0.6, -0.2, -0.7]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <mesh position={[-0.6, -0.2, -0.7]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </mesh>
    </Float>
  );
};

export const LowPolyGlobe: React.FC = () => {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
      <mesh>
        <sphereGeometry args={[1.2, 16, 16]} />
        <MeshDistortMaterial color="#8b5cf6" speed={2} distort={0.3} radius={1} />
      </mesh>
    </Float>
  );
};

export const LowPolyPath: React.FC = () => {
  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={1}>
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusKnotGeometry args={[0.8, 0.2, 64, 8]} />
        <MeshWobbleMaterial color="#3b82f6" factor={0.6} speed={2} />
      </mesh>
    </Float>
  );
};

export const SuccessStar: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.05;
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 10) * 0.1);
    }
  });
  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.5} />
    </mesh>
  );
};
