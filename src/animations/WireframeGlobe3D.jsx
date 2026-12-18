import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import FallbackOrb from "./FallbackEmeraldOrb";
import useReducedMotion from "../hooks/useReducedMotion";

function WireframeGlobeMesh({ mouse, reducedMotion }) {
  const groupRef = useRef();
  const outerRef = useRef();
  const innerRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();
  const particlesRef = useRef();

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (groupRef.current) {
      const targetX = mouse.current[1] * 0.28;
      const targetY = mouse.current[0] * 0.35;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.04
      );
    }

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.2;
      outerRef.current.rotation.x += delta * 0.08;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.32;
      innerRef.current.rotation.z += delta * 0.14;
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.z += delta * 0.14;
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.x -= delta * 0.16;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.06;
    }
  });

  const particleCount = 100;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2.35 + Math.random() * 0.85;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos[i] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Primary violet wireframe icosahedron */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.82, 2]} />
        <meshStandardMaterial
          color="#8b5cf6"
          wireframe
          emissive="#6d28d9"
          emissiveIntensity={0.65}
          roughness={0.25}
          metalness={0.75}
        />
      </mesh>

      {/* Inner cyan geometric core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.02, 0]} />
        <meshStandardMaterial
          color="#22d3ee"
          wireframe
          emissive="#22d3ee"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Orbital Ring 1 (Cyan) */}
      <mesh ref={ringRef1} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.38, 0.014, 16, 100]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
      </mesh>

      {/* Orbital Ring 2 (Terminal Green) */}
      <mesh ref={ringRef2} rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[2.68, 0.011, 16, 100]} />
        <meshBasicMaterial color="#4ade80" transparent opacity={0.35} />
      </mesh>

      {/* Floating data points */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.042}
          color="#22d3ee"
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export const WireframeGlobe3D = () => {
  const mouse = useRef([0, 0]);
  const [canRender3D, setCanRender3D] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (window.innerWidth < 480) {
      setCanRender3D(false);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setCanRender3D(false);
    } catch {
      setCanRender3D(false);
    }

    const handleMouseMove = (e) => {
      mouse.current = [
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      ];
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!canRender3D) {
    return <FallbackOrb />;
  }

  return (
    <div className="relative h-[330px] w-full sm:h-[400px] md:h-[450px] lg:h-[490px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ide-violet/15 blur-3xl"
      />

      <Suspense fallback={<FallbackOrb />}>
        <Canvas
          camera={{ position: [0, 0, 5.7], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          dpr={[1, 1.75]}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[10, 10, 10]} intensity={1.6} color="#8b5cf6" />
          <pointLight position={[-10, -10, -10]} intensity={0.9} color="#22d3ee" />
          <spotLight position={[0, 5, 5]} intensity={1.1} color="#4ade80" />
          <WireframeGlobeMesh mouse={mouse} reducedMotion={reducedMotion} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default WireframeGlobe3D;
