import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CrystalCore } from './CrystalCore';
import { ParticleField } from './ParticleField';
import { CameraRig } from './CameraRig';
import { sceneState } from '../../store/sceneState';

export const SceneCanvas: React.FC = () => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      sceneState.isMobile = mobile;
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden"
    >
      {/* Volumetric Gradient Fog Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 42%, rgba(139, 92, 246, 0.16) 0%, rgba(6, 182, 212, 0.08) 45%, rgba(9, 9, 11, 0) 78%)',
        }}
      />

      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ position: [0, 0, isMobile ? 7.6 : 6.0], fov: 44, near: 0.1, far: 60 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <fog attach="fog" args={['#09090B', 7, 22]} />

        {/* Studio Specular Lighting (Violet Key + Cyan Rim + Soft Fill) */}
        <ambientLight intensity={0.45} color="#A1A1AA" />
        <directionalLight position={[4, 5, 5]} intensity={2.4} color="#FAFAFA" />
        <pointLight position={[-4.5, 2.5, 3.5]} intensity={32} distance={16} color="#8B5CF6" />
        <pointLight position={[4.5, -2.5, 3.0]} intensity={28} distance={16} color="#06B6D4" />
        <pointLight position={[0, 0, -4.5]} intensity={18} distance={12} color="#6366F1" />

        <Suspense fallback={null}>
          <CameraRig />
          <CrystalCore />
          <ParticleField />
        </Suspense>
      </Canvas>
    </div>
  );
};
