import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '../../store/sceneState';

export const CameraRig: React.FC = () => {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 6.2));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const {
      pointer,
      problemProgress,
      featuresProgress,
      howItWorksProgress,
      metricsProgress,
      ctaProgress,
      isMobile,
    } = sceneState;

    const baseZ = isMobile ? 7.6 : 6.0;
    let x = pointer.x * 0.45;
    let y = pointer.y * 0.28;
    let z = baseZ;
    let lx = 0;
    let ly = 0;
    let lz = 0;

    // Problem -> Solution: pull back slightly so exploded shards frame cleanly
    if (problemProgress > 0 && problemProgress < 1) {
      const pSin = Math.sin(problemProgress * Math.PI);
      z += pSin * 1.45;
      y += pSin * 0.3;
    }

    // Features: camera steps back and slightly right so crystal sits gracefully behind Bento grid
    if (featuresProgress > 0 && featuresProgress < 1) {
      const fSin = Math.sin(featuresProgress * Math.PI);
      z += fSin * 1.2;
      x -= fSin * 0.85;
    }

    // How It Works (Pinned Horizontal Scroll): 4 cinematic flythrough waypoints!
    if (howItWorksProgress > 0.001 && howItWorksProgress < 0.999) {
      const p = howItWorksProgress;
      const angle = p * Math.PI * 1.65;
      const radius = THREE.MathUtils.lerp(5.2, 3.35, Math.sin(p * Math.PI));
      x = Math.sin(angle) * radius;
      z = Math.cos(angle) * radius;
      y = Math.sin(p * Math.PI * 2) * 1.35;
      lx = Math.cos(angle) * 0.35;
      ly = Math.sin(p * Math.PI) * 0.2;
    }

    // Metrics: elevated macro angle
    if (metricsProgress > 0 && metricsProgress < 1) {
      const mSin = Math.sin(metricsProgress * Math.PI);
      y += mSin * 0.85;
      z += mSin * 0.8;
    }

    // Final CTA: crisp frontal framing centered on particle-to-button convergence
    if (ctaProgress > 0.01) {
      const c = THREE.MathUtils.smoothstep(ctaProgress, 0.01, 0.5);
      x = THREE.MathUtils.lerp(x, pointer.x * 0.25, c);
      y = THREE.MathUtils.lerp(y, 0.1 + pointer.y * 0.15, c);
      z = THREE.MathUtils.lerp(z, isMobile ? 6.8 : 5.4, c);
      lx = THREE.MathUtils.lerp(lx, 0, c);
      ly = THREE.MathUtils.lerp(ly, -0.2, c);
    }

    targetPos.current.set(x, y, z);
    targetLookAt.current.set(lx, ly, lz);

    camera.position.lerp(targetPos.current, dt * 4.2);
    currentLookAt.current.lerp(targetLookAt.current, dt * 4.2);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};
