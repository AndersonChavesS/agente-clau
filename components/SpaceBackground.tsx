import React, { useEffect, useRef } from "react";

type Planet = {
  radius: number;
  orbitRadius: number;
  angle: number;
  speed: number;
  color: string;
};

export default function SpaceBackground() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas!.width = w;
    canvas!.height = h;

    const stars = Array.from({ length: 200 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));

    const planets: Planet[] = [
      {
        radius: 12,
        orbitRadius: 120,
        angle: 0,
        speed: 0.008,
        color: "#7f6946ff",
      },
      { radius: 8, orbitRadius: 200, angle: 1, speed: 0.006, color: "#60a5fa" },
      { radius: 6, orbitRadius: 300, angle: 2, speed: 0.004, color: "#a78bfa" },
    ];

    let raf = 0;

    function onResize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w;
      canvas!.height = h;
    }
    window.addEventListener("resize", onResize);

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // background subtle gradient
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#071029");
      g.addColorStop(1, "#0b1220");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // stars (move slightly)
      ctx.fillStyle = "rgba(239, 229, 193, 0.9)";
      for (const s of stars) {
        // update position
        s.x += s.vx;
        s.y += s.vy;
        // wrap around
        if (s.x < -2) s.x = w + 2;
        if (s.x > w + 2) s.x = -2;
        if (s.y < -2) s.y = h + 2;
        if (s.y > h + 2) s.y = -2;

        ctx.globalAlpha = 0.7 + Math.random() * 0.3;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const cx = w / 2;
      const cy = h / 2 - 40;

      // draw orbital lines only (no planets or sun)
      for (const p of planets) {
        // orbit
        ctx.beginPath();
        ctx.strokeStyle = "rgba(255,255,255,0.03)";
        ctx.lineWidth = 1;
        ctx.arc(cx, cy, p.orbitRadius, 0, Math.PI * 2);
        ctx.stroke();
        // advance angle so orbits remain dynamic if needed
        p.angle += p.speed;
      }

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
