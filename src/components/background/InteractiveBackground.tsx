"use client";

import React, { useEffect, useRef } from "react";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/**
 * Modular, 60fps Canvas background supporting:
 *  - `network`: subtle emerald/cyan constellation nodes & graph edges reacting to pointer
 *  - `grid`: interactive tech dot/line grid with smooth cursor glow & gentle warp
 *  - `off`: renders nothing (zero DOM & CPU cost)
 *
 * Automatically pauses on hidden tabs and respects `prefers-reduced-motion`.
 */
export function InteractiveBackground() {
  const { flags } = useFeatureFlags();
  const mode = flags.backgroundMode;
  const glowEnabled = flags.backgroundGlow;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (mode === "off") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchOnly = window.matchMedia("(pointer: coarse)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      tx: width * 0.5,
      ty: height * 0.35,
      active: false,
    };

    let particles: Particle[] = [];

    function initParticles() {
      const targetCount = isTouchOnly ? 26 : Math.min(68, Math.max(36, Math.floor((width * height) / 26000)));
      particles = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 1.1,
      }));
    }

    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (mode === "network") initParticles();
    }

    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;

    const drawNetwork = () => {
      ctx.clearRect(0, 0, width, height);

      const linkRadius = 155;
      const mouseRadius = 210;

      // Soft ambient glow following pointer (separately toggleable via `backgroundGlow`)
      if (glowEnabled && pointer.active) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        grad.addColorStop(0, "rgba(46, 168, 95, 0.11)");
        grad.addColorStop(0.5, "rgba(56, 189, 248, 0.04)");
        grad.addColorStop(1, "rgba(3, 12, 36, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        // Subtle attraction toward cursor
        const dxM = pointer.x - p.x;
        const dyM = pointer.y - p.y;
        const distM = Math.hypot(dxM, dyM);
        const proximity = pointer.active && distM < mouseRadius ? 1 - distM / mouseRadius : 0;

        if (proximity > 0 && !prefersReducedMotion) {
          p.x += dxM * 0.0025 * proximity;
          p.y += dyM * 0.0025 * proximity;
        }

        // Draw links between nearby particles (j > i avoids double work)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < linkRadius) {
            const baseAlpha = (1 - dist / linkRadius) * 0.16;
            const boost = proximity * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle =
              proximity > 0.25
                ? `rgba(74, 222, 128, ${Math.min(0.45, baseAlpha + boost)})`
                : `rgba(110, 175, 225, ${baseAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Link directly to cursor if close
        if (proximity > 0) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${proximity * 0.34})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + proximity * 1.3, 0, Math.PI * 2);
        ctx.fillStyle =
          proximity > 0.15
            ? `rgba(74, 222, 128, ${0.4 + proximity * 0.55})`
            : "rgba(148, 197, 255, 0.32)";
        ctx.fill();
      }
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, width, height);

      const spacing = isTouchOnly ? 56 : 48;
      const influence = 210;

      // Cursor radial illumination (separately toggleable via `backgroundGlow`)
      if (glowEnabled && pointer.active) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 320);
        grad.addColorStop(0, "rgba(46, 168, 95, 0.13)");
        grad.addColorStop(0.55, "rgba(56, 189, 248, 0.05)");
        grad.addColorStop(1, "rgba(3, 12, 36, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Faint base grid lines
      ctx.strokeStyle = "rgba(148, 163, 184, 0.055)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += spacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += spacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Interactive glowing intersections near cursor
      for (let x = 0; x <= width; x += spacing) {
        for (let y = 0; y <= height; y += spacing) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (pointer.active && dist < influence) {
            const strength = 1 - dist / influence;
            const warp = prefersReducedMotion ? 0 : strength * 6;
            const px = x + (dx / (dist || 1)) * warp;
            const py = y + (dy / (dist || 1)) * warp;

            ctx.beginPath();
            ctx.arc(px, py, 1.4 + strength * 2.1, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(74, 222, 128, ${0.18 + strength * 0.65})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(x, y, 1, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(148, 185, 235, 0.16)";
            ctx.fill();
          }
        }
      }
    };

    const renderLoop = () => {
      if (!document.hidden) {
        pointer.x += (pointer.tx - pointer.x) * 0.12;
        pointer.y += (pointer.ty - pointer.y) * 0.12;
        if (mode === "network") drawNetwork();
        else drawGrid();
      }
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [mode, glowEnabled]);

  if (mode === "off") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
