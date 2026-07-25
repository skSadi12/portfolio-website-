"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";

function OptimizedWorld() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Optimize mouse move with throttling
  useEffect(() => {
    let lastUpdate = 0;
    const throttleDelay = 50; // 50ms throttle

    const handleMouseMove = (event: MouseEvent) => {
      const now = Date.now();
      if (now - lastUpdate > throttleDelay) {
        lastUpdate = now;
        setMousePos({
          x: (event.clientX / window.innerWidth) * 2 - 1,
          y: -(event.clientY / window.innerHeight) * 2 + 1,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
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

  // Memoize particle positions to avoid recalculation
  const particles = useMemo(() => {
    return [...Array(6)].map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 3,
      ] as [number, number, number],
      scale: 0.05 + Math.random() * 0.06,
      speed: 0.2 + Math.random() * 0.3,
      floatIntensity: 0.08 + Math.random() * 0.05,
      opacity: 0.5 + Math.random() * 0.3,
    }));
  }, []);

  return (
    <>
      {/* Single optimized sphere */}
      <Float speed={0.3} rotationIntensity={0.05} floatIntensity={0.1}>
        <Sphere ref={sphereRef} args={[1.8, 48, 48]} position={[0, 0, 0]} castShadow>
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

      {/* Optimized floating particles */}
      {particles.map((particle, i) => (
        <Float
          key={i}
          speed={particle.speed}
          rotationIntensity={0.03}
          floatIntensity={particle.floatIntensity}
        >
          <mesh position={particle.position}>
            <sphereGeometry args={[particle.scale, 12, 12]} />
            <meshStandardMaterial
              color="#2a2a2a"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={particle.opacity}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function OptimizedLoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[1, 24, 24]} />
      <meshStandardMaterial color="#1a1a1a" wireframe />
    </mesh>
  );
}

export function Optimized3DScene() {
  return (
    <div className="canvas-container">
      <Canvas
        shadows
        dpr={[1, 1.5]} // Reduce DPR for better performance
        gl={{
          antialias: false, // Disable for better performance
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        performance={{ min: 0.5 }} // Add performance scaling
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />

        <color attach="background" args={["#0a0a0a"]} />

        {/* Optimized lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.8}
          castShadow
          shadow-mapSize-width={512} // Reduced shadow map size
          shadow-mapSize-height={512}
        />
        <pointLight position={[-5, 3, -5]} intensity={0.3} color="#ffffff" />

        <Suspense fallback={<OptimizedLoadingFallback />}>
          <OptimizedWorld />
          <Environment preset="city" resolution={256} /> // Reduced environment resolution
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
          will-change: transform; // Hardware acceleration
        }
      `}</style>
    </div>
  );
}
