import React, { useEffect, useRef } from "react";

export default function ContainerBackground() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    function resizeToParent() {
      const parent = canvas!.parentElement as HTMLElement | null;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas!.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas!.height = Math.max(1, Math.floor(rect.height * ratio));
      canvas!.style.width = `${rect.width}px`;
      canvas!.style.height = `${rect.height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    resizeToParent();
    const ro = new ResizeObserver(resizeToParent);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let t = 0;
    let raf = 0;
    function draw() {
      const w = canvas!.width;
      const h = canvas!.height;
      ctx.clearRect(0, 0, w, h);
      // subtle gradient
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "rgba(255,255,255,0.02)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // moving orbs
      for (let i = 0; i < 6; i++) {
        const angle = t * 0.002 + i * 1.2;
        const x = w * 0.5 + Math.cos(angle) * (80 + i * 30);
        const y = h * 0.4 + Math.sin(angle) * (30 + i * 10);
        const r = 6 + (i % 3) * 3;
        ctx.beginPath();
        ctx.fillStyle = `rgba(120,100,255,${0.12 + i * 0.05})`;
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      t++;
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="container-bg-canvas"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
