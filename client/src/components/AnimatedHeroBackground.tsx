import { useEffect, useRef } from 'react';

export default function AnimatedHeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Globe properties
    const globe = {
      x: window.innerWidth * 0.75,
      y: window.innerHeight * 0.4,
      radius: 200,
      rotation: 0,
      nodes: [] as { lat: number; lon: number; x: number; y: number }[],
    };

    // Create globe nodes (connection points)
    const createGlobeNodes = () => {
      const nodes = [];
      for (let lat = -90; lat <= 90; lat += 30) {
        for (let lon = 0; lon < 360; lon += 30) {
          nodes.push({ lat, lon, x: 0, y: 0 });
        }
      }
      return nodes;
    };
    globe.nodes = createGlobeNodes();

    // Wave properties
    interface Wave {
      points: { x: number; y: number; z: number; baseY: number }[];
      color: string;
      opacity: number;
      speed: number;
      amplitude: number;
    }

    const waves: Wave[] = [
      {
        points: [],
        color: 'rgba(138, 43, 226, 0.25)', // purple
        opacity: 0.25,
        speed: 0.02,
        amplitude: 120,
      },
      {
        points: [],
        color: 'rgba(75, 0, 130, 0.2)', // indigo
        opacity: 0.2,
        speed: 0.015,
        amplitude: 140,
      },
      {
        points: [],
        color: 'rgba(147, 51, 234, 0.18)', // violet
        opacity: 0.18,
        speed: 0.025,
        amplitude: 90,
      },
      {
        points: [],
        color: 'rgba(99, 102, 241, 0.15)', // indigo-blue
        opacity: 0.15,
        speed: 0.018,
        amplitude: 110,
      },
    ];

    // Initialize wave points
    waves.forEach((wave) => {
      for (let i = 0; i < 50; i++) {
        const x = (i / 50) * window.innerWidth;
        const baseY = window.innerHeight * 0.5;
        wave.points.push({ x, y: baseY, z: 0, baseY });
      }
    });

    let time = 0;

    // Project 3D point to 2D
    const project3D = (lat: number, lon: number, rotation: number) => {
      const latRad = (lat * Math.PI) / 180;
      const lonRad = ((lon + rotation) * Math.PI) / 180;

      const x = globe.radius * Math.cos(latRad) * Math.cos(lonRad);
      const y = globe.radius * Math.sin(latRad);
      const z = globe.radius * Math.cos(latRad) * Math.sin(lonRad);

      // Simple perspective projection
      const scale = 300 / (300 + z);
      return {
        x: globe.x + x * scale,
        y: globe.y + y * scale,
        visible: z > -globe.radius * 0.3, // Only show front hemisphere
        scale,
      };
    };

    // Animation loop
    const animate = () => {
      // Clear canvas with dark background
      ctx.fillStyle = 'rgba(10, 15, 40, 1)'; // Very dark blue
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.01;

      // Update and draw waves
      waves.forEach((wave, waveIndex) => {
        ctx.beginPath();
        let lastY = 0;
        wave.points.forEach((point, i) => {
          // Create enhanced swirling effect with multiple layers
          const offset = (i / wave.points.length) * Math.PI * 6;
          const swirl1 = Math.sin(time * wave.speed + offset) * wave.amplitude;
          const swirl2 = Math.cos(time * wave.speed * 0.7 + offset * 1.5) * (wave.amplitude * 0.6);
          const swirl3 = Math.sin(time * wave.speed * 1.3 + offset * 0.8) * (wave.amplitude * 0.3);
          
          point.y = point.baseY + swirl1 + swirl2 + swirl3 + (waveIndex * 30);
          point.z = Math.sin(time * wave.speed * 0.5 + offset) * 50;
          lastY = point.y;

          if (i === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        });

        // Draw wave with gradient effect
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 4;
        ctx.stroke();

        // Fill area below wave for more depth with gradient
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        
        const gradient = ctx.createLinearGradient(0, lastY, 0, canvas.height);
        gradient.addColorStop(0, wave.color.replace(/[\d.]+\)/, `${wave.opacity * 0.4})`));
        gradient.addColorStop(1, wave.color.replace(/[\d.]+\)/, '0)'));
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // Draw globe wireframe
      globe.rotation += 0.2; // Rotation speed

      // Draw latitude lines
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let firstPoint = true;
        for (let lon = 0; lon <= 360; lon += 5) {
          const projected = project3D(lat, lon, globe.rotation);
          if (projected.visible) {
            if (firstPoint) {
              ctx.moveTo(projected.x, projected.y);
              firstPoint = false;
            } else {
              ctx.lineTo(projected.x, projected.y);
            }
          }
        }
        ctx.strokeStyle = 'rgba(147, 51, 234, 0.3)'; // Purple
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Draw longitude lines
      for (let lon = 0; lon < 360; lon += 30) {
        ctx.beginPath();
        let firstPoint = true;
        for (let lat = -90; lat <= 90; lat += 5) {
          const projected = project3D(lat, lon, globe.rotation);
          if (projected.visible) {
            if (firstPoint) {
              ctx.moveTo(projected.x, projected.y);
              firstPoint = false;
            } else {
              ctx.lineTo(projected.x, projected.y);
            }
          }
        }
        ctx.strokeStyle = 'rgba(147, 51, 234, 0.3)'; // Purple
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Draw connection nodes on globe
      globe.nodes.forEach((node) => {
        const projected = project3D(node.lat, node.lon, globe.rotation);
        if (projected.visible) {
          ctx.beginPath();
          ctx.arc(projected.x, projected.y, 3 * projected.scale, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(100, 200, 255, 0.6)'; // Cyan nodes
          ctx.fill();
          
          // Add glow effect
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(100, 200, 255, 0.8)';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Draw viewer screen icons around globe
      const screenPositions = [
        { lat: 30, lon: 45 },
        { lat: -20, lon: 120 },
        { lat: 50, lon: -30 },
        { lat: -40, lon: 180 },
      ];

      screenPositions.forEach((pos) => {
        const projected = project3D(pos.lat, pos.lon, globe.rotation);
        if (projected.visible) {
          const size = 20 * projected.scale;
          
          // Draw screen icon (rectangle with play button)
          ctx.fillStyle = 'rgba(59, 130, 246, 0.6)'; // Blue
          ctx.fillRect(projected.x - size / 2, projected.y - size / 2, size, size * 0.7);
          
          // Draw play triangle
          ctx.beginPath();
          ctx.moveTo(projected.x - size * 0.2, projected.y - size * 0.2);
          ctx.lineTo(projected.x - size * 0.2, projected.y + size * 0.2);
          ctx.lineTo(projected.x + size * 0.2, projected.y);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.fill();

          // Connection line from globe center to screen
          ctx.beginPath();
          ctx.moveTo(globe.x, globe.y);
          ctx.lineTo(projected.x, projected.y);
          ctx.strokeStyle = 'rgba(100, 200, 255, 0.2)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}
