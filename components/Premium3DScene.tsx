"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Float, MeshDistortMaterial, Sphere, Icosahedron, Torus } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";

function PremiumWorld() {
  const mainGroup = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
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
    if (mainGroup.current) {
      mainGroup.current.rotation.y = THREE.MathUtils.lerp(
        mainGroup.current.rotation.y,
        mousePos.x * 0.2,
        delta * 1.5
      );
      mainGroup.current.rotation.x = THREE.MathUtils.lerp(
        mainGroup.current.rotation.x,
        mousePos.y * 0.1,
        delta * 1.5
      );
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.1;
      sphereRef.current.rotation.x += delta * 0.05;
    }

    if (torusRef.current) {
      torusRef.current.rotation.z += delta * 0.15;
      torusRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={mainGroup}>
      {/* Premium central sphere with distortion material */}
      <Float speed={0.4} rotationIntensity={0.1} floatIntensity={0.15}>
        <Sphere ref={sphereRef} args={[1.5, 64, 64]} position={[0, 0, 0]} castShadow>
          <MeshDistortMaterial
            color="#0a0a0f"
            metalness={0.95}
            roughness={0.05}
            envMapIntensity={2}
            distort={0.3}
            speed={1}
          />
        </Sphere>
      </Float>

      {/* Inner glowing core */}
      <Float speed={0.5} rotationIntensity={0.08} floatIntensity={0.12}>
        <Sphere args={[0.8, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.15}
            metalness={1}
            roughness={0}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>

      {/* Premium torus ring */}
      <Float speed={0.6} rotationIntensity={0.12} floatIntensity={0.18}>
        <Torus ref={torusRef} args={[2.2, 0.08, 16, 100]} position={[0, 0, 0]} castShadow>
          <meshStandardMaterial
            color="#c0c0c0"
            metalness={1}
            roughness={0.05}
            envMapIntensity={2.5}
          />
        </Torus>
      </Float>

      {/* Secondary torus ring */}
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.15}>
        <Torus args={[2.8, 0.05, 16, 100]} position={[0, 0, 0]} rotation={[Math.PI / 4, 0, 0]} castShadow>
          <meshStandardMaterial
            color="#a0a0a0"
            metalness={1}
            roughness={0.08}
            envMapIntensity={2}
          />
        </Torus>
      </Float>

      {/* Floating geometric elements */}
      <Float speed={0.7} rotationIntensity={0.15} floatIntensity={0.2}>
        <group position={[3.5, 1.5, -2]}>
          <Icosahedron args={[0.4, 0]} castShadow>
            <meshStandardMaterial
              color="#d4d4d4"
              metalness={0.95}
              roughness={0.05}
              envMapIntensity={2}
            />
          </Icosahedron>
        </group>
      </Float>

      <Float speed={0.65} rotationIntensity={0.18} floatIntensity={0.22}>
        <group position={[-3.8, -1, -2.5]}>
          <Icosahedron args={[0.35, 0]} castShadow>
            <meshStandardMaterial
              color="#b8b8b8"
              metalness={0.92}
              roughness={0.08}
              envMapIntensity={1.8}
            />
          </Icosahedron>
        </group>
      </Float>

      <Float speed={0.75} rotationIntensity={0.12} floatIntensity={0.18}>
        <group position={[2.5, -2, -3]}>
          <Sphere args={[0.3, 32, 32]} castShadow>
            <meshStandardMaterial
              color="#c8c8c8"
              metalness={0.98}
              roughness={0.03}
              envMapIntensity={2.2}
            />
          </Sphere>
        </group>
      </Float>

      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.25}>
        <group position={[-2.8, 2.2, -3.5]}>
          <Sphere args={[0.25, 32, 32]} castShadow>
            <meshStandardMaterial
              color="#e0e0e0"
              metalness={0.96}
              roughness={0.04}
              envMapIntensity={2.4}
            />
          </Sphere>
        </group>
      </Float>

      {/* Premium satellite elements */}
      <Float speed={0.55} rotationIntensity={0.08} floatIntensity={0.12}>
        <Torus args={[0.5, 0.03, 16, 50]} position={[4, 0, -1.5]} rotation={[0.7, 0.3, 0.5]}>
          <meshStandardMaterial
            color="#b0b0b0"
            metalness={0.94}
            roughness={0.06}
            envMapIntensity={1.9}
          />
        </Torus>
      </Float>

      <Float speed={0.6} rotationIntensity={0.1} floatIntensity={0.14}>
        <Torus args={[0.4, 0.025, 16, 50]} position={[-4.5, 0.5, -2]} rotation={[0.5, -0.4, 0.3]}>
          <meshStandardMaterial
            color="#d0d0d0"
            metalness={0.97}
            roughness={0.04}
            envMapIntensity={2.1}
          />
        </Torus>
      </Float>

      {/* High-end particle system */}
      {[...Array(20)].map((_, i) => (
        <Float
          key={i}
          speed={0.3 + Math.random() * 0.4}
          rotationIntensity={0.05 + Math.random() * 0.1}
          floatIntensity={0.1 + Math.random() * 0.15}
        >
          <mesh
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 6 - 2,
            ]}
          >
            <sphereGeometry args={[0.04 + Math.random() * 0.06, 16, 16]} />
            <meshStandardMaterial
              color="#e8e8e8"
              metalness={1}
              roughness={0.1}
              envMapIntensity={1.5}
              transparent
              opacity={0.7 + Math.random() * 0.3}
            />
          </mesh>
        </Float>
      ))}

      {/* Additional floating rings for depth */}
      <Float speed={0.45} rotationIntensity={0.06} floatIntensity={0.1}>
        <Torus args={[1.2, 0.02, 16, 50]} position={[1.8, 1.5, 1]} rotation={[0.8, 0.4, 0.2]}>
          <meshStandardMaterial
            color="#c5c5c5"
            metalness={0.93}
            roughness={0.07}
            envMapIntensity={1.7}
          />
        </Torus>
      </Float>

      <Float speed={0.5} rotationIntensity={0.07} floatIntensity={0.11}>
        <Torus args={[0.9, 0.015, 16, 50]} position={[-2, -0.8, 1.2]} rotation={[0.6, -0.3, 0.4]}>
          <meshStandardMaterial
            color="#d8d8d8"
            metalness={0.95}
            roughness={0.05}
            envMapIntensity={1.8}
          />
        </Torus>
      </Float>
    </group>
  );
}

function PremiumLoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#e8e8e8" wireframe />
    </mesh>
  );
}

export function Premium3DScene() {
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
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />

        <color attach="background" args={["#000000"]} />

        {/* Premium lighting setup */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[5, -5, -5]} intensity={0.6} color="#f0f0f0" />
        <spotLight
          position={[0, 15, 0]}
          angle={0.3}
          penumbra={0.5}
          intensity={1.2}
          color="#ffffff"
        />

        <Suspense fallback={<PremiumLoadingFallback />}>
          <PremiumWorld />
          <Environment preset="studio" />
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
          maxAzimuthAngle={Math.PI / 4}
          minAzimuthAngle={-Math.PI / 4}
          autoRotate
          autoRotateSpeed={0.5}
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
