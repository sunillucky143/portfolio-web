"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

/* ─── section label config ─── */
interface SectionData {
  id: string;
  label: string;
  labelPos: [number, number, number];
  glowColor: string;
}

const SECTIONS: SectionData[] = [
  { id: "cpu", label: "CPU |ABOUT", labelPos: [0, 1.3, 0], glowColor: "#00d4ff" },
  { id: "ram", label: "RAM |SKILLS", labelPos: [3.6, 1, 0], glowColor: "#ffaa00" },
  { id: "pcie", label: "PCIe |PROJECTS", labelPos: [-2.5, 0.7, 2.2], glowColor: "#ff5555" },
  { id: "chipset", label: "CHIPSET |EXPERIENCE", labelPos: [0.5, 0.7, 3.2], glowColor: "#55ff55" },
  { id: "ethernet", label: "ETH |CONTACT", labelPos: [5.2, 1, 2.5], glowColor: "#00d4ff" },
  { id: "bios", label: "BIOS |EDUCATION", labelPos: [-4, 0.5, -2.5], glowColor: "#ffcc55" },
  { id: "usb", label: "USB |SOCIAL", labelPos: [5.2, 1, -2], glowColor: "#aa88ff" },
  { id: "wifi", label: "WiFi |HACKER", labelPos: [-4.5, 0.6, 2.5], glowColor: "#ff5555" },
  { id: "display", label: "DISPLAY |RESUME", labelPos: [2.5, 0.7, -3], glowColor: "#00ff88" },
];

const Y = 0.062;

