"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const leftWingRef = useRef<HTMLSpanElement>(null);
  const rightWingRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const leftWing = leftWingRef.current;
    const rightWing = rightWingRef.current;
    const canvas = canvasRef.current;

    if (!cursor || !leftWing || !rightWing || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas sizes
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // GSAP quickTo tracking for ultra-smooth movement
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.12, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.12, ease: "power3.out" });

    let mouse = { x: 0, y: 0 };
    let lastPos = { x: 0, y: 0 };
    let flapPhase = 0;
    let idleTime = 0;
    let isHovering = false;
    let trailHistory: any[] = [];

    // Track mouse position
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);

    // Hover detection for interactive items
    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "a, button, input, select, textarea, [role='button'], .btn-hover-effect"
      );
      if (target) {
        cursor.classList.add("cursor-wings--glow");
        isHovering = true;
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "a, button, input, select, textarea, [role='button'], .btn-hover-effect"
      );
      if (target) {
        cursor.classList.remove("cursor-wings--glow");
        isHovering = false;
      }
    };

    const onMouseDown = () => cursor.classList.add("cursor-wings--active");
    const onMouseUp = () => cursor.classList.remove("cursor-wings--active");

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    // Animation Loop
    let animFrame: number;
    
    const tick = (time: number) => {
      const dx = mouse.x - lastPos.x;
      const dy = mouse.y - lastPos.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      let flapAngle = 0;

      if (speed > 0.5) {
        idleTime = 0;
        const flapSpeed = isHovering ? 0.08 : 0.04;
        flapPhase += speed * 0.002 + flapSpeed;
        flapAngle = Math.sin(flapPhase) * 35; // 35 degrees max amplitude
      } else {
        idleTime += 1;
        // Breathing animation
        const breathScale = 1 + Math.sin(time * 0.002) * 0.02;
        gsap.set(cursor, { scale: breathScale });

        // Gentle flap every few seconds
        const flapCycle = idleTime % 400;
        if (flapCycle > 360) {
          flapAngle = Math.sin((flapCycle - 360) * 0.08) * 15;
        } else {
          flapAngle = 0;
          flapPhase = 0;
        }
      }

      // Slight rotation based on movement direction
      let rotateOffset = dy * 0.2;
      rotateOffset = Math.max(-10, Math.min(10, rotateOffset));

      // Apply wing rotation
      gsap.set(leftWing, {
        rotation: -flapAngle + rotateOffset,
        transformOrigin: "right center",
      });
      gsap.set(rightWing, {
        rotation: flapAngle - rotateOffset,
        transformOrigin: "left center",
      });

      lastPos.x += (mouse.x - lastPos.x) * 0.15;
      lastPos.y += (mouse.y - lastPos.y) * 0.15;

      // Draw Sparkle Trails
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (speed > 1 && Math.random() > 0.4) {
        const spawnCount = Math.random() > 0.8 ? 2 : 1;
        for (let j = 0; j < spawnCount; j++) {
          const offsetX = (Math.random() - 0.5) * 20;
          const offsetY = (Math.random() - 0.5) * 20;
          
          // Medical colors: emerald, light green, silver, white
          const colors = [
            "rgba(5, 150, 105, OPACITY)", // Emerald
            "rgba(52, 211, 153, OPACITY)", // Light green
            "rgba(13, 75, 47, OPACITY)",   // Primary green
            "rgba(243, 244, 246, OPACITY)" // Silver-white
          ];
          const colorTemplate = colors[Math.floor(Math.random() * colors.length)];

          trailHistory.push({
            x: mouse.x + offsetX,
            y: mouse.y + offsetY,
            age: 0,
            life: Math.random() * 30 + 30, // 30 to 60 frames
            size: Math.random() * 2.5 + 1.5,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.06,
            color: colorTemplate
          });
        }
      }

      // Render sparkles
      for (let i = 0; i < trailHistory.length; i++) {
        const p = trailHistory[i];
        p.age += 1;
        p.rotation += p.rotationSpeed;

        let opacity = 0;
        const progress = p.age / p.life;

        if (progress < 0.2) {
          opacity = progress / 0.2;
        } else if (progress < 1) {
          opacity = 1 - (progress - 0.2) / 0.8;
        }
        
        // Sparkle pulsing
        opacity = opacity * (0.4 + 0.6 * Math.sin(p.age * 0.4));

        if (opacity <= 0) continue;

        const drawColor = p.color.replace("OPACITY", opacity.toFixed(2));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        ctx.beginPath();
        const r1 = p.size;
        const r2 = p.size * 0.25;
        const spikes = 4;

        for (let s = 0; s < spikes * 2; s++) {
          const radius = s % 2 === 0 ? r1 : r2;
          const angle = (Math.PI / spikes) * s;
          if (s === 0) ctx.moveTo(radius * Math.cos(angle), radius * Math.sin(angle));
          else ctx.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
        }

        ctx.closePath();
        ctx.shadowBlur = p.size * 1.5;
        ctx.shadowColor = drawColor;
        ctx.fillStyle = drawColor;
        ctx.fill();
        ctx.restore();
      }

      trailHistory = trailHistory.filter((p) => p.age < p.life);
      animFrame = requestAnimationFrame(tick);
    };

    animFrame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <>
      <div className="cursor-wings hidden md:flex" ref={cursorRef}>
        <span className="cursor-wing cursor-wing--left" ref={leftWingRef}></span>
        <span className="cursor-wing cursor-wing--right" ref={rightWingRef}></span>
      </div>
      <canvas className="cursor-trails hidden md:block" ref={canvasRef} />
    </>
  );
}
