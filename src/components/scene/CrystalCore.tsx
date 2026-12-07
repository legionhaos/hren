import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '../../store/sceneState';

interface ShardData {
  basePos: THREE.Vector3;
  explodeDir: THREE.Vector3;
  baseRot: THREE.Euler;
  spinAxis: THREE.Vector3;
  scale: number;
  color: string;
}

export const CrystalCore: React.FC = () => {
  const rootRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const wireMeshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const shardRefs = useRef<(THREE.Mesh | null)[]>([]);

  const isMobile = sceneState.isMobile;
  const shardCount = isMobile ? 10 : 20;

  // Deterministic geodesic distribution for crystal shards
  const shards = useMemo<ShardData[]>(() => {
    const items: ShardData[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < shardCount; i++) {
      const y = 1 - (i / (shardCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      const dir = new THREE.Vector3(
        Math.cos(theta) * radiusAtY,
        y,
        Math.sin(theta) * radiusAtY
      ).normalize();

      const basePos = dir.clone().multiplyScalar(1.22);
      const explodeDir = dir
        .clone()
        .multiplyScalar(2.4 + (i % 4) * 0.55)
        .add(new THREE.Vector3(0, ((i % 3) - 1) * 0.4, 0));

      const baseRot = new THREE.Euler(
        Math.atan2(dir.y, dir.z),
        Math.atan2(dir.x, dir.z),
        (i * 0.7) % Math.PI
      );

      const spinAxis = new THREE.Vector3(
        Math.sin(i * 1.7),
        Math.cos(i * 2.3),
        Math.sin(i * 0.9)
      ).normalize();

      items.push({
        basePos,
        explodeDir,
        baseRot,
        spinAxis,
        scale: 0.32 + (i % 3) * 0.09,
        color: i % 2 === 0 ? '#8B5CF6' : '#06B6D4',
      });
    }
    return items;
  }, [shardCount]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const {
      pointer,
      problemProgress,
      featuresProgress,
      howItWorksProgress,
      metricsProgress,
      ctaProgress,
    } = sceneState;

    // 1. Problem -> Solution disassembly bell curve (0 -> 1 -> 0)
    // Peak explosion around problemProgress = 0.45, clean reassembly by 0.92
    const explodeFactor = Math.sin(Math.min(1, Math.max(0, problemProgress)) * Math.PI);
    const smoothExplode = Math.pow(explodeFactor, 0.85);

    // 2. Final CTA dissolve: crystal explodes & fades into the particle swarm
    const ctaDissolve = THREE.MathUtils.smoothstep(ctaProgress, 0.05, 0.42);
    const solidScale = Math.max(0.001, 1 - ctaDissolve);

    if (rootRef.current) {
      // Smooth cursor tracking + ambient rotation
      const targetRotY = t * 0.22 + pointer.x * 0.55 + howItWorksProgress * Math.PI * 1.4;
      const targetRotX = Math.sin(t * 0.35) * 0.14 - pointer.y * 0.38 + featuresProgress * 0.4;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dt * 3.5
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 3.5
      );

      // Subtle vertical float & horizontal drift during Features
      const targetX = Math.sin(featuresProgress * Math.PI) * 1.35 - Math.sin(metricsProgress * Math.PI) * 0.9;
      const targetY = Math.sin(t * 0.9) * 0.12;
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, dt * 3);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, dt * 3);

      const finalScale = solidScale * (1 + Math.sin(metricsProgress * Math.PI) * 0.12);
      rootRef.current.scale.setScalar(finalScale);
      rootRef.current.visible = solidScale > 0.02;
    }

    // Inner core pulse
    if (coreMeshRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.045 + smoothExplode * 0.18;
      coreMeshRef.current.scale.setScalar(pulse);
      coreMeshRef.current.rotation.y = -t * 0.35;
      coreMeshRef.current.rotation.z = t * 0.2;
    }

    // Outer wireframe cage
    if (wireMeshRef.current) {
      const cageScale = 1.42 + smoothExplode * 0.65;
      wireMeshRef.current.scale.setScalar(cageScale);
      wireMeshRef.current.rotation.y = t * 0.15;
      wireMeshRef.current.rotation.x = -t * 0.12;
    }

    // Precision orbital rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI * 0.32 + t * 0.28 + smoothExplode * 0.8;
      ring1Ref.current.rotation.y = t * 0.2;
      ring1Ref.current.scale.setScalar(1 + smoothExplode * 0.45);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI * 0.28 - t * 0.22;
      ring2Ref.current.rotation.z = t * 0.31 + howItWorksProgress * 2.0;
      ring2Ref.current.scale.setScalar(1 + smoothExplode * 0.55);
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = Math.PI * 0.45 + t * 0.18;
      ring3Ref.current.rotation.x = Math.sin(t * 0.5) * 0.4;
      ring3Ref.current.scale.setScalar(1 + smoothExplode * 0.38);
    }

    // Individual crystal shards: disassemble -> reassemble
    for (let i = 0; i < shards.length; i++) {
      const mesh = shardRefs.current[i];
      if (!mesh) continue;
      const s = shards[i];
      const ctaBurst = ctaDissolve * 3.2;

      const offsetAmt = smoothExplode + ctaBurst;
      mesh.position.set(
        s.basePos.x + s.explodeDir.x * offsetAmt,
        s.basePos.y + s.explodeDir.y * offsetAmt + Math.sin(t * 1.4 + i) * 0.04,
        s.basePos.z + s.explodeDir.z * offsetAmt
      );

      mesh.rotation.set(
        s.baseRot.x + s.spinAxis.x * offsetAmt * 2.4 + Math.sin(t * 0.8 + i) * 0.12,
        s.baseRot.y + s.spinAxis.y * offsetAmt * 2.4 + t * 0.25,
        s.baseRot.z + s.spinAxis.z * offsetAmt * 2.4
      );
    }
  });

  return (
    <group ref={rootRef}>
      {/* Central Luminous Faceted Core */}
      <mesh ref={coreMeshRef}>
        <icosahedronGeometry args={[0.92, isMobile ? 0 : 1]} />
        <meshPhysicalMaterial
          color="#13111E"
          emissive="#4C1D95"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={1}
          flatShading
        />
      </mesh>

      {/* Wireframe Geodesic Aura */}
      <mesh ref={wireMeshRef}>
        <icosahedronGeometry args={[1.0, 1]} />
        <meshBasicMaterial
          color="#06B6D4"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Disassembling Crystal Shards */}
      {shards.map((s, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            shardRefs.current[idx] = el;
          }}
          position={s.basePos}
          rotation={s.baseRot}
          scale={s.scale}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#181822"
            emissive={s.color}
            emissiveIntensity={0.42}
            metalness={0.92}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
            transparent
            opacity={0.92}
            flatShading
          />
        </mesh>
      ))}

      {/* Precision Orbital Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.05, 0.012, 12, isMobile ? 48 : 96]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={1.3}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.42, 0.009, 12, isMobile ? 48 : 96]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={1.2}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.55}
        />
      </mesh>

      {!isMobile && (
        <mesh ref={ring3Ref}>
          <torusGeometry args={[2.82, 0.006, 10, 96]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#8B5CF6"
            emissiveIntensity={0.8}
            transparent
            opacity={0.32}
          />
        </mesh>
      )}
    </group>
  );
};
