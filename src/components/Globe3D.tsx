"use client";

import React, { useRef, useEffect, useState } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  name?: string;
}

interface Arc3D {
  from: Point3D;
  to: Point3D;
  progress: number;
  speed: number;
}

export default function Globe3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const rotation = useRef({ x: 0.5, y: 0.5 }); // x is tilt, y is spin
  const targetRotation = useRef({ x: 0.3, y: 0.5 });
  const velocity = useRef({ x: 0, y: 0.005 }); // auto-spin velocity

  // Destination nodes mapped to approximate spherical coordinates (lat, lon relative to center)
  // radius = 1
  const destinations = [
    { name: "Paris", lat: 48.8, lon: 2.3 },
    { name: "Maldives", lat: 3.2, lon: 73.0 },
    { name: "Switzerland", lat: 46.8, lon: 8.2 },
    { name: "Dubai", lat: 25.2, lon: 55.2 },
    { name: "Bali", lat: -8.4, lon: 115.1 },
    { name: "Singapore", lat: 1.3, lon: 103.8 },
    { name: "Goa", lat: 15.2, lon: 73.8 },
    { name: "Kashmir", lat: 34.0, lon: 74.8 }
  ];

  // Helper to convert lat/lon to 3D unit coordinates
  const latLonToVector3D = (lat: number, lon: number): Point3D => {
    const radLat = (lat * Math.PI) / 180;
    const radLon = (lon * Math.PI) / 180;
    return {
      x: Math.cos(radLat) * Math.sin(radLon),
      y: Math.sin(radLat),
      z: Math.cos(radLat) * Math.cos(radLon)
    };
  };

  // Convert all destinations to vector points
  const points = destinations.map((d) => ({
    ...latLonToVector3D(d.lat, d.lon),
    name: d.name
  }));

  // Create flight paths linking consecutive points
  const arcs = useRef<Arc3D[]>([]);

  useEffect(() => {
    const generatedArcs: Arc3D[] = [];
    for (let i = 0; i < points.length; i++) {
      const from = points[i];
      const to = points[(i + 2) % points.length]; // skip next for interesting layout
      generatedArcs.push({
        from,
        to,
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.006
      });
    }
    arcs.current = generatedArcs;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      canvas.width = (rect?.width || 500) * window.devicePixelRatio;
      canvas.height = (rect?.width || 500) * window.devicePixelRatio;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Frame loops
    const render = () => {
      if (!ctx || !canvas) return;

      const size = canvas.width;
      const radius = size * 0.35;
      const cx = size / 2;
      const cy = size / 2;

      ctx.clearRect(0, 0, size, size);

      // Apply physics damping & auto rotation
      if (!isDragging) {
        velocity.current.y += (0.002 - velocity.current.y) * 0.05;
        velocity.current.x += (0.00 - velocity.current.x) * 0.05;
        rotation.current.y += velocity.current.y;
        rotation.current.x += velocity.current.x;
      } else {
        // smoothly transition to target
        rotation.current.y += (targetRotation.current.y - rotation.current.y) * 0.2;
        rotation.current.x += (targetRotation.current.x - rotation.current.x) * 0.2;
      }

      // Rotate vectors using spherical coordinates
      const rotatePoint = (pt: Point3D): Point3D => {
        // Rotate around X axis (tilt)
        const cosX = Math.cos(rotation.current.x);
        const sinX = Math.sin(rotation.current.x);
        let y1 = pt.y * cosX - pt.z * sinX;
        let z1 = pt.y * sinX + pt.z * cosX;

        // Rotate around Y axis (spin)
        const cosY = Math.cos(rotation.current.y);
        const sinY = Math.sin(rotation.current.y);
        let x2 = pt.x * cosY + z1 * sinY;
        let z2 = -pt.x * sinY + z1 * cosY;

        return { x: x2, y: y1, z: z2 };
      };

      // Draw background glow
      const radialGlow = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.5);
      radialGlow.addColorStop(0, "rgba(59, 130, 246, 0.15)");
      radialGlow.addColorStop(0.6, "rgba(99, 102, 241, 0.05)");
      radialGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw main sphere outline
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw grids (wireframe rings)
      const ringCount = 8;
      ctx.lineWidth = 0.5;
      
      // Latitude lines
      for (let i = 1; i < ringCount; i++) {
        const phi = (i * Math.PI) / ringCount;
        const rLat = radius * Math.sin(phi);
        const hLat = radius * Math.cos(phi);
        
        ctx.beginPath();
        // Project circle in 3D
        for (let th = 0; th <= Math.PI * 2; th += 0.1) {
          const pt: Point3D = {
            x: Math.cos(th) * Math.sin(phi),
            y: Math.cos(phi),
            z: Math.sin(th) * Math.sin(phi)
          };
          const rotated = rotatePoint(pt);
          
          if (rotated.z > -0.2) { // only draw front-ish facing lines
            const screenX = cx + rotated.x * radius;
            const screenY = cy + rotated.y * radius;
            if (th === 0) ctx.moveTo(screenX, screenY);
            else ctx.lineTo(screenX, screenY);
          }
        }
        ctx.strokeStyle = "rgba(99, 102, 241, 0.08)";
        ctx.stroke();
      }

      // Longitude lines
      for (let i = 0; i < ringCount; i++) {
        const theta = (i * Math.PI * 2) / ringCount;
        ctx.beginPath();
        for (let latVal = -Math.PI / 2; latVal <= Math.PI / 2; latVal += 0.05) {
          const pt: Point3D = {
            x: Math.cos(latVal) * Math.sin(theta),
            y: Math.sin(latVal),
            z: Math.cos(latVal) * Math.cos(theta)
          };
          const rotated = rotatePoint(pt);
          if (rotated.z > -0.2) {
            const screenX = cx + rotated.x * radius;
            const screenY = cy + rotated.y * radius;
            if (latVal === -Math.PI / 2) ctx.moveTo(screenX, screenY);
            else ctx.lineTo(screenX, screenY);
          }
        }
        ctx.strokeStyle = "rgba(99, 102, 241, 0.08)";
        ctx.stroke();
      }

      // Draw flight arcs
      ctx.lineWidth = 1;
      arcs.current.forEach((arc) => {
        const p1 = rotatePoint(arc.from);
        const p2 = rotatePoint(arc.to);

        // Update progress of the flight beacon
        arc.progress = (arc.progress + arc.speed) % 1.0;

        // Skip if both points are behind the globe
        if (p1.z < 0 && p2.z < 0) return;

        // Calculate control point in 3D for bezier curve (arc extends outwards from Earth surface)
        const mid: Point3D = {
          x: (p1.x + p2.x) * 0.5,
          y: (p1.y + p2.y) * 0.5,
          z: (p1.z + p2.z) * 0.5
        };
        const len = Math.sqrt(mid.x * mid.x + mid.y * mid.y + mid.z * mid.z);
        
        // Extrude midpoint to create an arched height (holographic flight path)
        const arcHeight = 1.35;
        const ctrl: Point3D = {
          x: (mid.x / len) * arcHeight,
          y: (mid.y / len) * arcHeight,
          z: (mid.z / len) * arcHeight
        };

        const screenP1 = { x: cx + p1.x * radius, y: cy + p1.y * radius };
        const screenP2 = { x: cx + p2.x * radius, y: cy + p2.y * radius };
        const screenCtrl = { x: cx + ctrl.x * radius, y: cy + ctrl.y * radius };

        // Draw bezier path
        ctx.beginPath();
        ctx.moveTo(screenP1.x, screenP1.y);
        ctx.quadraticCurveTo(screenCtrl.x, screenCtrl.y, screenP2.x, screenP2.y);
        
        const gradient = ctx.createLinearGradient(screenP1.x, screenP1.y, screenP2.x, screenP2.y);
        gradient.addColorStop(0, "rgba(59, 130, 246, 0.03)");
        gradient.addColorStop(0.5, "rgba(99, 102, 241, 0.4)");
        gradient.addColorStop(1, "rgba(219, 39, 119, 0.03)");
        
        ctx.strokeStyle = gradient;
        ctx.stroke();

        // Draw flight beacon (glowing airplane marker) along path
        const t = arc.progress;
        const beaconX = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * ctrl.x + t * t * p2.x;
        const beaconY = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * ctrl.y + t * t * p2.y;
        const beaconZ = (1 - t) * (1 - t) * p1.z + 2 * (1 - t) * t * ctrl.z + t * t * p2.z;

        if (beaconZ > 0) { // only draw if on front half
          const bx = cx + beaconX * radius;
          const by = cy + beaconY * radius;

          // Outer halo
          ctx.beginPath();
          ctx.arc(bx, by, 4, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(251, 191, 36, 0.4)";
          ctx.fill();

          // Core point
          ctx.beginPath();
          ctx.arc(bx, by, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
        }
      });

      // Draw Destination Nodes & Labels
      points.forEach((pt) => {
        const rotated = rotatePoint(pt);

        // Only render front-facing nodes
        if (rotated.z > 0) {
          const x = cx + rotated.x * radius;
          const y = cy + rotated.y * radius;

          // Glowing node ring
          ctx.beginPath();
          ctx.arc(x, y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(99, 102, 241, 0.35)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fillStyle = "#6366f1";
          ctx.fill();

          // Border ring
          ctx.beginPath();
          ctx.arc(x, y, 6.5, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
          ctx.lineWidth = 0.5;
          ctx.stroke();

          // Label
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.font = "bold 9px system-ui, -apple-system, sans-serif";
          ctx.shadowColor = "rgba(0,0,0,0.8)";
          ctx.shadowBlur = 4;
          ctx.fillText(pt.name || "", x + 8, y + 3);
          ctx.shadowBlur = 0; // reset
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isDragging]);

  // Drag interaction events
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    targetRotation.current = { x: rotation.current.x, y: rotation.current.y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragStart.current.x;
    const deltaY = e.clientY - dragStart.current.y;

    // Convert pixels to rotation radians
    const dragSpeed = 0.007;
    targetRotation.current.y = rotation.current.y + deltaX * dragSpeed;
    targetRotation.current.x = rotation.current.x + deltaY * dragSpeed;

    // keep tilt range bounded
    targetRotation.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, targetRotation.current.x));

    dragStart.current = { x: e.clientX, y: e.clientY };

    // Record drag velocity to carry over spin momentum on mouseUp
    velocity.current = {
      x: deltaY * dragSpeed * 0.15,
      y: deltaX * dragSpeed * 0.15
    };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative w-full aspect-square flex items-center justify-center select-none cursor-grab active:cursor-grabbing">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-full block z-10"
      />
      {/* Background glass radial shadow */}
      <div className="absolute w-[60%] aspect-square rounded-full bg-indigo-500/5 blur-3xl -z-10" />
    </div>
  );
}
