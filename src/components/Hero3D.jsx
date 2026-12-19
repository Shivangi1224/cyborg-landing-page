import React, { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import { Activity, Cpu } from 'lucide-react';

/**
 * Error boundary so WebGL initialization issues gracefully fall back
 * to a clean 2D cybernetic core instead of breaking the hero section.
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CyberneticCore({ reducedMotion }) {
  const groupRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringMidRef = useRef(null);
  const ringInnerRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.28 + t * 0.12;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
    }

    if (ringOuterRef.current) ringOuterRef.current.rotation.z += delta * 0.22;
    if (ringMidRef.current) ringMidRef.current.rotation.x -= delta * 0.3;
    if (ringInnerRef.current) ringInnerRef.current.rotation.y += delta * 0.45;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.2}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group ref={groupRef} scale={1.12}>
        {/* Inner glowing plasma/neural nucleus */}
        <mesh>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshStandardMaterial
            color="#083344"
            emissive="#22d3ee"
            emissiveIntensity={1.8}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>

        {/* Brushed obsidian titanium polyhedral chassis */}
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.92}
            roughness={0.22}
            flatShading
          />
        </mesh>

        {/* Holographic cyan lattice overlay */}
        <mesh scale={1.06}>
          <icosahedronGeometry args={[0.96, 1]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.9}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Outer metallic gimbal ring */}
        <mesh ref={ringOuterRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.022, 16, 96]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#22d3ee"
            emissiveIntensity={0.7}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Mid amber bio-sync ring */}
        <mesh ref={ringMidRef} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[1.38, 0.018, 16, 80]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.95}
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>

        {/* Inner precision armature ring */}
        <mesh ref={ringInnerRef} rotation={[Math.PI / 2.2, -0.4, 0]}>
          <torusGeometry args={[1.15, 0.014, 16, 64]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>
      </group>
    </Float>
  );
}

function StaticFallbackCore() {
  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border border-cyan/30 border-dashed" />
      <div className="absolute inset-6 rounded-full border border-amber/40" />
      <div className="w-28 h-28 rounded-full bg-cyan/10 border border-cyan/60 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.25)]">
        <Cpu className="w-10 h-10 text-cyan" />
      </div>
    </div>
  );
}

export function Hero3D() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative w-full aspect-square max-h-[480px] flex items-center justify-center select-none">
      {/* Atmospheric radial backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16)_0%,rgba(245,158,11,0.06)_45%,transparent_72%)] blur-2xl pointer-events-none"
      />

      <WebGLErrorBoundary fallback={<StaticFallbackCore />}>
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          aria-label="Interactive 3D cybernetic neural core"
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 5, 4]} intensity={2.2} color="#22d3ee" />
          <directionalLight position={[-4, -3, -2]} intensity={1.4} color="#f59e0b" />
          <pointLight position={[0, 0, 2.5]} intensity={1.2} color="#e0f2fe" />

          <CyberneticCore reducedMotion={Boolean(reducedMotion)} />

          {!reducedMotion && (
            <Sparkles
              count={42}
              scale={4.5}
              size={1.6}
              speed={0.3}
              opacity={0.55}
              color="#22d3ee"
            />
          )}

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            rotateSpeed={0.65}
          />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Restrained HUD Telemetry Badges */}
      <div className="pointer-events-none absolute top-3 right-2 sm:top-6 sm:right-4 hud-border px-3 py-2 text-[11px] font-mono tracking-wider text-cyan flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
        BIO-SYNC: ACTIVE
      </div>

      <div className="pointer-events-none absolute bottom-3 left-2 sm:bottom-6 sm:left-4 hud-border px-3 py-2 text-[11px] font-mono tracking-wider text-slate-200 flex items-center gap-2">
        <Activity size={13} className="text-amber" />
        HUMAN IN THE LOOP
      </div>

      <div className="pointer-events-none absolute bottom-3 right-2 sm:bottom-6 sm:right-4 text-[10px] font-mono uppercase tracking-widest text-slate-400/80 hidden sm:block">
        Drag to inspect 3D core
      </div>
    </div>
  );
}
