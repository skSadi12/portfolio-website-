"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Float, useTexture } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";

function DeveloperWorkspace() {
  const groupRef = useRef<THREE.Group>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Load profile photo texture
  const profileTexture = useTexture("/images/download (1).jpeg");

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
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePos.x * 0.3,
        delta * 2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mousePos.y * 0.2,
        delta * 2
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Desk Surface */}
      <mesh position={[0, -1, 0]} rotation={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[4, 0.1, 2.5]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Laptop Base */}
      <mesh position={[0, -0.85, -0.3]} rotation={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.05, 0.8]} />
        <meshStandardMaterial color="#2d2d3a" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Laptop Screen */}
      <group position={[0, -0.6, -0.7]}>
        <mesh rotation={[0.3, 0, 0]} castShadow>
          <boxGeometry args={[1.15, 0.05, 0.75]} />
          <meshStandardMaterial color="#1e1e2e" roughness={0.5} metalness={0.5} />
        </mesh>
        {/* Screen Display */}
        <mesh position={[0, 0.04, 0]} rotation={[0.3, 0, 0]}>
          <planeGeometry args={[1.05, 0.65]} />
          <meshBasicMaterial color="#0f0f23" />
        </mesh>
        {/* Code Lines on Screen */}
        <group position={[0, 0.05, 0.01]} rotation={[0.3, 0, 0]}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, 0.1 - i * 0.08, 0]}>
              <planeGeometry args={[0.8, 0.03]} />
              <meshBasicMaterial color="#20e6b8" transparent opacity={0.6 - i * 0.15} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Keyboard */}
      <mesh position={[0, -0.82, 0.1]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.6, 0.02, 0.2]} />
        <meshStandardMaterial color="#252530" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Profile Photo Frame */}
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.32}>
        <group position={[2.5, 0.5, -1.5]}>
          <mesh rotation={[0, -0.3, 0]} castShadow>
            <boxGeometry args={[0.6, 0.75, 0.05]} />
            <meshStandardMaterial color="#1a1a2e" roughness={0.8} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.03]} rotation={[0, -0.3, 0]}>
            <planeGeometry args={[0.55, 0.7]} />
            <meshBasicMaterial map={profileTexture} />
          </mesh>
        </group>
      </Float>

      {/* Coffee Mug */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <group position={[1.2, -0.7, 0.3]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.12, 0.1, 0.2, 16]} />
            <meshStandardMaterial color="#e74c3c" roughness={0.4} metalness={0.1} />
          </mesh>
          <mesh position={[0.12, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.05, 0.015, 8, 16, Math.PI]} />
            <meshStandardMaterial color="#c0392b" roughness={0.5} />
          </mesh>
        </group>
      </Float>

      {/* Floating Tech Icons */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
        <group position={[-1.5, 0.5, -1]}>
          <mesh rotation={[0, Math.PI / 4, 0]}>
            <boxGeometry args={[0.3, 0.3, 0.05]} />
            <meshStandardMaterial color="#61DAFB" emissive="#61DAFB" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0, -0.2, 0.03]}>
            <planeGeometry args={[0.25, 0.08]} />
            <meshBasicMaterial color="#61DAFB" />
          </mesh>
        </group>
      </Float>

      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.35}>
        <group position={[1.8, 0.3, -0.5]}>
          <mesh rotation={[0, -Math.PI / 6, 0]}>
            <boxGeometry args={[0.3, 0.3, 0.05]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} />
          </mesh>
          <mesh position={[0, -0.2, 0.03]}>
            <planeGeometry args={[0.3, 0.08]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </Float>

      <Float speed={2} rotationIntensity={0.35} floatIntensity={0.3}>
        <group position={[-1.2, 1, -1.5]}>
          <mesh rotation={[0, Math.PI / 3, 0]}>
            <octahedronGeometry args={[0.15]} />
            <meshStandardMaterial color="#68A063" emissive="#68A063" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0, -0.25, 0.05]}>
            <planeGeometry args={[0.3, 0.08]} />
            <meshBasicMaterial color="#68A063" />
          </mesh>
        </group>
      </Float>

      <Float speed={1.7} rotationIntensity={0.28} floatIntensity={0.38}>
        <group position={[1.5, 0.8, -1.2]}>
          <mesh rotation={[0, -Math.PI / 4, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#4DB33D" emissive="#4DB33D" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0, -0.25, 0.18]}>
            <planeGeometry args={[0.35, 0.08]} />
            <meshBasicMaterial color="#4DB33D" />
          </mesh>
        </group>
      </Float>

      {/* Floating Code Particles */}
      {[...Array(20)].map((_, i) => (
        <Float
          key={i}
          speed={1 + Math.random()}
          rotationIntensity={0.5}
          floatIntensity={0.5 + Math.random() * 0.5}
        >
          <mesh
            position={[
              (Math.random() - 0.5) * 4,
              Math.random() * 2,
              (Math.random() - 0.5) * 3,
            ]}
          >
            <boxGeometry args={[0.02, 0.02, 0.02]} />
            <meshStandardMaterial
              color="#20e6b8"
              emissive="#20e6b8"
              emissiveIntensity={0.5}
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
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="#20e6b8" wireframe />
    </mesh>
  );
}

export function ThreeScene() {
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
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />

        <color attach="background" args={["#071114"]} />

        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#20e6b8" />
        <spotLight
          position={[0, 10, 0]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
          color="#70a7ff"
        />

        <Suspense fallback={<LoadingFallback />}>
          <DeveloperWorkspace />
          <Environment preset="night" />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.5}
          minPolarAngle={Math.PI / 3}
          maxAzimuthAngle={Math.PI / 4}
          minAzimuthAngle={-Math.PI / 4}
          autoRotate
          autoRotateSpeed={0.5}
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
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
