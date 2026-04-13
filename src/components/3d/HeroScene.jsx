import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';
import ParticleField from './ParticleField';

function GlassOrb({ mouse }) {
  const orbRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    if (!orbRef.current) return;
    const t = state.clock.elapsedTime;

    // Gentle float animation
    orbRef.current.position.y = Math.sin(t * 0.5) * 0.12;
    orbRef.current.rotation.x = t * 0.08;
    orbRef.current.rotation.z = t * 0.05;

    // Mouse-driven subtle tilt
    orbRef.current.rotation.y += (mouse.current.x * 0.5 - orbRef.current.rotation.y) * 0.04;

    // Move point light subtly with mouse
    if (lightRef.current) {
      lightRef.current.position.x += (mouse.current.x * 3 - lightRef.current.position.x) * 0.06;
      lightRef.current.position.y += (mouse.current.y * 2 - lightRef.current.position.y) * 0.06;
    }
  });

  return (
    <>
      <pointLight ref={lightRef} intensity={2.5} distance={8} color="#ffffff" position={[2, 2, 3]} />
      <pointLight intensity={0.8} distance={10} color="#aaaaaa" position={[-3, -2, 2]} />

      <mesh ref={orbRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.3, 8]} />
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.4}
          roughness={0.0}
          transmission={1}
          ior={1.5}
          chromaticAberration={0.08}
          anisotropy={0.3}
          distortion={0.3}
          distortionScale={0.4}
          temporalDistortion={0.1}
          color="#e8e8e8"
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
        />
      </mesh>

      {/* Inner soft glow ring */}
      <mesh position={[0, 0, 0]} scale={1.6}>
        <ringGeometry args={[1, 1.4, 64]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.025}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

export default function HeroScene({ mouse }) {
  return (
    <>
      {/* Environment for reflections */}
      <Environment preset="city" />

      {/* Global ambient */}
      <ambientLight intensity={0.15} />

      {/* Rim light from back */}
      <directionalLight intensity={0.6} position={[5, 5, -5]} color="#ffffff" />
      <directionalLight intensity={0.3} position={[-5, -3, 3]} color="#888888" />

      {/* Glass orb */}
      <GlassOrb mouse={mouse} />

      {/* Background particles */}
      <ParticleField count={450} mouse={mouse} />
    </>
  );
}
