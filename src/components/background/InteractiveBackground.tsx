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
 *  - `network`: emerald/cyan constellation nodes & graph edges reacting to pointer
 *  - `grid`: interactive tech dot/line grid with gentle warp around pointer
 *  - `off`: renders nothing (zero DOM & CPU cost)
 *
 * Independent toggles:
 *  - `backgroundGlow`: toggle soft radial glow under pointer
 *  - `backgroundScrollsWithPage`: scroll grid / constellation web seamlessly with window scroll
 */
export function InteractiveBackground() {
  const { flags } = useFeatureFlags();
  const mode = flags.backgroundMode;
  const glowEnabled = flags.backgroundGlow;
  const scrollsWithPage = flags.backgroundScrollsWithPage;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (mode === "off") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Force-disable pointer hover glow & mouse tracking on touch-only mobile devices to save GPU/battery
    const isTouchOnly =
      window.matchMedia("(hover: none)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    const effectiveGlow = glowEnabled && !isTouchOnly;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isTouchOnly ? 1.5 : 2);
    let lastScrollY = window.scrollY;
    let lastFrameTime = 0;
    const minFrameMs = isTouchOnly ? 33 : 0; // ~30fps on mobile touch devices for battery efficiency

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      tx: width * 0.5,
      ty: height * 0.35,
      active: false,
    };

    let particles: Particle[] = [];

    function spawnParticle(yPos?: number): Particle {
      return {
        x: Math.random() * width,
        y: yPos ?? Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 1.1,
      };
    }

    function initParticles() {
      const targetCount = isTouchOnly
        ? 28
        : Math.min(72, Math.max(38, Math.floor((width * height) / 25000)));
      particles = Array.from({ length: targetCount }, () => spawnParticle());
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

    if (!isTouchOnly) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;

    const drawNetwork = (deltaScroll: number) => {
      ctx.clearRect(0, 0, width, height);

      const linkRadius = 155;
      const mouseRadius = 210;

      // Handle instant large jump (e.g. clicking an anchor link) cleanly
      if (scrollsWithPage && Math.abs(deltaScroll) > height * 0.9) {
        initParticles();
        deltaScroll = 0;
      }

      if (effectiveGlow && pointer.active) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        grad.addColorStop(0, "rgba(46, 168, 95, 0.11)");
        grad.addColorStop(0.5, "rgba(56, 189, 248, 0.04)");
        grad.addColorStop(1, "rgba(3, 12, 36, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const margin = 44;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (scrollsWithPage && deltaScroll !== 0) {
          p.y -= deltaScroll;
          if (p.y < -margin) {
            // Scrolled off top -> spawn fresh random node entering from bottom
            p.x = Math.random() * width;
            p.y = height + Math.random() * margin;
            p.vx = (Math.random() - 0.5) * 0.35;
            p.vy = (Math.random() - 0.5) * 0.35;
          } else if (p.y > height + margin) {
            // Scrolled off bottom -> spawn fresh random node entering from top
            p.x = Math.random() * width;
            p.y = -Math.random() * margin;
            p.vx = (Math.random() - 0.5) * 0.35;
            p.vy = (Math.random() - 0.5) * 0.35;
          }
        }

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (!scrollsWithPage && (p.y < 0 || p.y > height)) {
            p.vy *= -1;
          }
        }

        const dxM = pointer.x - p.x;
        const dyM = pointer.y - p.y;
        const distM = Math.hypot(dxM, dyM);
        const proximity = pointer.active && distM < mouseRadius ? 1 - distM / mouseRadius : 0;

        if (proximity > 0 && !prefersReducedMotion) {
          p.x += dxM * 0.0025 * proximity;
          p.y += dyM * 0.0025 * proximity;
        }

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

        if (proximity > 0) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${proximity * 0.34})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + proximity * 1.3, 0, Math.PI * 2);
        ctx.fillStyle =
          proximity > 0.15
            ? `rgba(74, 222, 128, ${0.4 + proximity * 0.55})`
            : "rgba(148, 197, 255, 0.32)";
        ctx.fill();
      }
    };

    const drawGrid = (scrollY: number) => {
      ctx.clearRect(0, 0, width, height);

      const spacing = isTouchOnly ? 56 : 48;
      const influence = 210;
      const offsetY = scrollsWithPage ? -(((scrollY % spacing) + spacing) % spacing) : 0;

      if (effectiveGlow && pointer.active) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 320);
        grad.addColorStop(0, "rgba(46, 168, 95, 0.13)");
        grad.addColorStop(0.55, "rgba(56, 189, 248, 0.05)");
        grad.addColorStop(1, "rgba(3, 12, 36, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.strokeStyle = "rgba(148, 163, 184, 0.055)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += spacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y <= height + spacing; y += spacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      for (let x = 0; x <= width; x += spacing) {
        for (let y = offsetY; y <= height + spacing; y += spacing) {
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

    const renderLoop = (now: number) => {
      if (!document.hidden && (minFrameMs === 0 || now - lastFrameTime >= minFrameMs)) {
        lastFrameTime = now;
        const currentScrollY = window.scrollY;
        const deltaScroll = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;

        if (!isTouchOnly) {
          pointer.x += (pointer.tx - pointer.x) * 0.12;
          pointer.y += (pointer.ty - pointer.y) * 0.12;
        }

        if (mode === "network") drawNetwork(deltaScroll);
        else drawGrid(currentScrollY);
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
  }, [mode, glowEnabled, scrollsWithPage]);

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
