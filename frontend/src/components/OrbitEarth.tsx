import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';

interface OrbitEarthProps {
  activeCountryId?: string;
  className?: string;
}

// Angles mapped to each destination to turn the globe towards that region
const COUNTRY_ANGLES: Record<string, number> = {
  vietnam: 0.0,
  korea: 1.25,
  singapore: 2.5,
  thailand: 3.75,
  cambodia: 5.0,
};


function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function damp(value: number, target: number, lambda: number, dt: number) {
  return value + (target - value) * (1 - Math.exp(-lambda * dt));
}

function InteractiveGlobe({
  targetAngle,
  autoRotate,
}: {
  targetAngle: number;
  autoRotate: boolean;
}) {
  const { size, camera } = useThree();

  useEffect(() => {
    // Keep orthographic camera scaled nicely
    if ('zoom' in camera) {
      camera.zoom = Math.min(size.width / 5.2, size.height / 5.4);
      camera.updateProjectionMatrix();
    }
  }, [size, camera]);

  const planetRef = useRef<any>(null);
  const runnerRef = useRef<any>(null);
  const leftLegRef = useRef<any>(null);
  const rightLegRef = useRef<any>(null);

  const motionRef = useRef({
    planetAngle: 0,
    targetAngle: 0,
    planetVelocity: 0,
    characterAngle: 0,
    phase: 0,
    activity: 0.8,
  });

  // Update target when prop changes
  useEffect(() => {
    motionRef.current.targetAngle = targetAngle;
  }, [targetAngle]);

  useFrame((_, delta) => {
    const m = motionRef.current;
    const dt = Math.min(delta, 0.05);

    // Smoothly turn towards target destination
    const diff = m.targetAngle - m.planetAngle;
    const shortestDiff = Math.atan2(Math.sin(diff), Math.cos(diff));
    
    if (Math.abs(shortestDiff) > 0.01) {
      m.planetVelocity = damp(m.planetVelocity, shortestDiff * 4.5, 6, dt);
    } else if (autoRotate) {
      m.planetVelocity = damp(m.planetVelocity, -0.25, 4, dt);
    } else {
      m.planetVelocity = damp(m.planetVelocity, 0, 8, dt);
    }

    m.planetVelocity = clamp(m.planetVelocity, -2.5, 2.5);
    m.planetAngle += m.planetVelocity * dt;

    if (planetRef.current) {
      planetRef.current.rotation.z = -m.planetAngle;
      planetRef.current.rotation.x = 0.22;
      planetRef.current.rotation.y = m.planetAngle * 0.15;
    }

    // Runner follows surface
    const speed = Math.abs(m.planetVelocity);
    m.activity = damp(m.activity, speed > 0.02 ? 1 : 0.15, 6, dt);
    m.phase += (speed * 4.5 + (autoRotate ? 2.5 : 0)) * dt;

    const runnerAngle = m.planetAngle + m.characterAngle;
    const radius = 2.18;

    if (runnerRef.current) {
      runnerRef.current.position.set(
        Math.sin(runnerAngle) * radius,
        Math.cos(runnerAngle) * radius,
        0.3
      );
      runnerRef.current.rotation.z = -runnerAngle;
    }

    // Runner legs gait
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.z = Math.sin(m.phase) * 0.65 * m.activity;
      rightLegRef.current.rotation.z = -Math.sin(m.phase) * 0.65 * m.activity;
    }
  });

  return (
    <>
      {/* 3D Planet Mesh */}
      <group ref={planetRef}>
        {/* Oceans */}
        <mesh>
          <sphereGeometry args={[2.18, 48, 36]} />
          <meshStandardMaterial
            color="#4f75e0"
            roughness={0.65}
            metalness={0.08}
          />
        </mesh>

        {/* Continents & Landmass Accents */}
        {[
          { pos: [1.2, 1.4, 0.8], size: 0.65, color: '#34d399' },
          { pos: [-1.4, 0.8, 1.1], size: 0.75, color: '#10b981' },
          { pos: [0.3, -1.6, 1.0], size: 0.85, color: '#6ee7b7' },
          { pos: [-0.9, -1.3, -0.9], size: 0.7, color: '#059669' },
          { pos: [1.5, -0.6, -0.9], size: 0.8, color: '#34d399' },
          { pos: [0.2, 1.8, -0.8], size: 0.6, color: '#10b981' },
        ].map((island, i) => (
          <mesh key={i} position={island.pos as any}>
            <sphereGeometry args={[island.size, 16, 16]} />
            <meshStandardMaterial
              color={island.color}
              roughness={0.8}
            />
          </mesh>
        ))}

        {/* Destination Pin Markers */}
        {[0, 1.25, 2.5, 3.75, 5.0].map((angle, idx) => (
          <mesh
            key={idx}
            position={[
              Math.sin(angle) * 2.22,
              Math.cos(angle) * 2.22,
              0.4,
            ]}
          >
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}
      </group>

      {/* Runner Courier Character */}
      <group ref={runnerRef}>
        {/* Torso & Backpack */}
        <mesh position={[0, 0.28, 0]}>
          <boxGeometry args={[0.18, 0.26, 0.15]} />
          <meshStandardMaterial color="#f97316" roughness={0.5} />
        </mesh>
        {/* Courier Bag */}
        <mesh position={[0, 0.24, -0.1]}>
          <boxGeometry args={[0.16, 0.18, 0.1]} />
          <meshStandardMaterial color="#475569" roughness={0.7} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 0.48, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color="#fed7aa" roughness={0.6} />
        </mesh>
        {/* Cap */}
        <mesh position={[0, 0.54, 0.02]}>
          <boxGeometry args={[0.14, 0.06, 0.16]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.5} />
        </mesh>
        {/* Left Leg */}
        <group ref={leftLegRef} position={[-0.06, 0.16, 0]}>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.05, 0.2, 0.06]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
        </group>
        {/* Right Leg */}
        <group ref={rightLegRef} position={[0.06, 0.16, 0]}>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.05, 0.2, 0.06]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
        </group>
      </group>
    </>
  );
}