/* ═══ PCB Board ═══ */
function PCBBoard() {
  return (
    <group>
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[12, 0.12, 9]} />
        <meshStandardMaterial color="#0a6b0a" metalness={0.15} roughness={0.85} />
      </mesh>
      {/* subtle grid lines on the board surface */}
      {Array.from({ length: 24 }).map((_, i) => (
        <mesh key={`hline-${i}`} position={[0, Y + 0.001, -4 + i * 0.36]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[11.8, 0.005]} />
          <meshBasicMaterial color="#0d820d" transparent opacity={0.3} />
        </mesh>
      ))}
      {Array.from({ length: 24 }).map((_, i) => (
        <mesh key={`vline-${i}`} position={[-5.5 + i * 0.48, Y + 0.001, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <planeGeometry args={[8.8, 0.005]} />
          <meshBasicMaterial color="#0d820d" transparent opacity={0.3} />
        </mesh>
      ))}
      {/* board edges */}
      {[
        { p: [0, 0.03, -4.55] as const, s: [12.1, 0.18, 0.1] as const },
        { p: [0, 0.03, 4.55] as const, s: [12.1, 0.18, 0.1] as const },
        { p: [-6.05, 0.03, 0] as const, s: [0.1, 0.18, 9.2] as const },
        { p: [6.05, 0.03, 0] as const, s: [0.1, 0.18, 9.2] as const },
      ].map((e, i) => (
        <mesh key={i} position={[...e.p]}>
          <boxGeometry args={[...e.s]} />
          <meshStandardMaterial color="#054205" metalness={0.3} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ═══ Mounting Holes ═══ */
function MountingHoles() {
  return (
    <>
      {([ [-5.5, 0.07, -4], [-5.5, 0.07, 4], [5.5, 0.07, -4], [5.5, 0.07, 4], [-5.5, 0.07, 0], [5.5, 0.07, 0] ] as [number,number,number][]).map((pos, i) => (
        <group key={i} position={pos}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.1, 0.22, 20]} />
            <meshStandardMaterial color="#d0d0d0" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.1, 20]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        </group>
      ))}
    </>
  );
}

/* ═══ CPU ═══ */
function CPUSocket({ isHovered, onClick, onHover }: { isHovered: boolean; onClick: () => void; onHover: (h: boolean) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (groupRef.current) { const t = isHovered ? 0.15 : 0; groupRef.current.position.y += (t - groupRef.current.position.y) * d * 8; }});

  return (
    <group ref={groupRef}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerEnter={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { onHover(false); document.body.style.cursor = "default"; }}
    >
      {/* socket base */}
      <mesh position={[0, 0.08, 0]}><boxGeometry args={[2.2, 0.04, 2.2]} /><meshStandardMaterial color="#444" metalness={0.5} roughness={0.4} /></mesh>
      {/* retention brackets */}
      {([[-1.1,0.12,0,[0.06,0.06,2.2]],[1.1,0.12,0,[0.06,0.06,2.2]],[0,0.12,-1.1,[2.2,0.06,0.06]],[0,0.12,1.1,[2.2,0.06,0.06]]] as [number,number,number,number[]][]).map((b, i) => (
        <mesh key={i} position={[b[0],b[1],b[2]]}><boxGeometry args={b[3] as [number,number,number]} /><meshStandardMaterial color="#777" metalness={0.7} roughness={0.3} /></mesh>
      ))}
      {/* IHS - bright metallic */}
      <mesh position={[0, 0.16, 0]}>
        <boxGeometry args={[1.7, 0.08, 1.7]} />
        <meshStandardMaterial color={isHovered ? "#7090b0" : "#5a7a9a"} metalness={0.92} roughness={0.08} emissive="#00d4ff" emissiveIntensity={isHovered ? 0.5 : 0.08} />
      </mesh>
      {/* IHS engraved area */}
      <mesh position={[0, 0.201, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 0.4]} />
        <meshStandardMaterial color="#6a8aaa" metalness={0.88} roughness={0.15} />
      </mesh>
      {/* pin grid */}
      {Array.from({ length: 8 }).flatMap((_, r) => Array.from({ length: 8 }).map((_, c) => (
        <mesh key={`${r}-${c}`} position={[-0.7 + c * 0.2, 0.065, -0.7 + r * 0.2]}><cylinderGeometry args={[0.02, 0.02, 0.01, 6]} /><meshStandardMaterial color="#daa520" metalness={0.95} roughness={0.05} /></mesh>
      )))}
    </group>
  );
}

/* ═══ RAM ═══ */
function RAMSticks({ isHovered, onClick, onHover }: { isHovered: boolean; onClick: () => void; onHover: (h: boolean) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (groupRef.current) { const t = isHovered ? 0.12 : 0; groupRef.current.position.y += (t - groupRef.current.position.y) * d * 8; }});
  const stickColors = ["#2266cc", "#2266cc", "#cc3344", "#cc3344"];

  return (
    <group ref={groupRef} position={[3.5, 0, 0]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerEnter={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { onHover(false); document.body.style.cursor = "default"; }}
    >
      {[0, 0.35, 0.7, 1.05].map((offset, idx) => (
        <group key={idx} position={[offset, 0, 0]}>
          {/* slot */}
          <mesh position={[0, 0.075, 0]}><boxGeometry args={[0.12, 0.03, 3.2]} /><meshStandardMaterial color="#2a2a2a" metalness={0.4} roughness={0.6} /></mesh>
          {/* clips */}
          {[-1.65, 1.65].map((z, ci) => (<mesh key={ci} position={[0, 0.1, z]}><boxGeometry args={[0.16, 0.08, 0.1]} /><meshStandardMaterial color="#ddd" metalness={0.3} roughness={0.5} /></mesh>))}
          {/* stick PCB - colored! */}
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.08, 0.28, 3]} />
            <meshStandardMaterial color={stickColors[idx]} metalness={0.25} roughness={0.65} emissive={isHovered ? "#ffaa00" : "#000"} emissiveIntensity={isHovered ? 0.35 : 0} />
          </mesh>
          {/* heat spreader on top edge */}
          <mesh position={[0, 0.38, 0]}>
            <boxGeometry args={[0.1, 0.04, 3]} />
            <meshStandardMaterial color={idx < 2 ? "#4488dd" : "#dd4455"} metalness={0.7} roughness={0.2} />
          </mesh>
          {/* chips on stick */}
          {Array.from({ length: 8 }).map((_, ci) => (
            <mesh key={ci} position={[0.045, 0.22, -1.2 + ci * 0.34]}><boxGeometry args={[0.02, 0.1, 0.16]} /><meshStandardMaterial color="#222" metalness={0.35} roughness={0.4} /></mesh>
          ))}
          {/* gold fingers */}
          <mesh position={[0, 0.08, 0]}><boxGeometry args={[0.06, 0.01, 2.8]} /><meshStandardMaterial color="#daa520" metalness={0.95} roughness={0.05} /></mesh>
        </group>
      ))}
    </group>
  );
}

