"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

// Mouse interactive light controller
function MouseLight() {
  const lightRef = useRef<THREE.PointLight>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 10 - 5,
        y: -(e.clientY / window.innerHeight) * 8 + 4,
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, mouse.x, 0.08);
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, mouse.y, 0.08);
    }
  });

  return <pointLight ref={lightRef} position={[0, 0, 3.5]} intensity={35} color="#D4AF37" decay={1.5} />;
}

// Sleek, Minimalist, Formal 3D Scales of Justice (Perfectly aligned, formal, and matching law theme)
function FormalScales() {
  const groupRef = useRef<THREE.Group>(null);
  const leftPlateRef = useRef<THREE.Group>(null);
  const rightPlateRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Stately, very slow rotation representing calm, stability, and authority
      groupRef.current.rotation.y = time * 0.08;
    }

    if (leftPlateRef.current && rightPlateRef.current) {
      // Subtle, gentle balancing sway (opposite directions)
      const sway = Math.sin(time * 1.2) * 0.08;
      leftPlateRef.current.position.y = 1.2 + sway;
      rightPlateRef.current.position.y = 1.2 - sway;
    }
  });

  // Premium Gold Metallic Material
  const goldMaterial = (
    <meshStandardMaterial
      color="#D4AF37"
      metalness={0.9}
      roughness={0.15}
    />
  );

  // Heavy Slate Base Material
  const slateMaterial = (
    <meshStandardMaterial
      color="#1C2541"
      metalness={0.3}
      roughness={0.5}
    />
  );

  return (
    <group ref={groupRef} scale={[1.15, 1.15, 1.15]} position={[0, -0.6, 0]}>
      {/* 1. Heavy Marble/Slate Base */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.7, 0.75, 0.18, 32]} />
        {slateMaterial}
      </mesh>
      
      {/* 2. Base Decorative Gold Ring */}
      <mesh position={[0, 0.2, 0]}>
        <torusGeometry args={[0.68, 0.03, 12, 32]} />
        {goldMaterial}
      </mesh>

      {/* 3. Central Column Shaft */}
      <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.08, 2.3, 16]} />
        {goldMaterial}
      </mesh>

      {/* 4. Column Capital / Decorative Rings */}
      <mesh position={[0, 2.45, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.06, 16]} />
        {goldMaterial}
      </mesh>
      <mesh position={[0, 2.52, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        {goldMaterial}
      </mesh>

      {/* 5. Main Balanced Crossbar */}
      <mesh position={[0, 2.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.04, 0.04, 2.4, 16]} />
        {goldMaterial}
      </mesh>

      {/* 6. Left Hanging Assembly */}
      <group ref={leftPlateRef} position={[-1.15, 1.2, 0]}>
        {/* Left Hanger Cap */}
        <mesh position={[0, 1.1, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          {goldMaterial}
        </mesh>
        {/* Supporting Cables (V-shape) */}
        <mesh position={[-0.2, 0.55, 0]} rotation={[0, 0, -0.17]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 1.1, 6]} />
          {goldMaterial}
        </mesh>
        <mesh position={[0.2, 0.55, 0]} rotation={[0, 0, 0.17]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 1.1, 6]} />
          {goldMaterial}
        </mesh>
        {/* Left Plate */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.025, 32]} />
          {goldMaterial}
        </mesh>
      </group>

      {/* 7. Right Hanging Assembly */}
      <group ref={rightPlateRef} position={[1.15, 1.2, 0]}>
        {/* Right Hanger Cap */}
        <mesh position={[0, 1.1, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          {goldMaterial}
        </mesh>
        {/* Supporting Cables (V-shape) */}
        <mesh position={[-0.2, 0.55, 0]} rotation={[0, 0, -0.17]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 1.1, 6]} />
          {goldMaterial}
        </mesh>
        <mesh position={[0.2, 0.55, 0]} rotation={[0, 0, 0.17]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 1.1, 6]} />
          {goldMaterial}
        </mesh>
        {/* Right Plate */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.025, 32]} />
          {goldMaterial}
        </mesh>
      </group>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 select-none pointer-events-auto opacity-70 md:opacity-90">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        
        {/* Clean studio key and rim lighting */}
        <directionalLight
          position={[-6, 6, 2]}
          intensity={3.0}
          color="#0B132B"
          castShadow
        />
        <directionalLight
          position={[6, 4, 2]}
          intensity={4.0}
          color="#D4AF37"
          castShadow
        />
        
        {/* Mouse interactive pointer glow */}
        <MouseLight />

        {/* Clean, stately Scales of Justice */}
        <FormalScales />

        {/* Subtle background space accent */}
        <Stars radius={100} depth={50} count={120} factor={3} saturation={0} fade speed={1} />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.2}
          maxAzimuthAngle={Math.PI / 16}
          minAzimuthAngle={-Math.PI / 16}
        />
      </Canvas>
    </div>
  );
}
