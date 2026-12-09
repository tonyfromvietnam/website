"use client";
import { useEffect, useRef } from "react";

// A fixed, faint field of dots behind the page. Static on purpose: texture, not a toy.
// Drawn at device pixel ratio so every dot is crisp.
const GAP = 26;

export default function DotGrid() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext("2d");
    const draw = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = innerWidth, h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const dot = getComputedStyle(document.documentElement).getPropertyValue("--dot").trim() || "255,255,255";
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgba(${dot},0.07)`;
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
      }
    };
    draw();
    addEventListener("resize", draw);
    addEventListener("themechange", draw);
    return () => { removeEventListener("resize", draw); removeEventListener("themechange", draw); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_50%_20%,#000_30%,transparent_80%)]" />;
}
