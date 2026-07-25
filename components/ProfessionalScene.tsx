"use client";

import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, Environment, ContactShadows, Float, MeshDistortMaterial, Icosahedron, Sphere } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function ProfessionalArchitecture() {
  const mainRef = useRef<THREE.Group>(null);

  return (
    <group ref={mainRef}>
      {/* Sleek geometric centerpiece - sophisticated abstract form */}
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <Icosahedron args={[1.2, 0]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={1.5}
          />
        </Icosahedron>
      </Float>

      {/* Inner glowing core - represents tech expertise */}
      <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.15}>
        <Sphere args={[0.6, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#0d47a1"
            emissive="#0d47a1"
            emissiveIntensity={0.4}
            metalness={0.5}
            roughness={0.2}
          />
        </Sphere>
      </Float>

      {/* Orbiting elements - sophisticated tech representation */}
      <Float speed={0.3} rotationIntensity={0.08} floatIntensity={0.1}>
        <group position={[2, 0.5, -1]}>
          <Icosahedron args={[0.3, 0]}>
            <meshStandardMaterial
              color="#2c2c3e"
              metalness={0.8}
              roughness={0.2}
            />
          </Icosahedron>
        </group>
      </Float>

      <Float speed={0.4} rotationIntensity={0.1} floatIntensity={0.12}>
        <group position={[-2, -0.3, -0.5]}>
          <Sphere args={[0.25, 16, 16]}>
            <meshStandardMaterial
              color="#3a3a4e"
              metalness={0.7}
              roughness={0.3}
            />
          </Sphere>
        </group>
      </Float>

      <Float speed={0.35} rotationIntensity={0.12} floatIntensity={0.08}>
        <group position={[1.5, -0.8, -2]}>
          <Icosahedron args={[0.2, 0]}>
            <meshStandardMaterial
              color="#1e1e2e"
              metalness={0.9}
              roughness={0.1}
            />
          </Icosahedron>
        </group>
      </Float>

      {/* Subtle accent elements */}
      <Float speed={0.6} rotationIntensity={0.05} floatIntensity={0.15}>
        <group position={[-1.5, 0.7, -1.8]}>
          <Sphere args={[0.15, 16, 16]}>
            <meshStandardMaterial
              color="#252535"
              metalness={0.6}
              roughness={0.4}
            />
          </Sphere>
        </group>
      </Float>

      {/* Background floating particles - professional data flow */}
      {[...Array(8)].map((_, i) => (
        <Float
          key={i}
          speed={0.4 + Math.random() * 0.3}
          rotationIntensity={0.05}
          floatIntensity={0.1}
        >
          <mesh
            position={[
              (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 4,
              (Math.random() - 0.5) * 4 - 1,
            ]}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color="#1a1a2e"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshStandardMaterial color="#0d47a1" wireframe />
    </mesh>
  );
}

export function ProfessionalScene() {
  return (
    <div className="canvas-container">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={45} />

        {/* Professional color scheme */}
        <color attach="background" args={["#0a0a0f"]} />

        {/* Sophisticated lighting setup */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.8}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 3, -5]} intensity={0.4} color="#0d47a1" />
        <spotLight
          position={[0, 8, 0]}
          angle={0.4}
          penumbra={0.8}
          intensity={0.6}
          color="#1a1a2e"
        />

        <Suspense fallback={<LoadingFallback />}>
          <ProfessionalArchitecture />
          <Environment preset="night" />
          <ContactShadows
            position={[0, -3, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />
        </Suspense>
      </Canvas>

      <style jsx>{`
        .canvas-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          z-index: -1;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
