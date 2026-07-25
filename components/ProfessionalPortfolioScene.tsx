"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";

function MinimalWorld() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePos({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.05;
      sphereRef.current.position.x = THREE.MathUtils.lerp(
        sphereRef.current.position.x,
        mousePos.x * 0.3,
        delta * 0.5
      );
      sphereRef.current.position.y = THREE.MathUtils.lerp(
        sphereRef.current.position.y,
        mousePos.y * 0.2,
        delta * 0.5
      );
    }
  });

  return (
    <>
      {/* Single sophisticated sphere with minimal distortion */}
      <Float speed={0.3} rotationIntensity={0.05} floatIntensity={0.1}>
        <Sphere ref={sphereRef} args={[1.8, 64, 64]} position={[0, 0, 0]} castShadow>
          <MeshDistortMaterial
            color="#1a1a1a"
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={1.5}
            distort={0.2}
            speed={0.5}
          />
        </Sphere>
      </Float>

      {/* Subtle ambient floating particles */}
      {[...Array(8)].map((_, i) => (
        <Float
          key={i}
          speed={0.2 + Math.random() * 0.3}
          rotationIntensity={0.03}
          floatIntensity={0.08 + Math.random() * 0.05}
        >
          <mesh
            position={[
              (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 4,
              (Math.random() - 0.5) * 3,
            ]}
          >
            <sphereGeometry args={[0.05 + Math.random() * 0.08, 16, 16]} />
            <meshStandardMaterial
              color="#2a2a2a"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.5 + Math.random() * 0.3}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function MinimalLoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#1a1a1a" wireframe />
    </mesh>
  );
}

export function ProfessionalPortfolioScene() {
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
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />

        <color attach="background" args={["#0a0a0a"]} />

        {/* Clean, professional lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.8}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 3, -5]} intensity={0.3} color="#ffffff" />

        <Suspense fallback={<MinimalLoadingFallback />}>
          <MinimalWorld />
          <Environment preset="city" />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.5}
          minPolarAngle={Math.PI / 3}
          maxAzimuthAngle={Math.PI / 6}
          minAzimuthAngle={-Math.PI / 6}
          autoRotate
          autoRotateSpeed={0.3}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>

      <style jsx>{`
        .canvas-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          z-index: -1;
          pointer-events: auto;
        }
      `}</style>
    </div>
  );
}
