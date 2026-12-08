"use client";
import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  hue: number;
};

const HomeImgCarousel = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let pts: Particle[] = [];
    let animationId = 0;
    let running = true;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const init = () => {
      pts = [];
      const n = Math.floor((W * H) / 15000);
      for (let i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.8 + 0.4,
          a: Math.random() * 0.5 + 0.08,
          hue: 190 + Math.random() * 25,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(14,165,233,${0.12 * (1 - d / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of pts) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `hsla(${p.hue},90%,70%,${p.a})`);
        g.addColorStop(1, `hsla(${p.hue},90%,70%,0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},90%,80%,${Math.min(p.a * 1.5, 1)})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
      }
    };

    const frame = () => {
      if (!running) return;
      draw();
      animationId = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(animationId);
      running = true;
      animationId = requestAnimationFrame(frame);
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(animationId);
      } else {
        start();
      }
    };

    resize();
    start();
    // ResizeObserver also fires once layout is ready (handles 0-size at mount)
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    // Sparks (Web Animations API - no CSS dependency)
    const createSpark = () => {
      const host = sparksRef.current;
      if (!host || document.hidden) return;

      const el = document.createElement("div");
      const size = Math.random() * 4 + 2;
      const rise = host.offsetHeight * (0.6 + Math.random() * 0.4);
      const drift = (Math.random() - 0.5) * 80;

      el.style.position = "absolute";
      el.style.borderRadius = "9999px";
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.left = Math.random() * 100 + "%";
      el.style.bottom = "0px";
      el.style.background =
        Math.random() > 0.7 ? "rgba(251,191,36,0.75)" : "rgba(56,189,248,0.8)";
      el.style.boxShadow = "0 0 8px 2px rgba(56,189,248,0.35)";
      host.appendChild(el);

      const anim = el.animate(
        [
          { transform: "translate(0,0)", opacity: 0 },
          { opacity: 1, offset: 0.15 },
          { opacity: 0.8, offset: 0.7 },
          { transform: `translate(${drift}px,-${rise}px)`, opacity: 0 },
        ],
        {
          duration: 6000 + Math.random() * 4000,
          easing: "ease-out",
          fill: "forwards",
        }
      );
      anim.onfinish = () => el.remove();
    };

    const sparkInterval = setInterval(createSpark, 400);

    return () => {
      running = false;
      cancelAnimationFrame(animationId);
      clearTimeout(resizeTimer);
      clearInterval(sparkInterval);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (sparksRef.current) sparksRef.current.innerHTML = "";
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#0C1A2E]">
      <style>{`
        @keyframes hic-aurora {
          0%   { transform: translate3d(0,0,0) scale(1); }
          50%  { transform: translate3d(8vw,6vh,0) scale(1.15); }
          100% { transform: translate3d(0,0,0) scale(1); }
        }
        @keyframes hic-aurora-slow {
          0%   { transform: translate3d(0,0,0) scale(1.1); }
          50%  { transform: translate3d(-10vw,8vh,0) scale(0.95); }
          100% { transform: translate3d(0,0,0) scale(1.1); }
        }
        @keyframes hic-wave-left {
          from { transform: translate3d(0,0,0); }
          to   { transform: translate3d(-50%,0,0); }
        }
        @keyframes hic-wave-right {
          from { transform: translate3d(-50%,0,0); }
          to   { transform: translate3d(0,0,0); }
        }
        @keyframes hic-bob {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(10px); }
        }
        .hic-aurora      { animation: hic-aurora 14s ease-in-out infinite; will-change: transform; }
        .hic-aurora-slow { animation: hic-aurora-slow 20s ease-in-out infinite; will-change: transform; }
        .hic-wave-wrap   { position:absolute; left:0; width:100%; bottom:0; }
        .hic-wave-wrap.back  { height:100%; animation: hic-bob 7s ease-in-out infinite; }
        .hic-wave-wrap.front { height:85%;  animation: hic-bob 5s ease-in-out infinite reverse; }
        .hic-wave {
          position:absolute; bottom:0; left:0; width:200%; height:100%;
          will-change: transform;
        }
        .hic-wave svg { display:block; width:100%; height:100%; }
        .hic-wave.back  { animation: hic-wave-right 26s linear infinite; }
        .hic-wave.front { animation: hic-wave-left 18s linear infinite; }
      `}</style>

      {/* Aurora Layers */}
      <div className="absolute inset-0">
        <div className="hic-aurora absolute w-[70vw] h-[70vw] -top-[20%] -left-[10%] rounded-full blur-[80px] bg-[radial-gradient(ellipse,rgba(14,165,233,0.28),transparent_70%)]" />
        <div className="hic-aurora-slow absolute w-[60vw] h-[60vw] top-[10%] -right-[20%] rounded-full blur-[80px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.18),transparent_70%)]" />
      </div>

      {/* Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Sparks */}
      <div ref={sparksRef} className="absolute inset-0 pointer-events-none" />

      {/* Waves (seamless loop: path repeats every 1440 units) */}
      <div className="absolute bottom-0 left-0 w-full h-[265px] overflow-hidden pointer-events-none">
        <div className="hic-wave-wrap back">
          <div className="hic-wave back">
            <svg viewBox="0 0 2880 320" preserveAspectRatio="none">
              <path
                fill="#163f59"
                d="M0,190 C240,120 480,120 720,190 C960,260 1200,260 1440,190 C1680,120 1920,120 2160,190 C2400,260 2640,260 2880,190 L2880,320 L0,320 Z"
              />
            </svg>
          </div>
        </div>

        <div className="hic-wave-wrap front">
          <div className="hic-wave front">
            <svg viewBox="0 0 2880 320" preserveAspectRatio="none">
              <path
                fill="#1e5676"
                d="M0,200 C240,260 480,260 720,200 C960,140 1200,140 1440,200 C1680,260 1920,260 2160,200 C2400,140 2640,140 2880,200 L2880,320 L0,320 Z"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeImgCarousel;