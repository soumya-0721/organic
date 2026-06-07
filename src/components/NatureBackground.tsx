"use client";

import { useEffect, useRef } from "react";

interface Leaf {
  el: HTMLDivElement;
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
}

interface Pollen {
  el: HTMLDivElement;
  x: number;
  y: number;
  speed: number;
  drift: number;
  phase: number;
}

interface SunRay {
  el: HTMLDivElement;
  x: number;
  speed: number;
  opacity: number;
}

export default function NatureBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1024;
    const leafCount = isMobile ? 5 : isTablet ? 8 : 12;
    const pollenCount = isMobile ? 12 : isTablet ? 20 : 30;
    const rayCount = isMobile ? 2 : isTablet ? 3 : 5;

    const leaves: Leaf[] = [];
    const pollenParticles: Pollen[] = [];
    const sunRays: SunRay[] = [];

    const leafPaths = [
      // Classic leaf
      "M12 2C9.5 8 4 12 4 16c0 3.3 2.7 6 6 6 2 0 3.8-1 5-2.5C16.2 21 18 22 20 22c3.3 0 6-2.7 6-6 0-4-5.5-8-8-14h-6z",
      // Slim leaf
      "M12 2C10 7 5 11 5 15c0 2.8 2.2 5 5 5 1.5 0 2.8-.7 4-2 1.2 1.3 2.5 2 4 2 2.8 0 5-2.2 5-5 0-4-5-8-7-13h-6z",
      // Rounded leaf
      "M12 3C10 8 6 12 6 16c0 2.5 2 4.5 4.5 4.5 1.2 0 2.3-.5 3.5-1.5 1.2 1 2.3 1.5 3.5 1.5 2.5 0 4.5-2 4.5-4.5 0-4-4-8-6-13h-6z",
      // Fern-like frond
      "M12 2C8 7 3 10 3 14c0 2.2 1.8 4 4 4 1.2 0 2.3-.5 3-1.5C10.7 18 12 19 14 19c2.5 0 5-1.5 7-4 1-1.3 2-2.5 2-4 0-4-4-7-7-11l-4 2z",
      // Maple-inspired
      "M12 1l-3 5-5 1 3 4-2 5 5-1 2 5 2-5 5 1-2-5 3-4-5-1-3-5z",
      // Tear-drop leaf
      "M12 2C8 6 5 10 5 15c0 3.3 2.7 6 6 6 1 0 1.5-.2 2-.8.5.6 1 .8 2 .8 3.3 0 6-2.7 6-6 0-5-3-9-7-13h-2z",
    ];

    const leafColors = [
      "rgba(165, 214, 167, 0.22)", // #A5D6A7 light green
      "rgba(200, 230, 201, 0.18)", // #C8E6C9 soft sage
      "rgba(185, 226, 187, 0.20)", // pale light green
      "rgba(146, 210, 145, 0.16)", // spring green
      "rgba(162, 200, 155, 0.19)", // matcha green
      "rgba(209, 231, 195, 0.15)", // soft pale sage
    ];

    // Create leaves
    for (let i = 0; i < leafCount; i++) {
      const el = document.createElement("div");
      const path = leafPaths[Math.floor(Math.random() * leafPaths.length)];
      const color = leafColors[Math.floor(Math.random() * leafColors.length)];
      const size = isMobile ? 28 + Math.random() * 36 : 48 + Math.random() * 52;
      el.innerHTML = `<svg viewBox="0 0 24 24" fill="${color}" width="${size}" height="${size}" style="filter:drop-shadow(0 0 8px rgba(165,214,167,0.25));"><path d="${path}"/></svg>`;
      el.style.cssText = "position:fixed;pointer-events:none;z-index:0;will-change:transform;";
      container.appendChild(el);
      leaves.push({
        el, x: Math.random() * 100, y: -10 - Math.random() * 20,
        speedX: -0.03 + Math.random() * 0.06, speedY: 0.03 + Math.random() * 0.06,
        rotation: Math.random() * 360, rotationSpeed: -0.5 + Math.random() * 1.0,
      });
    }

    // Create pollen
    for (let i = 0; i < pollenCount; i++) {
      const el = document.createElement("div");
      const pSize = 1.5 + Math.random() * 3;
      el.style.cssText = `position:fixed;pointer-events:none;z-index:0;width:${pSize}px;height:${pSize}px;border-radius:50%;background:rgba(197,165,90,${0.02 + Math.random() * 0.04});will-change:transform;`;
      container.appendChild(el);
      pollenParticles.push({
        el, x: Math.random() * 100, y: Math.random() * 100,
        speed: 0.01 + Math.random() * 0.02, drift: Math.random() * 2 - 1,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Create sun rays
    for (let i = 0; i < rayCount; i++) {
      const el = document.createElement("div");
      const height = 30 + Math.random() * 50;
      const rayX = 5 + Math.random() * 90;
      el.style.cssText = `
        position:fixed;pointer-events:none;z-index:0;bottom:0;
        width:${60 + Math.random() * 120}px;height:${height}vh;
        left:${rayX}%;
        background:linear-gradient(180deg,rgba(255,220,150,0.015) 0%,rgba(255,200,120,0.005) 50%,transparent 100%);
        transform-origin:bottom center;will-change:transform,opacity;border-radius:50%;
      `;
      container.appendChild(el);
      sunRays.push({ el, x: rayX, speed: 0.05 + Math.random() * 0.1, opacity: 0.15 + Math.random() * 0.2 });
    }

    // Mouse tracking for subtle leaf parallax
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
    };
    if (!isMobile) window.addEventListener("mousemove", handleMouse, { passive: true });

    // Visibility API to pause when tab hidden
    let lastTime = performance.now();
    let hidden = false;
    const handleVisibility = () => {
      hidden = document.hidden;
      if (!hidden) lastTime = performance.now();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const animate = (time: number) => {
      if (hidden) {
        animFrameRef.current = requestAnimationFrame(animate);
        return;
      }
      const dt = Math.min((time - lastTime) / 16, 3);
      lastTime = time;

      const mx = (mouseRef.current.x - 0.5) * 0.5;
      const my = (mouseRef.current.y - 0.5) * 0.5;

      for (const leaf of leaves) {
        leaf.x += leaf.speedX * dt;
        leaf.y += leaf.speedY * dt;
        leaf.rotation += leaf.rotationSpeed * dt;
        if (leaf.y > 110) { leaf.y = -10 - Math.random() * 20; leaf.x = Math.random() * 100; leaf.speedX = -0.02 + Math.random() * 0.04; leaf.speedY = 0.02 + Math.random() * 0.04; }
        if (leaf.x < -10) leaf.x = 110;
        if (leaf.x > 110) leaf.x = -10;
        leaf.el.style.transform = `translate(calc(${leaf.x}vw + ${mx * 2}px), calc(${leaf.y}vh + ${my * 2}px)) rotate(${leaf.rotation}deg)`;
      }

      for (const p of pollenParticles) {
        p.y -= p.speed * dt;
        p.x += Math.sin(p.y * 0.1 + p.phase) * 0.02 * p.drift * dt;
        if (p.y < -5) { p.y = 105; p.x = Math.random() * 100; }
        p.el.style.transform = `translate(${p.x}vw, ${p.y}vh)`;
      }

      for (const ray of sunRays) {
        const pulse = 0.7 + 0.3 * Math.sin(time * 0.001 * ray.speed + ray.x);
        const drift = Math.sin(time * 0.0003 + ray.x * 2) * 3;
        ray.el.style.opacity = `${pulse * ray.opacity}`;
        ray.el.style.transform = `translateX(${drift + mx * 5}px)`;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      document.removeEventListener("mousemove", handleMouse);
      document.removeEventListener("visibilitychange", handleVisibility);
      container.innerHTML = "";
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
