import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '../../store/sceneState';

export const ParticleField: React.FC = () => {
  const ambientRef = useRef<THREE.Points>(null);
  const swarmRef = useRef<THREE.Points>(null);
  const isMobile = sceneState.isMobile;

  const ambientCount = isMobile ? 160 : 420;
  const swarmCount = isMobile ? 220 : 620;

  // Ambient cosmic dust field
  const { ambientPositions, ambientColors } = useMemo(() => {
    const positions = new Float32Array(ambientCount * 3);
    const colors = new Float32Array(ambientCount * 3);
    const cViolet = new THREE.Color('#8B5CF6');
    const cCyan = new THREE.Color('#06B6D4');
    const cWhite = new THREE.Color('#E4E4E7');

    for (let i = 0; i < ambientCount; i++) {
      const i3 = i * 3;
      const r = 4.5 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = (Math.random() - 0.5) * 14;
      positions[i3 + 2] = r * Math.cos(phi) - 2;

      const mix = Math.random();
      const col = mix < 0.42 ? cViolet : mix < 0.8 ? cCyan : cWhite;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    return { ambientPositions: positions, ambientColors: colors };
  }, [ambientCount]);

  // CTA Explosion -> Button Convergence Swarm
  const swarmData = useMemo(() => {
    const origins = new Float32Array(swarmCount * 3);
    const explodeTargets = new Float32Array(swarmCount * 3);
    const buttonTargets = new Float32Array(swarmCount * 3);
    const current = new Float32Array(swarmCount * 3);
    const colors = new Float32Array(swarmCount * 3);

    const cViolet = new THREE.Color('#A78BFA');
    const cCyan = new THREE.Color('#22D3EE');

    for (let i = 0; i < swarmCount; i++) {
      const i3 = i * 3;
      // Origin inside crystal sphere
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r0 = 0.5 + Math.random() * 0.9;

      const ox = r0 * Math.sin(phi) * Math.cos(theta);
      const oy = r0 * Math.sin(phi) * Math.sin(theta);
      const oz = r0 * Math.cos(phi);

      origins[i3] = ox;
      origins[i3 + 1] = oy;
      origins[i3 + 2] = oz;

      // Exploded cloud
      const burstR = 3.2 + Math.random() * 3.8;
      explodeTargets[i3] = (ox / r0) * burstR;
      explodeTargets[i3 + 1] = (oy / r0) * burstR;
      explodeTargets[i3 + 2] = (oz / r0) * burstR;

      // Button pill-shaped convergence target centered at (0, -0.32, 0.2)
      const angle = (i / swarmCount) * Math.PI * 2;
      const isPerimeter = i % 3 !== 0;
      const bw = 1.45;
      const bh = 0.34;
      if (isPerimeter) {
        // Rounded pill outline
        const side = Math.cos(angle);
        const top = Math.sin(angle);
        buttonTargets[i3] = side * bw + (Math.random() - 0.5) * 0.08;
        buttonTargets[i3 + 1] = -0.32 + top * bh + (Math.random() - 0.5) * 0.06;
        buttonTargets[i3 + 2] = (Math.random() - 0.5) * 0.14;
      } else {
        buttonTargets[i3] = (Math.random() - 0.5) * bw * 1.85;
        buttonTargets[i3 + 1] = -0.32 + (Math.random() - 0.5) * bh * 1.5;
        buttonTargets[i3 + 2] = (Math.random() - 0.5) * 0.12;
      }

      current[i3] = ox;
      current[i3 + 1] = oy;
      current[i3 + 2] = oz;

      const col = cViolet.clone().lerp(cCyan, i / swarmCount);
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    return { origins, explodeTargets, buttonTargets, current, colors };
  }, [swarmCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { pointer, ctaProgress, ctaHovered, scrollProgress } = sceneState;

    // Ambient drift
    if (ambientRef.current) {
      ambientRef.current.rotation.y = t * 0.03 + pointer.x * 0.1;
      ambientRef.current.rotation.x = pointer.y * 0.06 + scrollProgress * 0.5;
    }

    // CTA particle swarm morph: dormant -> explode (0.05..0.45) -> converge into CTA button (0.45..0.95)
    if (swarmRef.current) {
      const visible = ctaProgress > 0.02;
      swarmRef.current.visible = visible;

      if (visible) {
        const posAttr = swarmRef.current.geometry.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;

        const explodeT = THREE.MathUtils.smoothstep(ctaProgress, 0.04, 0.42);
        const convergeT = THREE.MathUtils.smoothstep(ctaProgress, 0.42, 0.92);
        const hoverPulse = ctaHovered ? 1.09 : 1.0;

        for (let i = 0; i < swarmCount; i++) {
          const i3 = i * 3;
          // Phase 1: origin -> explode
          const ex = THREE.MathUtils.lerp(swarmData.origins[i3], swarmData.explodeTargets[i3], explodeT);
          const ey = THREE.MathUtils.lerp(
            swarmData.origins[i3 + 1],
            swarmData.explodeTargets[i3 + 1],
            explodeT
          );
          const ez = THREE.MathUtils.lerp(
            swarmData.origins[i3 + 2],
            swarmData.explodeTargets[i3 + 2],
            explodeT
          );

          // Swirl offset during transition
          const swirl = Math.sin(convergeT * Math.PI) * 0.75;
          const swirlAngle = t * 1.8 + i * 0.05;
          const sx = Math.cos(swirlAngle) * swirl;
          const sy = Math.sin(swirlAngle) * swirl;

          // Phase 2: explode -> CTA button shape
          const bx = swarmData.buttonTargets[i3] * hoverPulse;
          const by = swarmData.buttonTargets[i3 + 1] + (ctaHovered ? Math.sin(t * 5 + i) * 0.02 : 0);
          const bz = swarmData.buttonTargets[i3 + 2];

          arr[i3] = THREE.MathUtils.lerp(ex, bx, convergeT) + sx;
          arr[i3 + 1] = THREE.MathUtils.lerp(ey, by, convergeT) + sy;
          arr[i3 + 2] = THREE.MathUtils.lerp(ez, bz, convergeT);
        }

        posAttr.needsUpdate = true;

        const mat = swarmRef.current.material as THREE.PointsMaterial;
        mat.opacity = THREE.MathUtils.smoothstep(ctaProgress, 0.02, 0.14) * (ctaHovered ? 1 : 0.88);
      }
    }
  });

  return (
    <>
      <points ref={ambientRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={ambientCount}
            array={ambientPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={ambientCount}
            array={ambientColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.045 : 0.036}
          vertexColors
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points ref={swarmRef} visible={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={swarmCount}
            array={swarmData.current}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={swarmCount}
            array={swarmData.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.06 : 0.048}
          vertexColors
          transparent
          opacity={0}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};
