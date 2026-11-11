import React, { useEffect, useRef, useState, useCallback } from 'react';
import createGlobe from 'cobe';

export interface GlobeCountryMarker {
  id: string;
  countryId: string;
  location: [number, number]; // [lat, lon]
  countryName: string;
}

interface GlobePolaroidsProps {
  markers?: GlobeCountryMarker[];
  activeCountryId?: string;
  onSelectCountry?: (countryId: string) => void;
  className?: string;
  speed?: number;
}

const DEFAULT_COUNTRY_MARKERS: GlobeCountryMarker[] = [
  {
    id: 'marker-vn',
    countryId: 'vietnam',
    location: [16.05, 108.2],
    countryName: 'Vietnam',
  },
  {
    id: 'marker-kr',
    countryId: 'korea',
    location: [37.56, 126.97],
    countryName: 'South Korea',
  },
  {
    id: 'marker-sg',
    countryId: 'singapore',
    location: [1.35, 103.82],
    countryName: 'Singapore',
  },
  {
    id: 'marker-th',
    countryId: 'thailand',
    location: [13.75, 100.5],
    countryName: 'Thailand',
  },
  {
    id: 'marker-cb',
    countryId: 'cambodia',
    location: [13.36, 103.86],
    countryName: 'Cambodia',
  },
];

