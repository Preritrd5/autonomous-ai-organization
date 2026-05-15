"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";
import { useDemoStore } from "@/lib/store/demo-store";

function MemoryNodeSystem({ count = 1000 }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const lastThoughtTime = useDemoStore(state => state.lastThoughtTime);
  const [pulseIntensity, setPulseIntensity] = useState(0);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity
      const t = Math.random() * 100;
      // eslint-disable-next-line react-hooks/purity
      const factor = 20 + Math.random() * 100;
      // eslint-disable-next-line react-hooks/purity
      const speed = 0.01 + Math.random() / 200;
      // eslint-disable-next-line react-hooks/purity
      const xFactor = -50 + Math.random() * 100;
      // eslint-disable-next-line react-hooks/purity
      const yFactor = -50 + Math.random() * 100;
      // eslint-disable-next-line react-hooks/purity
      const zFactor = -50 + Math.random() * 100;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, [count]);

  useEffect(() => {
    if (lastThoughtTime > 0) {
      setPulseIntensity(1);
    }
  }, [lastThoughtTime]);

  useFrame(() => {
    if (pulseIntensity > 0) {
      setPulseIntensity(prev => Math.max(0, prev - 0.05));
    }
    
    if (!mesh.current) return;
    particles.forEach((particle, i) => {
      const { factor, speed, xFactor, yFactor, zFactor } = particle;
      const t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);
      
      dummy.position.set(
        (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      dummy.scale.set(s, s, s);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial 
        color={pulseIntensity > 0.5 ? "#ffffff" : "#00ffff"} 
        emissive={pulseIntensity > 0.5 ? "#ffffff" : "#00ffff"} 
        emissiveIntensity={2 + pulseIntensity * 10} 
        toneMapped={false} 
      />
    </instancedMesh>
  );
}

function NeuralConstellation() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[3, 32, 32]} />
        <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={0.5} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

export default function MemoryGalaxyScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-full absolute inset-0 bg-black" />;

  return (
    <div className="w-full h-full absolute inset-0 z-0 bg-black">
      <Canvas camera={{ position: [0, 0, 40], fov: 60 }}>
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00ff" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={1} fade speed={1} />
        
        <NeuralConstellation />
        <MemoryNodeSystem count={2000} />
        
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          maxDistance={100} 
          minDistance={10} 
          autoRotate 
          autoRotateSpeed={0.5} 
        />
      </Canvas>
    </div>
  );
}
