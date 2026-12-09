"use client";
import { useEffect } from "react";

// Page-wide motion, kept quiet: data-reveal fades tiles in on scroll and data-count
// counts numbers up once. Both stand still under prefers-reduced-motion.

function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = (el.dataset.count.split(".")[1] || "").length;
  const start = performance.now(), ms = 1000;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / ms), eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  // If frames stall (background tab, power saving), still land on the real number
  setTimeout(() => { el.textContent = el.dataset.count; }, ms + 400);
}

export default function Effects() {
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll("[data-reveal], [data-count]");
    // Observers report every target once right after observe(); if that never comes, show everything
    let heard = false;
    const fallback = setTimeout(() => { if (!heard) targets.forEach((el) => { el.dataset.shown = ""; }); }, 1500);
    const io = new IntersectionObserver((entries) => {
      heard = true;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.dataset.shown = "";
        if (e.target.dataset.count && !still) countUp(e.target);
      }
    }, { threshold: 0.15 });
    targets.forEach((el) => io.observe(el));
    return () => { clearTimeout(fallback); io.disconnect(); };
  }, []);
  return null;
}
