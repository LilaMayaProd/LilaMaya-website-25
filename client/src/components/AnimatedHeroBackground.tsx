import { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';

export default function AnimatedHeroBackground() {
  const globeEl = useRef<any>(null);
  const [arcsData, setArcsData] = useState<any[]>([]);

  useEffect(() => {
    // Auto-rotate globe
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
      
      // Make the globe visually smaller on phones so it never dominates the copy
      const isMobile = window.matchMedia('(max-width: 1023px)').matches;
      globeEl.current.pointOfView({ altitude: isMobile ? 3.0 : 1.6 }, 0);
    }

    // Define major cities as connection points
    const cities = [
      { name: 'New York', lat: 40.7128, lng: -74.0060 },
      { name: 'London', lat: 51.5074, lng: -0.1278 },
      { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
      { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
      { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
      { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
      { name: 'São Paulo', lat: -23.5505, lng: -46.6333 },
      { name: 'Moscow', lat: 55.7558, lng: 37.6173 },
      { name: 'Shanghai', lat: 31.2304, lng: 121.4737 },
      { name: 'Los Angeles', lat: 34.0522, lng: -118.2437 },
      { name: 'Paris', lat: 48.8566, lng: 2.3522 },
      { name: 'Dubai', lat: 25.2048, lng: 55.2708 },
    ];

    // Create connection arcs between cities
    const connections = [
      { from: 0, to: 1 },   // NY to London
      { from: 1, to: 2 },   // London to Tokyo
      { from: 2, to: 3 },   // Tokyo to Sydney
      { from: 1, to: 4 },   // London to Singapore
      { from: 4, to: 5 },   // Singapore to Mumbai
      { from: 0, to: 6 },   // NY to São Paulo
      { from: 1, to: 7 },   // London to Moscow
      { from: 7, to: 8 },   // Moscow to Shanghai
      { from: 0, to: 9 },   // NY to LA
      { from: 9, to: 2 },   // LA to Tokyo
      { from: 1, to: 10 },  // London to Paris
      { from: 5, to: 11 },  // Mumbai to Dubai
      { from: 8, to: 2 },   // Shanghai to Tokyo
      { from: 4, to: 3 },   // Singapore to Sydney
    ];

    // Generate arc data with animated flow
    const arcs = connections.map(conn => ({
      startLat: cities[conn.from].lat,
      startLng: cities[conn.from].lng,
      endLat: cities[conn.to].lat,
      endLng: cities[conn.to].lng,
      color: [
        ['rgba(168, 85, 247, 0.8)', 'rgba(236, 72, 153, 0.8)'],
        ['rgba(59, 130, 246, 0.8)', 'rgba(139, 92, 246, 0.8)'],
        ['rgba(236, 72, 153, 0.8)', 'rgba(244, 114, 182, 0.8)'],
      ][Math.floor(Math.random() * 3)],
    }));

    setArcsData(arcs);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden" style={{ perspective: '1000px' }}>
      {/* Swirling background waves */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20 animate-pulse"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)
            `,
            animation: 'swirl 20s ease-in-out infinite',
          }}
        ></div>
      </div>

      {/* Globe - Mobile: small with bleed, Desktop: original layout */}
      <div 
        className="absolute top-0 z-0 pointer-events-none overflow-visible globe-container
                   lg:-right-[10%] lg:w-[60%] lg:h-full lg:opacity-100
                   [--gsize:clamp(220px,48vw,340px)] [--bleed:14vw] 
                   h-[var(--gsize)] w-[calc(var(--gsize)+var(--bleed))]
                   lg:w-[60%] lg:h-full"
        style={{
          right: 'calc(var(--bleed) * -1)',
        }}
      >
        <Globe
          ref={globeEl}
          enablePointerInteraction={false}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          
          // Arcs configuration
          arcsData={arcsData}
          arcColor="color"
          arcStroke={0.5}
          arcDashLength={0.4}
          arcDashGap={0.2}
          arcDashInitialGap={() => Math.random()}
          arcDashAnimateTime={4000}
          arcsTransitionDuration={1000}
          
          // Atmosphere
          atmosphereColor="rgba(139, 92, 246, 0.3)"
          atmosphereAltitude={0.15}
          
          // Points layer for cities
          pointsData={[
            { lat: 40.7128, lng: -74.0060, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 51.5074, lng: -0.1278, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 35.6762, lng: 139.6503, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: -33.8688, lng: 151.2093, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 1.3521, lng: 103.8198, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 19.0760, lng: 72.8777, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: -23.5505, lng: -46.6333, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 55.7558, lng: 37.6173, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 31.2304, lng: 121.4737, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 34.0522, lng: -118.2437, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 48.8566, lng: 2.3522, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
            { lat: 25.2048, lng: 55.2708, size: 0.3, color: 'rgba(59, 130, 246, 1)' },
          ]}
          pointAltitude={0.01}
          pointRadius="size"
          pointColor="color"
        />
      </div>

      {/* CSS for swirl animation and globe depth */}
      <style>{`
        @keyframes swirl {
          0%, 100% {
            transform: rotate(0deg) scale(1);
          }
          25% {
            transform: rotate(5deg) scale(1.05);
          }
          50% {
            transform: rotate(0deg) scale(1.1);
          }
          75% {
            transform: rotate(-5deg) scale(1.05);
          }
        }
        
        /* Desktop: keep original transform */
        @media (min-width: 1024px) {
          .globe-container {
            transform: scale(1);
            transform-style: preserve-3d;
            right: -10% !important;
          }
        }
        
        /* Prevent horizontal scrolling from off-screen bleed on mobile */
        @media (max-width: 1023px) {
          html, body {
            overflow-x: hidden;
          }
        }
      `}</style>
    </div>
  );
}