/* ═══ PCIe Slots ═══ */
function PCIeSlots({ isHovered, onClick, onHover }: { isHovered: boolean; onClick: () => void; onHover: (h: boolean) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (groupRef.current) { const t = isHovered ? 0.1 : 0; groupRef.current.position.y += (t - groupRef.current.position.y) * d * 8; }});
  const slotColors = ["#3355aa", "#222", "#222"];

  return (
    <group ref={groupRef} position={[-2.5, 0, 2]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerEnter={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { onHover(false); document.body.style.cursor = "default"; }}
    >
      {[0, 0.8, 1.6].map((zOff, idx) => (
        <group key={idx} position={[0, 0, zOff]}>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[3.5, 0.06, 0.2]} />
            <meshStandardMaterial color={slotColors[idx]} metalness={0.4} roughness={0.5} emissive={isHovered ? "#ff5555" : "#000"} emissiveIntensity={isHovered ? 0.35 : 0} />
          </mesh>
          <mesh position={[0.6, 0.08, 0]}><boxGeometry args={[0.08, 0.08, 0.22]} /><meshStandardMaterial color="#0a6b0a" /></mesh>
          <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[3.4, 0.05]} /><meshStandardMaterial color="#daa520" metalness={0.9} roughness={0.1} /></mesh>
          <mesh position={[1.8, 0.1, 0]}><boxGeometry args={[0.1, 0.1, 0.22]} /><meshStandardMaterial color="#ddd" metalness={0.3} roughness={0.5} /></mesh>
        </group>
      ))}
    </group>
  );
}

/* ═══ Chipset with heatsink ═══ */
function Chipset({ isHovered, onClick, onHover }: { isHovered: boolean; onClick: () => void; onHover: (h: boolean) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (groupRef.current) { const t = isHovered ? 0.1 : 0; groupRef.current.position.y += (t - groupRef.current.position.y) * d * 8; }});

  return (
    <group ref={groupRef} position={[0.5, 0, 3]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerEnter={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { onHover(false); document.body.style.cursor = "default"; }}
    >
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[1.2, 0.1, 1.2]} />
        <meshStandardMaterial color={isHovered ? "#556655" : "#445544"} metalness={0.75} roughness={0.2} emissive="#55ff55" emissiveIntensity={isHovered ? 0.4 : 0.06} />
      </mesh>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[-0.5 + i * 0.2, 0.22, 0]}><boxGeometry args={[0.03, 0.12, 1.1]} /><meshStandardMaterial color="#667766" metalness={0.8} roughness={0.15} /></mesh>
      ))}
    </group>
  );
}

