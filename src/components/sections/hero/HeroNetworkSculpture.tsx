import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NetworkSculptureScene() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringRef1 = useRef<THREE.Group>(null);
  const ringRef2 = useRef<THREE.Group>(null);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Pointer lerp target
  const pointerTarget = useRef({ x: 0, y: 0 });

  const { nodes, connections, dataPackets } = useMemo(() => {
    const nodeCoords: THREE.Vector3[] = [
      new THREE.Vector3(-2.4, 1.3, 0.4),
      new THREE.Vector3(2.5, 1.5, -0.3),
      new THREE.Vector3(-1.9, -1.4, -0.7),
      new THREE.Vector3(2.2, -1.2, 0.5),
      new THREE.Vector3(-0.3, 2.3, -0.8),
      new THREE.Vector3(0.4, -2.4, 0.3),
      new THREE.Vector3(-2.9, -0.3, 0.7),
      new THREE.Vector3(2.8, 0.2, -0.8),
      new THREE.Vector3(-1.2, 2.1, 0.9),
      new THREE.Vector3(1.4, -2.0, -0.9),
    ];

    const lines: THREE.CatmullRomCurve3[] = nodeCoords.map((node) => {
      const mid = new THREE.Vector3(
        node.x * 0.45 + (Math.sin(node.x) * 0.4),
        node.y * 0.45 + (Math.cos(node.y) * 0.4),
        node.z * 0.45 + (Math.sin(node.z) * 0.4)
      );
      return new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), mid, node]);
    });

    const connGeometries = lines.map((curve) =>
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(36))
    );

    const packets = lines.map((curve, idx) => ({
      curve,
      speed: 0.18 + (idx % 3) * 0.08,
      offset: (idx * 0.2) % 1,
    }));

    return {
      nodes: nodeCoords,
      connections: connGeometries,
      dataPackets: packets,
    };
  }, []);

  useFrame((state, delta) => {
    // Gentle mouse parallax lerp
    const px = state.pointer.x * 0.4;
    const py = state.pointer.y * 0.3;
    pointerTarget.current.x += (px - pointerTarget.current.x) * 0.05;
    pointerTarget.current.y += (py - pointerTarget.current.y) * 0.05;

    if (groupRef.current) {
      groupRef.current.rotation.y = pointerTarget.current.x + state.clock.elapsedTime * 0.12;
      groupRef.current.rotation.x = -pointerTarget.current.y + Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.z += delta * 0.15;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.x -= delta * 0.4;
      innerCoreRef.current.rotation.y += delta * 0.25;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.z += delta * 0.2;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z -= delta * 0.25;
      ringRef2.current.rotation.x += delta * 0.1;
    }

    // Animate data light pulses along connection paths
    const t = state.clock.getElapsedTime();
    dataPackets.forEach((pkt, i) => {
      const mesh = packetRefs.current[i];
      if (mesh) {
        const progress = (t * pkt.speed + pkt.offset) % 1;
        const pt = pkt.curve.getPoint(progress);
        mesh.position.copy(pt);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Central Server Core */}
      <group>
        {/* Core Glowing Mesh */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.75, 2]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={1.4}
            roughness={0.15}
            metalness={0.85}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Inner Core Density */}
        <mesh ref={innerCoreRef}>
          <dodecahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#0ea5e9"
            emissiveIntensity={2.0}
            wireframe
          />
        </mesh>

        {/* Outer Glass Shell Cage */}
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Server Core Rings */}
        <group ref={ringRef1} rotation={[Math.PI / 3, 0, 0]}>
          <mesh>
            <torusGeometry args={[1.35, 0.02, 16, 64]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={1.0}
            />
          </mesh>
        </group>
        <group ref={ringRef2} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
          <mesh>
            <torusGeometry args={[1.5, 0.015, 16, 64]} />
            <meshStandardMaterial
              color="#7dd3fc"
              emissive="#38bdf8"
              emissiveIntensity={0.8}
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>
      </group>

      {/* Connection Paths (Precision Curved Lines) */}
      {connections.map((geo, idx) => (
        <primitive
          key={idx}
          object={
            new THREE.Line(
              geo,
              new THREE.LineBasicMaterial({
                color: "#1e3a5f",
                transparent: true,
                opacity: 0.65,
              })
            )
          }
        />
      ))}

      {/* Satellite Network Nodes */}
      {nodes.map((pos, idx) => (
        <group key={idx} position={pos}>
          {/* Main Node Sphere */}
          <mesh>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0ea5e9"
              emissiveIntensity={1.2}
              roughness={0.2}
            />
          </mesh>
          {/* Node Orbit Ring */}
          <mesh rotation={[Math.PI / 3, Math.PI / 4, idx]}>
            <torusGeometry args={[0.22, 0.012, 8, 24]} />
            <meshBasicMaterial color="#7dd3fc" transparent opacity={0.6} />
          </mesh>
        </group>
      ))}

      {/* Light Pulses / Data Packets */}
      {dataPackets.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroNetworkSculpture({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full h-[380px] sm:h-[450px] lg:h-[550px] ${className}`}>
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-radial from-sky-500/10 via-sky-950/5 to-transparent blur-2xl pointer-events-none" />

      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#7dd3fc" />
        <pointLight position={[0, 0, 0]} intensity={3} color="#38bdf8" distance={5} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#0284c7" />

        <NetworkSculptureScene />
      </Canvas>
    </div>
  );
}