export const OrbitEarth: React.FC<OrbitEarthProps> = ({
  activeCountryId = 'vietnam',
  className = '',
}) => {
  const [autoRotate, setAutoRotate] = useState(true);
  const targetAngle = COUNTRY_ANGLES[activeCountryId] ?? 0;

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {/* 3D Canvas */}
      <div className="w-full h-[320px] sm:h-[400px] cursor-grab active:cursor-grabbing select-none relative rounded-3xl overflow-hidden bg-radial from-slate-900/10 via-slate-900/5 to-transparent">
        <Canvas
          orthographic
          camera={{ position: [0, 0, 9], zoom: 70, near: 0.1, far: 30 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={1.2} />
          <directionalLight position={[-3, 5, 6]} intensity={2.8} color="#fffcf5" />
          <directionalLight position={[3, -2, -3]} intensity={1.2} color="#a5b4fc" />
          <InteractiveGlobe targetAngle={targetAngle} autoRotate={autoRotate} />
        </Canvas>

        {/* Orbit status overlay */}
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-xs flex items-center gap-2 text-xs font-medium text-slate-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Courier Journey Active</span>
        </div>

        {/* Pause/Play Toggle Button */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 text-xs font-semibold shadow-xs border border-slate-200 flex items-center gap-1.5 transition-all"
          title={autoRotate ? 'Pause Globe' : 'Auto Rotate'}
        >
          {autoRotate ? (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6" />
              </svg>
              <span>Pause</span>
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              </svg>
              <span>Resume</span>
            </>
          )}
        </button>
      </div>

      <p className="text-xs text-slate-600 mt-2 font-medium">
        🌍 3D Earth & Runner courier navigating visited places
      </p>
    </div>
  );
};

export default OrbitEarth;
