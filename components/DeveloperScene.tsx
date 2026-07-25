"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Float, Box, Plane, Text } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";

function DeveloperWorld() {
  const groupRef = useRef<THREE.Group>(null);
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
      {/* Laptop/Computer - main work tool */}
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <group position={[0, 0, 0]}>
          {/* Laptop base */}
          <mesh position={[0, -0.5, 0.3]} rotation={[-0.1, 0, 0]} castShadow>
            <boxGeometry args={[2, 0.1, 1.2]} />
            <meshStandardMaterial color="#1e1e2e" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Laptop screen */}
          <mesh position={[0, 0.4, -0.1]} rotation={[0.1, 0, 0]} castShadow>
            <boxGeometry args={[1.8, 1.2, 0.08]} />
            <meshStandardMaterial color="#0f0f1a" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* Code on screen - represents development work */}
          <mesh position={[0, 0.44, -0.05]} rotation={[0.1, 0, 0]}>
            <planeGeometry args={[1.6, 1.0]} />
            <meshBasicMaterial color="#1a1a2e" />
          </mesh>

          {/* Code lines */}
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[0, 0.6 - i * 0.15, -0.04]} rotation={[0.1, 0, 0]}>
              <planeGeometry args={[1.2 - i * 0.1, 0.03]} />
              <meshBasicMaterial
                color={i % 2 === 0 ? "#20e6b8" : "#70a7ff"}
                transparent
                opacity={0.7 - i * 0.1}
              />
            </mesh>
          ))}

          {/* Keyboard */}
          <mesh position={[0, -0.44, 0.5]} rotation={[-0.1, 0, 0]}>
            <boxGeometry args={[1.0, 0.03, 0.35]} />
            <meshStandardMaterial color="#2d2d3a" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      </Float>

      {/* Server/Database - backend development */}
      <Float speed={0.6} rotationIntensity={0.15} floatIntensity={0.25}>
        <group position={[-2, 0.5, -1]}>
          {/* Server stack */}
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, i * 0.3 - 0.3, 0]} castShadow>
              <boxGeometry args={[0.8, 0.25, 0.8]} />
              <meshStandardMaterial
                color="#252535"
                metalness={0.7}
                roughness={0.3}
                emissive="#20e6b8"
                emissiveIntensity={0.1}
              />
            </mesh>
          ))}
          {/* Server lights */}
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0.3, i * 0.3 - 0.3, 0.42]}>
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#20e6b8" : "#e74c3c"} />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Cloud/VPS - deployment */}
      <Float speed={0.7} rotationIntensity={0.18} floatIntensity={0.28}>
        <group position={[2, -0.3, -1.5]}>
          {/* Cloud base */}
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[i * 0.4 - 0.4, 0, 0]} castShadow>
              <sphereGeometry args={[0.25, 16, 16]} />
              <meshStandardMaterial
                color="#70a7ff"
                metalness={0.6}
                roughness={0.4}
                emissive="#70a7ff"
                emissiveIntensity={0.2}
              />
            </mesh>
          ))}
          <mesh position={[0, -0.15, 0]} castShadow>
            <boxGeometry args={[1.2, 0.15, 0.6]} />
            <meshStandardMaterial
              color="#70a7ff"
              metalness={0.6}
              roughness={0.4}
              emissive="#70a7ff"
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      </Float>

      {/* Code blocks - syntax representation */}
      <Float speed={0.9} rotationIntensity={0.25} floatIntensity={0.35}>
        <group position={[-1.5, 1.2, -2]}>
          <mesh rotation={[0.3, 0.5, 0.2]} castShadow>
            <boxGeometry args={[0.4, 0.15, 0.3]} />
            <meshStandardMaterial
              color="#20e6b8"
              metalness={0.7}
              roughness={0.3}
              emissive="#20e6b8"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      </Float>

      <Float speed={1} rotationIntensity={0.3} floatIntensity={0.4}>
        <group position={[1.8, 1.5, -2.5]}>
          <mesh rotation={[-0.2, -0.4, 0.1]} castShadow>
            <boxGeometry args={[0.35, 0.12, 0.25]} />
            <meshStandardMaterial
              color="#f7c96b"
              metalness={0.7}
              roughness={0.3}
              emissive="#f7c96b"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      </Float>

      {/* Network nodes - connectivity */}
      <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.2}>
        <group position={[2.5, 0.8, -0.5]}>
          <mesh>
            <icosahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial
              color="#e74c3c"
              metalness={0.8}
              roughness={0.2}
              emissive="#e74c3c"
              emissiveIntensity={0.4}
            />
          </mesh>
        </group>
      </Float>

      <Float speed={0.6} rotationIntensity={0.22} floatIntensity={0.22}>
        <group position={[-2.8, -0.5, -0.8]}>
          <mesh>
            <octahedronGeometry args={[0.15, 0]} />
            <meshStandardMaterial
              color="#9b59b6"
              metalness={0.8}
              roughness={0.2}
              emissive="#9b59b6"
              emissiveIntensity={0.4}
            />
          </mesh>
        </group>
      </Float>

      {/* Git branch representation */}
      <Float speed={0.75} rotationIntensity={0.15} floatIntensity={0.25}>
        <group position={[0, 2, -3]}>
          {/* Main branch */}
          <mesh rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} />
            <meshStandardMaterial color="#20e6b8" emissive="#20e6b8" emissiveIntensity={0.3} />
          </mesh>
          {/* Branch point */}
          <mesh position={[0.3, 0.2, 0]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color="#f7c96b" emissive="#f7c96b" emissiveIntensity={0.3} />
          </mesh>
          {/* Feature branch */}
          <mesh position={[0.45, 0.5, 0]} rotation={[0, 0, Math.PI / 4]}>
            <cylinderGeometry args={[0.015, 0.015, 0.6, 8]} />
            <meshStandardMaterial color="#70a7ff" emissive="#70a7ff" emissiveIntensity={0.3} />
          </mesh>
        </group>
      </Float>

      {/* Tech stack icons - 3D representation */}
      <Float speed={0.85} rotationIntensity={0.2} floatIntensity={0.3}>
        <group position={[1.5, -1.5, -2]}>
          <mesh rotation={[0.4, 0.3, 0.1]}>
            <boxGeometry args={[0.3, 0.3, 0.05]} />
            <meshStandardMaterial
              color="#61DAFB"
              metalness={0.7}
              roughness={0.3}
              emissive="#61DAFB"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      </Float>

      <Float speed={0.8} rotationIntensity={0.22} floatIntensity={0.32}>
        <group position={[-1.8, -1.8, -2.5]}>
          <mesh rotation={[-0.3, -0.2, 0.2]}>
            <boxGeometry args={[0.28, 0.28, 0.05]} />
            <meshStandardMaterial
              color="#68A063"
              metalness={0.7}
              roughness={0.3}
              emissive="#68A063"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      </Float>

      {/* Floating code particles */}
      {[...Array(12)].map((_, i) => (
        <Float
          key={i}
          speed={0.4 + Math.random() * 0.4}
          rotationIntensity={0.3}
          floatIntensity={0.3 + Math.random() * 0.2}
        >
          <mesh
            position={[
              (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 5,
              (Math.random() - 0.5) * 4,
            ]}
          >
            <boxGeometry args={[0.04, 0.04, 0.04]} />
            <meshStandardMaterial
              color={["#20e6b8", "#70a7ff", "#f7c96b", "#e74c3c"][i % 4]}
              metalness={0.9}
              roughness={0.1}
              emissive={["#20e6b8", "#70a7ff", "#f7c96b", "#e74c3c"][i % 4]}
              emissiveIntensity={0.5}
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
      <boxGeometry args={[1, 0.6, 0.05]} />
      <meshStandardMaterial color="#1e1e2e" wireframe />
    </mesh>
  );
}

export function DeveloperScene() {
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

        <color attach="background" args={["#0f0f1a"]} />

        {/* Professional developer lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-3, 2, -3]} intensity={0.6} color="#20e6b8" />
        <pointLight position={[3, -2, -3]} intensity={0.5} color="#70a7ff" />
        <spotLight
          position={[0, 8, 0]}
          angle={0.4}
          penumbra={0.7}
          intensity={0.8}
        />

        <Suspense fallback={<LoadingFallback />}>
          <DeveloperWorld />
          <Environment preset="night" />
        </Suspense>

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 4}
          maxAzimuthAngle={Math.PI / 4}
          minAzimuthAngle={-Math.PI / 4}
          autoRotate
          autoRotateSpeed={0.8}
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
