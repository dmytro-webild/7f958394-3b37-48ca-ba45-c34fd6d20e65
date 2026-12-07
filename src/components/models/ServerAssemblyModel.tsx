import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

export default function ServerAssemblyModel() {
  const materials = useParts(() => {
    return {
      titanium: new THREE.MeshStandardMaterial({
        name: "titanium",
        color: "#3a4150",
        metalness: 0.92,
        roughness: 0.25,
      }),
      titaniumDark: new THREE.MeshStandardMaterial({
        name: "titaniumDark",
        color: "#1e232d",
        metalness: 0.88,
        roughness: 0.35,
      }),
      titaniumBright: new THREE.MeshStandardMaterial({
        name: "titaniumBright",
        color: "#94a3b8",
        metalness: 0.95,
        roughness: 0.15,
      }),
      obsidian: new THREE.MeshStandardMaterial({
        name: "obsidian",
        color: "#080b12",
        metalness: 0.7,
        roughness: 0.25,
      }),
      electricCyan: new THREE.MeshStandardMaterial({
        name: "electricCyan",
        color: "#00f0ff",
        emissive: "#00f0ff",
        emissiveIntensity: 2.2,
        roughness: 0.1,
      }),
      cyanGlow: new THREE.MeshStandardMaterial({
        name: "cyanGlow",
        color: "#38bdf8",
        emissive: "#0284c7",
        emissiveIntensity: 1.6,
        roughness: 0.2,
      }),
      cyanPulse: new THREE.MeshStandardMaterial({
        name: "cyanPulse",
        color: "#e0f2fe",
        emissive: "#38bdf8",
        emissiveIntensity: 2.5,
      }),
      smokedGlass: new THREE.MeshPhysicalMaterial({
        name: "smokedGlass",
        color: "#0a1220",
        transparent: true,
        opacity: 0.45,
        metalness: 0.2,
        roughness: 0.1,
      }),
      goldPin: new THREE.MeshStandardMaterial({
        name: "goldPin",
        color: "#f59e0b",
        metalness: 0.9,
        roughness: 0.2,
      }),
      ledGreen: new THREE.MeshStandardMaterial({
        name: "ledGreen",
        color: "#10b981",
        emissive: "#10b981",
        emissiveIntensity: 2.0,
      }),
      ledAmber: new THREE.MeshStandardMaterial({
        name: "ledAmber",
        color: "#f59e0b",
        emissive: "#f59e0b",
        emissiveIntensity: 1.8,
      }),
    };
  }, []);

  const geometries = useParts(() => {
    // K logo custom extruded shape
    const kShape = new THREE.Shape();
    // Vertical stem of K
    kShape.moveTo(-0.4, -0.6);
    kShape.lineTo(-0.22, -0.6);
    kShape.lineTo(-0.22, 0.6);
    kShape.lineTo(-0.4, 0.6);
    kShape.closePath();
    // Upper diagonal arm
    kShape.moveTo(-0.22, 0.05);
    kShape.lineTo(0.35, 0.6);
    kShape.lineTo(0.55, 0.6);
    kShape.lineTo(-0.05, -0.05);
    kShape.closePath();
    // Lower diagonal arm
    kShape.moveTo(-0.1, -0.02);
    kShape.lineTo(0.45, -0.6);
    kShape.lineTo(0.25, -0.6);
    kShape.lineTo(-0.22, -0.15);
    kShape.closePath();

    const kExtrude = new THREE.ExtrudeGeometry(kShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    kExtrude.center();

    return {
      box: new THREE.BoxGeometry(1, 1, 1),
      cylinder: new THREE.CylinderGeometry(1, 1, 1, 32),
      sphere: new THREE.SphereGeometry(1, 24, 24),
      torus: new THREE.TorusGeometry(1, 0.03, 16, 64),
      octahedron: new THREE.OctahedronGeometry(1, 0),
      kLogo: kExtrude,
    };
  }, []);

  const { finishes: f, geometries: g } = { finishes: materials, geometries };

  const ramIndices = useMemo(() => Array.from({ length: 16 }, (_, i) => i), []);
  const portIndices = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const finIndices = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);

  return (
    <group name="server-assembly" scale={[1.2, 1.2, 1.2]}>
      {/* 1. CENTRAL CORE & K EMBLEM */}
      <group name="part-klogo" position={[0, 0, 0]}>
        {/* Illuminated Handwritten K Brand Mark */}
        <mesh geometry={g.kLogo} material={f.electricCyan} scale={[0.85, 0.85, 0.85]} position={[0, 0, 0.15]} />
        <mesh geometry={g.kLogo} material={f.titaniumBright} scale={[0.88, 0.88, 0.88]} position={[0, 0, 0.05]} />

        {/* Central Energy Core Sphere & Octahedron */}
        <mesh geometry={g.octahedron} material={f.cyanGlow} scale={[0.45, 0.45, 0.45]} />
        <mesh geometry={g.sphere} material={f.electricCyan} scale={[0.2, 0.2, 0.2]} />

        {/* Orbital Cyan Laser Rings */}
        <group rotation={[Math.PI / 4, Math.PI / 6, 0]}>
          <mesh geometry={g.torus} material={f.electricCyan} scale={[0.85, 0.85, 0.85]} />
        </group>
        <group rotation={[-Math.PI / 3, -Math.PI / 4, 0]}>
          <mesh geometry={g.torus} material={f.cyanGlow} scale={[1.0, 1.0, 1.0]} />
        </group>

        {/* Backing Core Plate */}
        <mesh geometry={g.box} material={f.obsidian} position={[0, 0, -0.1]} scale={[1.2, 1.2, 0.08]} />
        <mesh geometry={g.box} material={f.titanium} position={[0, 0, -0.15]} scale={[1.28, 1.28, 0.04]} />
      </group>

      {/* 2. NETWORKING & WI-FI MODULE (Top / Front Exploded) */}
      <group name="part-networking" position={[0, 0.55, 0.1]}>
        {/* 1U Network Switch Main Unit */}
        <mesh geometry={g.box} material={f.titaniumDark} position={[0, 0, 0]} scale={[1.8, 0.22, 1.0]} />
        {/* Front Brushed Metal Bezel */}
        <mesh geometry={g.box} material={f.titanium} position={[0, 0, 0.51]} scale={[1.82, 0.23, 0.02]} />

        {/* 24 SFP+/RJ45 Fiber Ports */}
        {portIndices.map((i) => {
          const row = i < 12 ? 0 : 1;
          const col = (i % 12) - 5.5;
          return (
            <group key={i} position={[col * 0.13, (row - 0.5) * 0.08, 0.525]}>
              <mesh geometry={g.box} material={f.obsidian} scale={[0.1, 0.06, 0.02]} />
              <mesh geometry={g.box} material={f.goldPin} position={[0, 0, 0.005]} scale={[0.07, 0.03, 0.01]} />
              <mesh
                geometry={g.box}
                material={i % 3 === 0 ? f.electricCyan : i % 5 === 0 ? f.ledGreen : f.cyanGlow}
                position={[0, 0.04, 0.005]}
                scale={[0.04, 0.02, 0.01]}
              />
            </group>
          );
        })}

        {/* Cyan Signal Data Cables */}
        {[1, -1].map((side) => (
          <group key={side} position={[side * 0.65, -0.05, 0.55]}>
            <mesh geometry={g.cylinder} material={f.electricCyan} rotation={[Math.PI / 2, 0, 0]} scale={[0.025, 0.2, 0.025]} />
            <mesh geometry={g.sphere} material={f.cyanPulse} position={[0, 0, 0.1]} scale={[0.04, 0.04, 0.04]} />
          </group>
        ))}

        {/* Wi-Fi Antenna Array / Wireless Router Bezel */}
        <mesh geometry={g.box} material={f.electricCyan} position={[0, 0.12, 0.52]} scale={[0.6, 0.015, 0.01]} />
      </group>

      {/* 3. COMPUTE & VIRTUALIZATION MODULE (Lower / Blade Server) */}
      <group name="part-compute" position={[0, -0.55, 0.1]}>
        {/* Mainboard Base Plate (PCB) */}
        <mesh geometry={g.box} material={f.obsidian} position={[0, -0.1, 0]} scale={[1.75, 0.06, 1.1]} />

        {/* Dual CPU Heatsink Towers */}
        {[-0.42, 0.42].map((cpuX, cpuIdx) => (
          <group key={cpuIdx} position={[cpuX, 0.1, 0.1]}>
            {/* Copper Base & Titanium Baseplate */}
            <mesh geometry={g.box} material={f.goldPin} position={[0, -0.05, 0]} scale={[0.42, 0.04, 0.42]} />
            {/* Fin Stack Array */}
            {finIndices.map((fin) => (
              <mesh key={fin} geometry={g.box} material={f.titaniumBright} position={[0, fin * 0.02, 0]} scale={[0.4, 0.008, 0.4]} />
            ))}
            {/* Top Titanium Shroud with Cyan Core */}
            <mesh geometry={g.box} material={f.titanium} position={[0, 0.25, 0]} scale={[0.44, 0.03, 0.44]} />
            <mesh geometry={g.box} material={f.electricCyan} position={[0, 0.265, 0]} scale={[0.2, 0.01, 0.2]} />
          </group>
        ))}

        {/* RAM DIMM Modules (16 Sticks in 4 Quad Banks) */}
        {ramIndices.map((i) => {
          const bank = Math.floor(i / 4);
          const idxInBank = i % 4;
          const bankX = bank === 0 ? -0.75 : bank === 1 ? -0.15 : bank === 2 ? 0.15 : 0.75;
          const zOffset = (idxInBank - 1.5) * 0.07;
          return (
            <group key={i} position={[bankX, 0.08, -0.2 + zOffset]}>
              <mesh geometry={g.box} material={f.titaniumDark} scale={[0.03, 0.18, 0.24]} />
              <mesh geometry={g.box} material={f.electricCyan} position={[0, 0.09, 0]} scale={[0.032, 0.02, 0.24]} />
            </group>
          );
        })}

        {/* Hypervisor (VMware / Windows Server) Status Indicators */}
        <mesh geometry={g.box} material={f.titanium} position={[0, -0.05, 0.54]} scale={[1.76, 0.08, 0.02]} />
        <mesh geometry={g.box} material={f.electricCyan} position={[-0.5, -0.05, 0.55]} scale={[0.3, 0.03, 0.01]} />
        <mesh geometry={g.box} material={f.ledGreen} position={[0.5, -0.05, 0.55]} scale={[0.2, 0.03, 0.01]} />
      </group>

      {/* 4. SECURITY & STORAGE VAULT (Right Exploded Side) */}
      <group name="part-security" position={[0.65, 0, 0.25]}>
        {/* Hardware Firewall Titanium Shield Frame */}
        <mesh geometry={g.box} material={f.titanium} position={[0, 0, 0]} scale={[0.35, 1.1, 0.8]} />
        <mesh geometry={g.box} material={f.obsidian} position={[0.02, 0, 0]} scale={[0.33, 1.05, 0.76]} />

        {/* 4 Hot-Swappable Storage Bay Trays (Veeam Backup Arrays) */}
        {[0.3, 0.1, -0.1, -0.3].map((yPos, driveIdx) => (
          <group key={driveIdx} position={[0.18, yPos, 0]}>
            {/* Drive Caddy Handle */}
            <mesh geometry={g.box} material={f.titaniumBright} position={[0, 0, 0.36]} scale={[0.04, 0.12, 0.03]} />
            {/* Drive Enclosure */}
            <mesh geometry={g.box} material={f.titaniumDark} position={[-0.1, 0, 0]} scale={[0.22, 0.14, 0.7]} />
            {/* Status LEDs */}
            <mesh geometry={g.box} material={f.ledGreen} position={[0.01, 0.04, 0.36]} scale={[0.02, 0.02, 0.01]} />
            <mesh geometry={g.box} material={f.electricCyan} position={[0.01, -0.04, 0.36]} scale={[0.02, 0.02, 0.01]} />
          </group>
        ))}

        {/* Encrypted Lock Plate */}
        <mesh geometry={g.torus} material={f.electricCyan} position={[0.18, 0.45, 0.36]} scale={[0.06, 0.06, 0.06]} />
      </group>

      {/* 5. TITANIUM CHASSIS FRAME & POWER SUPPLY (Left / Outer Frame) */}
      <group name="part-chassis" position={[-0.65, 0, -0.2]}>
        {/* 4 Vertical Rack Post Pillars */}
        {[-0.8, 0.8].map((x) =>
          [-0.45, 0.45].map((z) => (
            <mesh key={`${x}-${z}`} geometry={g.box} material={f.titanium} position={[x, 0, z]} scale={[0.06, 1.8, 0.06]} />
          ))
        )}

        {/* Top and Bottom Enclosure Endcaps */}
        <mesh geometry={g.box} material={f.obsidian} position={[0, 0.88, 0]} scale={[1.7, 0.08, 0.98]} />
        <mesh geometry={g.box} material={f.titaniumDark} position={[0, -0.88, 0]} scale={[1.7, 0.08, 0.98]} />

        {/* Dual Redundant Power Supply Units (PSUs) */}
        {[-0.3, 0.3].map((psuX, psuIdx) => (
          <group key={psuIdx} position={[psuX, -0.75, -0.2]}>
            <mesh geometry={g.box} material={f.titanium} scale={[0.45, 0.18, 0.5]} />
            {/* PSU Exhaust Fan & Power Plug Socket */}
            <mesh geometry={g.cylinder} material={f.obsidian} position={[0, 0, -0.26]} rotation={[Math.PI / 2, 0, 0]} scale={[0.07, 0.02, 0.07]} />
            <mesh geometry={g.box} material={f.electricCyan} position={[0.18, 0, -0.26]} scale={[0.03, 0.04, 0.02]} />
          </group>
        ))}

        {/* Smoked Glass Outer Guard */}
        <mesh geometry={g.box} material={f.smokedGlass} position={[-0.82, 0, 0]} scale={[0.02, 1.7, 0.9]} />
      </group>
    </group>
  );
}