/* ═══ I/O Panel ═══ */
function IOPanel({ hoveredSection, onClick, onHover }: { hoveredSection: string | null; onClick: (id: string) => void; onHover: (id: string | null) => void }) {
  return (
    <group position={[5.5, 0, 0]}>
      <mesh position={[0, 0.35, 0]}><boxGeometry args={[0.15, 0.6, 7]} /><meshStandardMaterial color="#bbb" metalness={0.8} roughness={0.2} /></mesh>

      {/* Ethernet */}
      <group position={[0, 0.3, 2.5]}
        onClick={(e) => { e.stopPropagation(); onClick("ethernet"); }}
        onPointerEnter={(e) => { e.stopPropagation(); onHover("ethernet"); document.body.style.cursor = "pointer"; }}
        onPointerLeave={() => { onHover(null); document.body.style.cursor = "default"; }}
      >
        <mesh><boxGeometry args={[0.35, 0.35, 0.45]} /><meshStandardMaterial color={hoveredSection === "ethernet" ? "#4a6a8a" : "#3a5a7a"} metalness={0.5} roughness={0.4} emissive="#00d4ff" emissiveIntensity={hoveredSection === "ethernet" ? 0.6 : 0.05} /></mesh>
        <mesh position={[0.1, 0, 0]}><boxGeometry args={[0.15, 0.22, 0.3]} /><meshStandardMaterial color="#222" /></mesh>
        <mesh position={[-0.1, 0.12, -0.18]}><sphereGeometry args={[0.03, 8, 8]} /><meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.8} /></mesh>
        <mesh position={[-0.1, 0.12, 0.18]}><sphereGeometry args={[0.03, 8, 8]} /><meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.5} /></mesh>
      </group>

      {/* USB */}
      <group position={[0, 0.3, -2]}
        onClick={(e) => { e.stopPropagation(); onClick("usb"); }}
        onPointerEnter={(e) => { e.stopPropagation(); onHover("usb"); document.body.style.cursor = "pointer"; }}
        onPointerLeave={() => { onHover(null); document.body.style.cursor = "default"; }}
      >
        {[0, 0.5, 1.0].map((zOff, i) => (
          <group key={i} position={[0, 0, zOff]}>
            <mesh><boxGeometry args={[0.3, 0.35, 0.38]} /><meshStandardMaterial color="#999" metalness={0.7} roughness={0.3} emissive="#aa88ff" emissiveIntensity={hoveredSection === "usb" ? 0.4 : 0} /></mesh>
            <mesh position={[0.08, 0.08, 0]}><boxGeometry args={[0.15, 0.08, 0.28]} /><meshStandardMaterial color="#222" /></mesh>
            <mesh position={[0.08, -0.08, 0]}><boxGeometry args={[0.15, 0.08, 0.28]} /><meshStandardMaterial color="#2a2a4a" /></mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ═══ BIOS Chip ═══ */
function BIOSChip({ isHovered, onClick, onHover }: { isHovered: boolean; onClick: () => void; onHover: (h: boolean) => void }) {
  return (
    <group position={[-4, 0, -2.5]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerEnter={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { onHover(false); document.body.style.cursor = "default"; }}
    >
      <mesh position={[0, 0.075, 0]}><boxGeometry args={[0.6, 0.03, 0.35]} /><meshStandardMaterial color="#555" metalness={0.3} roughness={0.6} /></mesh>
      <mesh position={[0, 0.1, 0]}><boxGeometry args={[0.5, 0.06, 0.25]} /><meshStandardMaterial color={isHovered ? "#4a3a2a" : "#3a2a1a"} metalness={0.3} roughness={0.5} emissive="#ffcc55" emissiveIntensity={isHovered ? 0.6 : 0.08} /></mesh>
      <mesh position={[-0.18, 0.131, -0.08]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.025, 12]} /><meshStandardMaterial color="#aaa" /></mesh>
      {Array.from({ length: 8 }).flatMap((_, i) => [
        <mesh key={`t-${i}`} position={[-0.22 + i * 0.065, 0.065, -0.2]}><boxGeometry args={[0.02, 0.02, 0.06]} /><meshStandardMaterial color="#ccc" metalness={0.9} roughness={0.1} /></mesh>,
        <mesh key={`b-${i}`} position={[-0.22 + i * 0.065, 0.065, 0.2]}><boxGeometry args={[0.02, 0.02, 0.06]} /><meshStandardMaterial color="#ccc" metalness={0.9} roughness={0.1} /></mesh>,
      ])}
      <mesh position={[0, 0.132, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.4, 0.15]} /><meshStandardMaterial color="#f0e8d0" metalness={0} roughness={1} /></mesh>
    </group>
  );
}

/* ═══ WiFi M.2 ═══ */
function WiFiModule({ isHovered, onClick, onHover }: { isHovered: boolean; onClick: () => void; onHover: (h: boolean) => void }) {
  return (
    <group position={[-4.5, 0, 2.5]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerEnter={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { onHover(false); document.body.style.cursor = "default"; }}
    >
      <mesh position={[0, 0.075, 0]}><boxGeometry args={[1, 0.03, 0.15]} /><meshStandardMaterial color="#333" metalness={0.4} roughness={0.5} /></mesh>
      <mesh position={[0, 0.1, 0]}><boxGeometry args={[0.9, 0.04, 0.55]} /><meshStandardMaterial color={isHovered ? "#1a4a1a" : "#0f3a0f"} metalness={0.2} roughness={0.7} emissive="#ff5555" emissiveIntensity={isHovered ? 0.5 : 0.05} /></mesh>
      <mesh position={[0.1, 0.125, 0]}><boxGeometry args={[0.2, 0.03, 0.2]} /><meshStandardMaterial color="#333" metalness={0.4} roughness={0.4} /></mesh>
      {[-0.25, 0.35].map((x, i) => (<mesh key={i} position={[x, 0.14, 0]}><cylinderGeometry args={[0.04, 0.04, 0.04, 8]} /><meshStandardMaterial color="#daa520" metalness={0.95} roughness={0.05} /></mesh>))}
      <mesh position={[0.5, 0.09, 0]}><cylinderGeometry args={[0.04, 0.04, 0.06, 12]} /><meshStandardMaterial color="#ccc" metalness={0.8} roughness={0.2} /></mesh>
    </group>
  );
}

/* ═══ VRM ═══ */
function VRMArea() {
  return (
    <group position={[-1.8, 0, -1.2]}>
      <mesh position={[0, 0.12, 0]}><boxGeometry args={[2.5, 0.15, 0.6]} /><meshStandardMaterial color="#555" metalness={0.7} roughness={0.25} /></mesh>
      {Array.from({ length: 10 }).map((_, i) => (<mesh key={i} position={[-1.1 + i * 0.24, 0.22, 0]}><boxGeometry args={[0.04, 0.08, 0.55]} /><meshStandardMaterial color="#666" metalness={0.8} roughness={0.2} /></mesh>))}
      {Array.from({ length: 8 }).map((_, i) => (<mesh key={i} position={[-1 + i * 0.3, 0.085, 0.45]}><boxGeometry args={[0.15, 0.05, 0.12]} /><meshStandardMaterial color="#333" metalness={0.4} roughness={0.5} /></mesh>))}
    </group>
  );
}

/* ═══ ATX Power ═══ */
function ATXPower() {
  return (
    <group position={[5, 0, 0]}>
      <mesh position={[0, 0.15, 0]}><boxGeometry args={[0.5, 0.25, 1.8]} /><meshStandardMaterial color="#f5f5e8" metalness={0.3} roughness={0.5} /></mesh>
      {Array.from({ length: 12 }).flatMap((_, r) => [0, 1].map((c) => (
        <mesh key={`${r}-${c}`} position={[-0.08 + c * 0.16, 0.28, -0.77 + r * 0.14]}><cylinderGeometry args={[0.025, 0.025, 0.02, 6]} /><meshStandardMaterial color="#daa520" metalness={0.9} roughness={0.1} /></mesh>
      )))}
    </group>
  );
}

/* ═══ Capacitors & Resistors |more colorful ═══ */
function PassiveComponents() {
  const capColors = ["#2244aa", "#cc2233", "#2244aa", "#222", "#cc2233"];
  const caps = useMemo(() => [
    [1.5, 0, -1.5], [-1, 0, 1.5], [2, 0, 2], [-3, 0, 0], [1, 0, -3],
    [-2, 0, -3], [2.5, 0, -2.5], [-1.5, 0, -0.5], [0.5, 0, 1.5], [3, 0, 3],
    [-3.5, 0, -1], [1.5, 0, 3.5], [-0.5, 0, -2.5], [4, 0, 0], [-5, 0, 0],
  ] as [number,number,number][], []);

  const res = useMemo(() => [
    [2, 0, 0.5], [-1.5, 0, 2.5], [0.5, 0, -1], [-3, 0, 1], [3.5, 0, 1.5],
    [-2.5, 0, -2], [1, 0, 2.5], [-4, 0, -0.5], [2.5, 0, -1], [-1, 0, -1.5],
    [4.5, 0, -0.5], [-3.5, 0, 3], [0, 0, -3.5], [3, 0, -3], [-2, 0, 3.5],
  ] as [number,number,number][], []);

  return (
    <>
      {caps.map((pos, i) => (
        <group key={`cap-${i}`} position={pos}>
          <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[0.08, 0.08, 0.2, 12]} /><meshStandardMaterial color={capColors[i % capColors.length]} metalness={0.25} roughness={0.55} /></mesh>
          <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.075, 12]} /><meshStandardMaterial color="#555" /></mesh>
          {/* silver stripe on top */}
          <mesh position={[0, 0.25, 0]}><cylinderGeometry args={[0.082, 0.082, 0.02, 12]} /><meshStandardMaterial color="#999" metalness={0.7} roughness={0.3} /></mesh>
        </group>
      ))}
      {res.map((pos, i) => (
        <group key={`res-${i}`} position={pos}>
          <mesh position={[0, 0.072, 0]}><boxGeometry args={[0.08, 0.025, 0.04]} /><meshStandardMaterial color={i % 3 === 0 ? "#2a1a0a" : "#1a1a2a"} metalness={0.3} roughness={0.5} /></mesh>
          {[-0.035, 0.035].map((x, j) => (<mesh key={j} position={[x, 0.072, 0]}><boxGeometry args={[0.015, 0.027, 0.042]} /><meshStandardMaterial color="#ccc" metalness={0.8} roughness={0.2} /></mesh>))}
        </group>
      ))}
    </>
  );
}

/* ═══ Display Chip (Resume) ═══ */
function DisplayChip({ isHovered, onClick, onHover }: { isHovered: boolean; onClick: () => void; onHover: (h: boolean) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (groupRef.current) { const t = isHovered ? 0.15 : 0; groupRef.current.position.y += (t - groupRef.current.position.y) * d * 8; }});

  return (
    <group ref={groupRef} position={[2.5, 0, -3]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerEnter={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { onHover(false); document.body.style.cursor = "default"; }}
    >
      {/* chip base */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.4, 0.06, 0.9]} />
        <meshStandardMaterial color="#1a1a2a" metalness={0.4} roughness={0.5} />
      </mesh>
      {/* screen area */}
      <mesh position={[0, 0.115, 0]}>
        <boxGeometry args={[1.1, 0.01, 0.6]} />
        <meshStandardMaterial
          color={isHovered ? "#114422" : "#0a2a0a"}
          emissive={isHovered ? "#00ff88" : "#003311"}
          emissiveIntensity={isHovered ? 0.8 : 0.3}
          metalness={0.1}
          roughness={0.3}
        />
      </mesh>
      {/* pins on sides */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={`lp-${i}`} position={[-0.75, 0.08, -0.35 + i * 0.1]}>
          <boxGeometry args={[0.12, 0.015, 0.04]} />
          <meshStandardMaterial color="#ccc" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={`rp-${i}`} position={[0.75, 0.08, -0.35 + i * 0.1]}>
          <boxGeometry args={[0.12, 0.015, 0.04]} />
          <meshStandardMaterial color="#ccc" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
      {/* label dot */}
      <mesh position={[-0.45, 0.112, -0.32]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.04, 12]} />
        <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

/* ═══ Small ICs ═══ */
function SmallICs() {
  const chips: { pos: [number,number,number]; size: [number,number,number] }[] = [
    { pos: [2, 0.08, -0.5], size: [0.3, 0.04, 0.3] },
    { pos: [-1.5, 0.08, 3.5], size: [0.2, 0.03, 0.2] },
    { pos: [1.5, 0.08, -2.5], size: [0.25, 0.04, 0.25] },
    { pos: [-3, 0.08, -1], size: [0.2, 0.03, 0.3] },
    { pos: [3, 0.08, 2], size: [0.3, 0.04, 0.2] },
    { pos: [-2, 0.08, 0.5], size: [0.15, 0.03, 0.15] },
    { pos: [4, 0.08, -1], size: [0.2, 0.03, 0.2] },
  ];
  return (
    <>
      {chips.map((c, i) => (
        <group key={i} position={c.pos}>
          <mesh><boxGeometry args={c.size} /><meshStandardMaterial color="#2a2a2a" metalness={0.35} roughness={0.4} /></mesh>
          {[-1, 1].map((side) => (<mesh key={side} position={[0, 0, side * (c.size[2] / 2 + 0.01)]}><boxGeometry args={[c.size[0] * 0.8, 0.005, 0.02]} /><meshStandardMaterial color="#ccc" metalness={0.8} roughness={0.2} /></mesh>))}
        </group>
      ))}
    </>
  );
}

/* ═══ RIGHT-ANGLE COPPER TRACES ═══ */
function CopperTraces({ hovered }: { hovered: string | null }) {
  const traceRoutes = useMemo(() => {
    const h = Y + 0.001;
    return [
      // CPU → RAM: go right then turn
      [[1.1, h, 0], [2.5, h, 0], [3.2, h, 0]],
      // CPU → PCIe: go left, then down
      [[-1.1, h, 0], [-2.5, h, 0], [-2.5, h, 2]],
      // CPU → Chipset: go down
      [[0, h, 1.1], [0, h, 2], [0.5, h, 2], [0.5, h, 2.7]],
      // CPU → Ethernet: go right, then right-angle down
      [[1.1, h, 0.5], [4.5, h, 0.5], [4.5, h, 2.5], [5.2, h, 2.5]],
      // CPU → BIOS: go left, then up
      [[-1.1, h, -0.5], [-3, h, -0.5], [-3, h, -2.5], [-4, h, -2.5]],
      // CPU → USB: go right, then up
      [[1.1, h, -0.5], [4.5, h, -0.5], [4.5, h, -2], [5.2, h, -2]],
      // CPU → WiFi: go left, then down
      [[-1.1, h, 0.3], [-3.5, h, 0.3], [-3.5, h, 2.5], [-4.5, h, 2.5]],
      // Chipset → RAM
      [[0.5, h, 2.7], [2, h, 2.7], [2, h, 0.5], [3.2, h, 0.5]],
      // VRM → CPU
      [[-0.5, h, -1.2], [-0.5, h, -0.9], [0, h, -0.9]],
      // RAM → ATX power area
      [[3.5, h, -1.6], [5, h, -1.6], [5, h, -0.9]],
    ] as [number, number, number][][];
  }, []);

  return (
    <>
      {traceRoutes.map((route, i) => (
        <RightAngleTrace key={i} points={route} highlight={hovered !== null} />
      ))}
    </>
  );
}

function RightAngleTrace({ points, highlight }: { points: [number, number, number][]; highlight: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const glowRef = useRef(Math.random());

  useFrame((_, delta) => {
    glowRef.current = (glowRef.current + delta * 0.4) % 1;
  });

  const segments = useMemo(() => {
    const segs: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    for (let i = 0; i < points.length - 1; i++) {
      segs.push({ start: new THREE.Vector3(...points[i]), end: new THREE.Vector3(...points[i + 1]) });
    }
    return segs;
  }, [points]);

  return (
    <group ref={ref}>
      {segments.map((seg, i) => {
        const dir = new THREE.Vector3().subVectors(seg.end, seg.start);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(seg.start, seg.end).multiplyScalar(0.5);
        return (
          <mesh key={i} position={[mid.x, mid.y, mid.z]} rotation={[0, Math.atan2(dir.x, dir.z), 0]}>
            <boxGeometry args={[0.04, 0.008, len]} />
            <meshStandardMaterial
              color="#cc8844"
              emissive="#cc8844"
              emissiveIntensity={highlight ? 0.5 : 0.15}
              metalness={0.95}
              roughness={0.08}
            />
          </mesh>
        );
      })}
      {/* junction dots at corners */}
      {points.slice(1, -1).map((p, i) => (
        <mesh key={`dot-${i}`} position={p} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.035, 8]} />
          <meshStandardMaterial color="#cc8844" emissive="#cc8844" emissiveIntensity={highlight ? 0.5 : 0.15} metalness={0.95} roughness={0.08} />
        </mesh>
      ))}
    </group>
  );
}

/* ═══ Silkscreen ═══ */
function SilkscreenMarkings() {
  const markings = [
    { pos: [-5, Y + 0.003, -3.8] as [number,number,number], text: "GUNDALA SYSTEMS" },
    { pos: [-5, Y + 0.003, 3.8] as [number,number,number], text: "REV 6.0" },
    { pos: [4, Y + 0.003, -3.8] as [number,number,number], text: "PWR" },
    { pos: [-1.8, Y + 0.003, -1.8] as [number,number,number], text: "VRM" },
    { pos: [3.5, Y + 0.003, -1.8] as [number,number,number], text: "DIMM_1-4" },
    { pos: [-2.5, Y + 0.003, 1.2] as [number,number,number], text: "PCIEX16_1" },
    { pos: [-2.5, Y + 0.003, 2] as [number,number,number], text: "PCIEX16_2" },
    { pos: [-2.5, Y + 0.003, 2.8] as [number,number,number], text: "PCIEX4_1" },
    { pos: [0.5, Y + 0.003, 2.3] as [number,number,number], text: "PCH" },
    { pos: [-4, Y + 0.003, -2.9] as [number,number,number], text: "BIOS" },
    { pos: [-4.5, Y + 0.003, 1.9] as [number,number,number], text: "M2_WIFI" },
  ];
  return (
    <>
      <Html position={[0, Y + 0.005, -3.6]} center style={{ pointerEvents: "none", zIndex: 1 }}>
        <span
          className="font-[family-name:var(--font-mono)] whitespace-nowrap tracking-[0.3em] font-bold"
          style={{ fontSize: "16px", color: "#b87333", textShadow: "0 0 8px rgba(184,115,51,0.4)" }}
        >
          SUNIL GUNDALA
        </span>
      </Html>
      {markings.map((m, i) => (
        <Html key={i} position={m.pos} center style={{ pointerEvents: "none", zIndex: 1 }}>
          <span className="text-[7px] font-[family-name:var(--font-mono)] text-white/40 whitespace-nowrap tracking-wider">
            {m.text}
          </span>
        </Html>
      ))}
    </>
  );
}

/* ═══ Section Labels ═══ */
function SectionLabels({ hoveredSection, sections }: { hoveredSection: string | null; sections: SectionData[] }) {
  return (
    <>
      {sections.map((s) => (
        <Html key={s.id} position={s.labelPos} center style={{ pointerEvents: "none", userSelect: "none", zIndex: 1 }}>
          <div
            className="font-[family-name:var(--font-mono)] whitespace-nowrap px-2.5 py-1 rounded"
            style={{
              fontSize: hoveredSection === s.id ? "13px" : "11px",
              fontWeight: hoveredSection === s.id ? 700 : 500,
              color: hoveredSection === s.id ? "#fff" : "#b0d0b0",
              background: hoveredSection === s.id ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.6)",
              border: `1px solid ${hoveredSection === s.id ? s.glowColor : "rgba(255,255,255,0.15)"}`,
              boxShadow: hoveredSection === s.id ? `0 0 12px ${s.glowColor}55, 0 0 4px ${s.glowColor}33` : "none",
              textShadow: hoveredSection === s.id ? `0 0 8px ${s.glowColor}` : "none",
              transition: "all 0.25s ease",
            }}
          >
            {s.label}
          </div>
        </Html>
      ))}
    </>
  );
}

