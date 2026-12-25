"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/ThemeProvider";

function LatticeMesh({ accentHex, lineHex }: { accentHex: string; lineHex: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  const { outerGeo, nodePositions } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.55, 1);
    const pos = geo.attributes.position;
    const seen = new Set<string>();
    const pts: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        pts.push(x, y, z);
      }
    }
    const edgeGeo = new THREE.EdgesGeometry(geo);
    geo.dispose();
    return { outerGeo: edgeGeo, nodePositions: new Float32Array(pts) };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.rotation.x += delta * 0.05;
      // Subtle pointer influence
      const targetX = state.pointer.y * 0.25;
      const targetY = state.pointer.x * 0.35;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.025;
      groupRef.current.rotation.z += (targetY - groupRef.current.rotation.z) * 0.02;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.2;
      innerRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={outerGeo}>
        <lineBasicMaterial color={lineHex} transparent opacity={0.42} />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={accentHex}
          size={0.095}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>

      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshBasicMaterial color={accentHex} wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export function AboutLattice() {
  const { activeTheme } = useTheme();
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center border border-border bg-bg-elevated">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          NITJ · IT · 2024–2028
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden border border-border bg-bg-elevated"
      aria-hidden="true"
    >
      <div className="halftone-subtle pointer-events-none absolute inset-0 opacity-45" />
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.3], fov: 40 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", () => setFailed(true));
        }}
        className="h-full w-full"
      >
        <LatticeMesh
          accentHex={activeTheme.accentSwatch}
          lineHex={activeTheme.isDark ? "#94a3b8" : "#475569"}
        />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border bg-bg-elevated/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted backdrop-blur-sm">
        <span>Node Topology</span>
        <span className="text-accent">Interactive 3D</span>
      </div>
    </div>
  );
}
