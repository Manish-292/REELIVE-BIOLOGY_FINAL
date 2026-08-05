"use client";

import { useEffect, useRef } from "react";

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Mouse movement
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - window.innerWidth / 2) * 0.05;
      mouseRef.current.targetY = (e.clientY - window.innerHeight / 2) * 0.05;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Initialize particles & molecules
    const particles: any[] = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.25,
        opacity: Math.random() * 0.3 + 0.1,
      });
    }

    // Molecule structures
    const molecules: any[] = [];
    const moleculeCount = 6;
    for (let i = 0; i < moleculeCount; i++) {
      const size = Math.random() * 3 + 2;
      const nodes = [];
      const nodeCount = Math.floor(Math.random() * 3) + 3;
      
      const centerX = Math.random() * window.innerWidth;
      const centerY = Math.random() * window.innerHeight;

      for (let n = 0; n < nodeCount; n++) {
        nodes.push({
          relX: (Math.random() - 0.5) * 60,
          relY: (Math.random() - 0.5) * 60,
          radius: Math.random() * 3 + 2,
        });
      }

      molecules.push({
        x: centerX,
        y: centerY,
        nodes: nodes,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15,
        rotSpeed: (Math.random() - 0.5) * 0.005,
        angle: Math.random() * Math.PI,
        parallaxFactor: Math.random() * 0.6 + 0.4,
      });
    }

    // Draw grid function
    const drawHexagonGrid = (ctx: CanvasRenderingContext2D, offsetX: number, offsetY: number) => {
      ctx.strokeStyle = "rgba(13, 75, 47, 0.035)";
      ctx.lineWidth = 1;
      const size = 60; // Hexagon size
      const h = size * Math.sqrt(3);

      for (let y = -h; y < canvas.height + h; y += h) {
        for (let x = -size; x < canvas.width + size * 2; x += size * 3) {
          // Hexagon coordinates
          ctx.beginPath();
          for (let side = 0; side < 6; side++) {
            const angle = (side * Math.PI) / 3;
            const hx = x + Math.cos(angle) * size + offsetX * 0.2;
            const hy = y + Math.sin(angle) * size + offsetY * 0.2;
            if (side === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.stroke();

          // Second hexagon offset for honeycomb mesh
          ctx.beginPath();
          for (let side = 0; side < 6; side++) {
            const angle = (side * Math.PI) / 3;
            const hx = x + size * 1.5 + Math.cos(angle) * size + offsetX * 0.2;
            const hy = y + h / 2 + Math.sin(angle) * size + offsetY * 0.2;
            if (side === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    };

    // Animation loop
    let animFrame: number;
    const tick = () => {
      // Lerp mouse
      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * 0.08;
      m.y += (m.targetY - m.y) * 0.08;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw light rays and subtle ambient fog gradient
      const ambientGlow = ctx.createRadialGradient(
        canvas.width / 2 + m.x * 2,
        canvas.height / 2 + m.y * 2,
        100,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width
      );
      ambientGlow.addColorStop(0, "rgba(248, 246, 240, 0.4)");
      ambientGlow.addColorStop(1, "rgba(252, 251, 249, 1)");
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Hexagon Grid
      drawHexagonGrid(ctx, m.x, m.y);

      // Draw and update particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Boundary wrap
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        // Shift drawing slightly based on mouse for parallax
        ctx.arc(p.x + m.x * 0.5, p.y + m.y * 0.5, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(13, 75, 47, ${p.opacity})`;
        ctx.shadowBlur = p.radius * 2;
        ctx.shadowColor = "rgba(5, 150, 105, 0.3)";
        ctx.fill();
      });

      // Draw and update Molecules
      molecules.forEach((mol) => {
        mol.x += mol.speedX;
        mol.y += mol.speedY;
        mol.angle += mol.rotSpeed;

        // Wrap edges
        if (mol.x < -100) mol.x = canvas.width + 100;
        if (mol.x > canvas.width + 100) mol.x = -100;
        if (mol.y < -100) mol.y = canvas.height + 100;
        if (mol.y > canvas.height + 100) mol.y = -100;

        const molX = mol.x + m.x * mol.parallaxFactor;
        const molY = mol.y + m.y * mol.parallaxFactor;

        // Draw connections
        ctx.strokeStyle = "rgba(5, 150, 105, 0.08)";
        ctx.lineWidth = 1;
        ctx.beginPath();

        for (let i = 0; i < mol.nodes.length; i++) {
          const cos = Math.cos(mol.angle);
          const sin = Math.sin(mol.angle);

          const nx = molX + (mol.nodes[i].relX * cos - mol.nodes[i].relY * sin);
          const ny = molY + (mol.nodes[i].relX * sin + mol.nodes[i].relY * cos);

          // Connect to center node
          ctx.moveTo(molX, molY);
          ctx.lineTo(nx, ny);

          // Draw node circles
          ctx.save();
          ctx.beginPath();
          ctx.arc(nx, ny, mol.nodes[i].radius, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(5, 150, 105, 0.15)";
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(5, 150, 105, 0.2)";
          ctx.fill();
          ctx.restore();
        }
        ctx.stroke();

        // Draw center node
        ctx.beginPath();
        ctx.arc(molX, molY, 5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(13, 75, 47, 0.25)";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(13, 75, 47, 0.4)";
        ctx.fill();
      });

      animFrame = requestAnimationFrame(tick);
    };

    animFrame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
}