/* ═══ Scene ═══ */
function Scene({ onComponentClick }: { onComponentClick: (id: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const hoverHandlers = (id: string) => ({
    isHovered: hovered === id,
    onClick: () => onComponentClick(id),
    onHover: (h: boolean) => setHovered(h ? id : null),
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 12, 4]} intensity={1.0} castShadow />
      <directionalLight position={[-4, 8, -3]} intensity={0.4} />
      <pointLight position={[0, 5, 0]} intensity={0.35} color="#88ccff" />
      <pointLight position={[-5, 4, -3]} intensity={0.2} color="#ffcc88" />
      <pointLight position={[5, 4, 3]} intensity={0.2} color="#ffcc88" />

      <PCBBoard />
      <MountingHoles />
      <CPUSocket {...hoverHandlers("cpu")} />
      <RAMSticks {...hoverHandlers("ram")} />
      <PCIeSlots {...hoverHandlers("pcie")} />
      <Chipset {...hoverHandlers("chipset")} />
      <IOPanel hoveredSection={hovered} onClick={onComponentClick} onHover={setHovered} />
      <BIOSChip {...hoverHandlers("bios")} />
      <WiFiModule {...hoverHandlers("wifi")} />
      <DisplayChip {...hoverHandlers("display")} />
      <VRMArea />
      <ATXPower />
      <PassiveComponents />
      <SmallICs />
      <CopperTraces hovered={hovered} />
      <SilkscreenMarkings />
      <SectionLabels hoveredSection={hovered} sections={SECTIONS} />

      <OrbitControls enablePan enableZoom enableRotate minDistance={3} maxDistance={18} minPolarAngle={0.15} maxPolarAngle={Math.PI / 2.1} target={[0, 0, 0]} />
    </>
  );
}

/* ═══ Export ═══ */
export default function Motherboard3D({ onComponentClick }: { onComponentClick: (id: string) => void }) {
  return (
    <div className="w-full h-full relative" style={{ zIndex: 0 }}>
      <Canvas camera={{ position: [0, 9, 9], fov: 45 }} shadows gl={{ antialias: true, alpha: true }} style={{ position: "relative", zIndex: 0 }}>
        <Scene onComponentClick={onComponentClick} />
      </Canvas>
    </div>
  );
}