export const GlobePolaroids: React.FC<GlobePolaroidsProps> = ({
  markers = DEFAULT_COUNTRY_MARKERS,
  activeCountryId = 'vietnam',
  onSelectCountry,
  className = '',
  speed = 0.0025,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<{ x: number; y: number } | null>(null);
  const dragOffset = useRef({ phi: 0, theta: 0 });
  const phiRef = useRef(0);
  const thetaRef = useRef(0.2);
  const isDraggingRef = useRef(false);
  const [positions, setPositions] = useState<
    Record<string, { left: number; top: number; visible: boolean }>
  >({});
  const [webglSupported, setWebglSupported] = useState<boolean>(true);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    pointerInteracting.current = { x: e.clientX, y: e.clientY };
    if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing';
    isDraggingRef.current = true;
  }, []);

  const handlePointerUp = useCallback(() => {
    if (pointerInteracting.current !== null) {
      phiRef.current += dragOffset.current.phi;
      thetaRef.current += dragOffset.current.theta;
      dragOffset.current = { phi: 0, theta: 0 };
    }
    pointerInteracting.current = null;
    if (canvasRef.current) canvasRef.current.style.cursor = 'grab';
    isDraggingRef.current = false;
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (pointerInteracting.current !== null) {
        dragOffset.current = {
          phi: (e.clientX - pointerInteracting.current.x) / 200,
          theta: (e.clientY - pointerInteracting.current.y) / 600,
        };
      }
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [handlePointerUp]);

  // Support wheel scroll over globe to rotate horizontally
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    phiRef.current += e.deltaY * 0.002;
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    let globe: any = null;

    // Check WebGL context support safely before initializing cobe
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      setWebglSupported(false);
      return;
    }

    function init() {
      const width = canvas.offsetWidth;
      if (width === 0 || globe) return;

      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
          width: width * 2,
          height: width * 2,
          phi: phiRef.current,
          theta: thetaRef.current,
          dark: 0,
          diffuse: 1.45,
          mapSamples: 16000,
          mapBrightness: 8.8,
          baseColor: [1, 1, 1],
          markerColor: [0.937, 0.435, 0.475],
          glowColor: [0.98, 0.95, 0.96],
          markers: markers.map((m) => ({ location: m.location, size: 0.04 })),
          onRender: (state) => {
            if (isDraggingRef.current) {
              // Rotating with pointer drag
              state.phi = phiRef.current + dragOffset.current.phi;
              state.theta = Math.max(
                -0.35,
                Math.min(0.65, thetaRef.current + dragOffset.current.theta)
              );
            } else {
              // Gentle ambient rotation
              phiRef.current += speed;
              state.phi = phiRef.current;
              state.theta = thetaRef.current;
            }

            // Calculate 2D coordinates on the screen for country badges
            const currentPhi = state.phi;
            const currentTheta = state.theta;
            const posMap: Record<string, { left: number; top: number; visible: boolean }> = {};

            for (const m of markers) {
              const [lat, lon] = m.location;
              const latRad = (lat * Math.PI) / 180;
              const lonRad = (lon * Math.PI) / 180;

              const x = Math.cos(latRad) * Math.sin(lonRad + currentPhi);
              const y = -(
                Math.sin(latRad) * Math.cos(currentTheta) -
                Math.cos(latRad) * Math.sin(currentTheta) * Math.cos(lonRad + currentPhi)
              );
              const z =
                Math.cos(latRad) * Math.cos(currentTheta) * Math.cos(lonRad + currentPhi) +
                Math.sin(latRad) * Math.sin(currentTheta);

              // z > 0.05 indicates marker is on the front facing side of the sphere
              const isVisible = z > 0.08;
              const left = 50 + x * 46;
              const top = 50 + y * 46;

              posMap[m.id] = { left, top, visible: isVisible };
            }

            setPositions(posMap);
          },
        });

        canvas.style.opacity = '1';
      } catch (err) {
        console.warn('Globe WebGL failed to initialize:', err);
        setWebglSupported(false);
      }
    }

    if (canvas.offsetWidth > 0) {
      init();
    } else {
      const ro = new ResizeObserver((entries) => {
        if (entries[0]?.contentRect.width > 0) {
          ro.disconnect();
          init();
        }
      });
      ro.observe(canvas);
    }

    return () => {
      if (globe) globe.destroy();
    };
  }, [markers, speed]);

  // 2D fallback positions if WebGL is unavailable in the environment
  const FALLBACK_POSITIONS: Record<string, { left: number; top: number }> = {
    'marker-vn': { left: 48, top: 46 },
    'marker-kr': { left: 74, top: 28 },
    'marker-sg': { left: 45, top: 68 },
    'marker-th': { left: 34, top: 48 },
    'marker-cb': { left: 42, top: 56 },
  };

  return (
    <div
      className={`relative aspect-square w-full max-w-[460px] select-none mx-auto ${className}`}
      onWheel={webglSupported ? handleWheel : undefined}
    >
      {/* If WebGL is not supported, render an artistic illustrated earth disc */}
      {!webglSupported ? (
        <div className="w-full h-full rounded-full bg-gradient-to-br from-[#f8f6f0] via-[#f1eee4] to-[#e4e0d4] border-2 border-[#111111]/15 shadow-inner flex items-center justify-center relative overflow-hidden">
          {/* Subtle lat/long decorative grid lines */}
          <div className="absolute inset-4 rounded-full border border-dashed border-[#111111]/10 pointer-events-none" />
          <div className="absolute inset-12 rounded-full border border-dashed border-[#111111]/10 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#111111] fill-none stroke-[0.4]">
              <circle cx="50" cy="50" r="48" />
              <ellipse cx="50" cy="50" rx="48" ry="24" />
              <ellipse cx="50" cy="50" rx="24" ry="48" />
              <line x1="2" y1="50" x2="98" y2="50" />
              <line x1="50" y1="2" x2="50" y2="98" />
            </svg>
          </div>
        </div>
      ) : (
        /* Cobe WebGL Globe Canvas */
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          style={{
            width: '100%',
            height: '100%',
            cursor: 'grab',
            opacity: 0,
            transition: 'opacity 1.2s ease',
            borderRadius: '50%',
            touchAction: 'none',
          }}
        />
      )}

      {/* Country Names & Pins Placed Directly on the Earth Surface */}
      {markers.map((m) => {
        const pos = webglSupported
          ? positions[m.id]
          : { ...FALLBACK_POSITIONS[m.id], visible: true };
        const isCurrent = m.countryId === activeCountryId;

        if (!pos) return null;

        return (
          <div
            key={m.id}
            onClick={() => onSelectCountry?.(m.countryId)}
            onMouseEnter={() => onSelectCountry?.(m.countryId)}
            style={{
              position: 'absolute',
              left: `${pos.left}%`,
              top: `${pos.top}%`,
              transform: `translate(-50%, -100%) scale(${isCurrent ? 1.08 : 0.95})`,
              opacity: pos.visible ? 1 : 0,
              pointerEvents: pos.visible ? 'auto' : 'none',
              filter: pos.visible ? 'none' : 'blur(8px)',
              transition: 'opacity 0.25s ease, filter 0.25s ease, transform 0.25s ease',
              zIndex: isCurrent ? 30 : 15,
            }}
            className="cursor-pointer group flex flex-col items-center"
          >
            {/* Country Name Tag */}
            <div
              className={`px-3 py-1.5 rounded-xl font-black text-xs tracking-tight transition-all duration-500 shadow-md backdrop-blur-md flex items-center gap-1.5 border ${
                isCurrent
                  ? 'bg-[#111111] text-[#F7F7F4] border-[#ef6f8e] shadow-lg shadow-[#111111]/20 ring-2 ring-[#ef6f8e]/40 scale-105'
                  : 'bg-[#F7F7F4]/95 text-[#111111] hover:text-black border-[#111111]/10 hover:bg-white hover:shadow-lg hover:scale-105'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-[#ef6f8e] animate-ping' : 'bg-[#ef6f8e]'}`} />
              <span>{m.countryName}</span>
            </div>

            {/* Pin pointer stem */}
            <div className={`w-0.5 h-2.5 transition-colors ${isCurrent ? 'bg-[#ef6f8e]' : 'bg-[#111111]/40'}`} />
            {/* Base anchor dot */}
            <div className={`w-2 h-2 rounded-full border border-white shadow-xs ${isCurrent ? 'bg-[#ef6f8e] scale-125' : 'bg-[#111111]'}`} />
          </div>
        );
      })}
    </div>
  );
};

export default GlobePolaroids;
