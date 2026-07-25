"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Float, Torus, Sphere, Box, Cone } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";

function Unique3DWorld() {
  const mainGroup = useRef<THREE.Group>(null);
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
        mousePos.x * 0.5,
        delta * 1.5
      );
      mainGroup.current.rotation.x = THREE.MathUtils.lerp(
        mainGroup.current.rotation.x,
        mousePos.y * 0.3,
        delta * 1.5
      );
    }

    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.3;
      torusRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={mainGroup}>
      {/* Large curved torus - dramatic 3D shape */}
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <Torus ref={torusRef} args={[1.8, 0.4, 16, 100]} position={[0, 0, 0]} castShadow>
          <meshStandardMaterial
            color="#6366f1"
            metalness={0.9}
            roughness={0.1}
            envMapIntensity={1.5}
          />
        </Torus>
      </Float>

      {/* Inner sphere - creates depth */}
      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.4}>
        <Sphere args={[0.8, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.6}
            metalness={0.7}
            roughness={0.2}
          />
        </Sphere>
      </Float>

      {/* Curved cone shapes - unique 3D elements */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <group position={[2.5, 1, -1]}>
          <Cone args={[0.4, 1.2, 32]} rotation={[0.5, 0, 0]} castShadow>
            <meshStandardMaterial
              color="#ec4899"
              metalness={0.8}
              roughness={0.2}
            />
          </Cone>
        </group>
      </Float>

      <Float speed={1.3} rotationIntensity={0.6} floatIntensity={0.4}>
        <group position={[-2.5, -0.8, -1.5]}>
          <Cone args={[0.5, 1.5, 32]} rotation={[-0.3, 0, 0]} castShadow>
            <meshStandardMaterial
              color="#f97316"
              metalness={0.7}
              roughness={0.3}
            />
          </Cone>
        </group>
      </Float>

      {/* Floating cubes with different rotations */}
      <Float speed={1} rotationIntensity={0.7} floatIntensity={0.5}>
        <group position={[1.8, -1.5, -2]}>
          <Box args={[0.6, 0.6, 0.6]} rotation={[0.4, 0.6, 0.2]} castShadow>
            <meshStandardMaterial
              color="#14b8a6"
              metalness={0.8}
              roughness={0.2}
            />
          </Box>
        </group>
      </Float>

      <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.6}>
        <group position={[-1.8, 1.2, -2.5]}>
          <Box args={[0.5, 0.5, 0.5]} rotation={[0.7, 0.3, 0.5]} castShadow>
            <meshStandardMaterial
              color="#22c55e"
              metalness={0.75}
              roughness={0.25}
            />
          </Box>
        </group>
      </Float>

      {/* Small spheres creating orbital effect */}
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
        <group position={[3, 0, -3]}>
          <Sphere args={[0.25, 16, 16]}>
            <meshStandardMaterial
              color="#eab308"
              metalness={0.9}
              roughness={0.1}
              emissive="#eab308"
              emissiveIntensity={0.4}
            />
          </Sphere>
        </group>
      </Float>

      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.35}>
        <group position={[-3, 0.5, -3.5]}>
          <Sphere args={[0.3, 16, 16]}>
            <meshStandardMaterial
              color="#ef4444"
              metalness={0.85}
              roughness={0.15}
              emissive="#ef4444"
              emissiveIntensity={0.3}
            />
          </Sphere>
        </group>
      </Float>

      {/* Additional torus rings for more 3D depth */}
      <Float speed={0.9} rotationIntensity={0.35} floatIntensity={0.45}>
        <Torus args={[0.6, 0.15, 16, 50]} position={[2, 0.5, 1]} rotation={[1, 0.5, 0]}>
          <meshStandardMaterial
            color="#3b82f6"
            metalness={0.8}
            roughness={0.2}
          />
        </Torus>
      </Float>

      <Float speed={1} rotationIntensity={0.4} floatIntensity={0.4}>
        <Torus args={[0.5, 0.12, 16, 50]} position={[-2, -0.3, 1.5]} rotation={[0.8, -0.4, 0.3]}>
          <meshStandardMaterial
            color="#a855f7"
            metalness={0.75}
            roughness={0.25}
          />
        </Torus>
      </Float>

      {/* Particle system for depth */}
      {[...Array(15)].map((_, i) => (
        <Float
          key={i}
          speed={0.5 + Math.random() * 0.8}
          rotationIntensity={0.6}
          floatIntensity={0.4 + Math.random() * 0.3}
        >
          <mesh
            position={[
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 6,
            ]}
          >
            <sphereGeometry args={[0.08 + Math.random() * 0.1, 8, 8]} />
            <meshStandardMaterial
              color={`hsl(${Math.random() * 360}, 70%, 50%)`}
              metalness={0.9}
              roughness={0.1}
              emissive={`hsl(${Math.random() * 360}, 70%, 50%)`}
              emissiveIntensity={0.3 + Math.random() * 0.3}
              transparent
              opacity={0.8}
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
      <torusGeometry args={[1, 0.3, 16, 100]} />
      <meshStandardMaterial color="#6366f1" wireframe />
    </mesh>
  );
}

export function Unique3DScene() {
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
        <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={50} />

        <color attach="background" args={["#0f0f1a"]} />

        {/* Enhanced lighting for dramatic effect */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-5, 3, -5]} intensity={0.8} color="#6366f1" />
        <pointLight position={[5, -3, -5]} intensity={0.6} color="#8b5cf6" />
        <spotLight
          position={[0, 10, 0]}
          angle={0.5}
          penumbra={0.6}
          intensity={1}
          color="#ec4899"
        />
        <pointLight position={[0, -5, 5]} intensity={0.4} color="#3b82f6" />

        <Suspense fallback={<LoadingFallback />}>
          <Unique3DWorld />
          <Environment preset="night" />
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 4}
          maxAzimuthAngle={Math.PI / 3}
          minAzimuthAngle={-Math.PI / 3}
          autoRotate
          autoRotateSpeed={1}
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
