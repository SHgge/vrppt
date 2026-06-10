import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/capability";

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  max: number;
  bright: number;
  width: number;
  head: number;
};

/**
 * Realistic shooting stars on a transparent canvas behind the page. Meteors
 * spawn at random intervals, angles, speeds and lengths, each a bright glowing
 * head trailing a tapering streak. The rAF loop only runs while meteors are
 * alive (idle between bursts → near-zero cost), pauses on a hidden tab, and is
 * skipped entirely under prefers-reduced-motion.
 */
export default function ShootingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let W = 0;
    let H = 0;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let meteors: Meteor[] = [];
    let raf = 0;
    let last = 0;
    let spawnTimer = 0;
    let stopped = false;

    const make = (): Meteor => {
      const speed = rnd(520, 920); // a touch slower → on screen longer
      const angle = (rnd(20, 52) * Math.PI) / 180;
      const dir = Math.random() < 0.5 ? 1 : -1; // travels down-right or down-left
      const big = Math.random() < 0.18; // occasional brighter "fireball"
      return {
        x: dir === 1 ? rnd(-0.15, 0.75) * W : rnd(0.25, 1.15) * W,
        y: rnd(-0.05, 0.5) * H,
        vx: dir * Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: big ? rnd(260, 390) : rnd(150, 270),
        life: 0,
        max: rnd(0.9, 1.5),
        bright: big ? 1 : rnd(0.65, 1),
        width: big ? rnd(2.2, 3) : rnd(1.3, 2.1),
        head: big ? rnd(2.4, 3.2) : rnd(1.5, 2.3),
      };
    };

    const draw = (m: Meteor) => {
      const sp = Math.hypot(m.vx, m.vy) || 1;
      const tailX = m.x - (m.vx / sp) * m.len;
      const tailY = m.y - (m.vy / sp) * m.len;

      // Fade in at birth, fade out near the end of life.
      const p = m.life / m.max;
      let a = m.bright;
      if (p < 0.18) a *= p / 0.18;
      else if (p > 0.68) a *= Math.max(0, (1 - p) / 0.32);
      if (a <= 0.01) return;

      const g = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      g.addColorStop(0, `rgba(228,243,255,${a})`);
      g.addColorStop(0.35, `rgba(125,205,255,${a * 0.45})`);
      g.addColorStop(1, "rgba(125,205,255,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = m.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      // Glowing head.
      ctx.save();
      ctx.shadowBlur = 14;
      ctx.shadowColor = `rgba(190,230,255,${a})`;
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.head, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, W, H);
      for (const m of meteors) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life += dt;
        draw(m);
      }
      meteors = meteors.filter(
        (m) => m.life < m.max && m.y < H + 60 && m.x > -380 && m.x < W + 380
      );
      if (meteors.length && !stopped) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, W, H);
      }
    };

    const spawn = () => {
      if (stopped) return;
      meteors.push(make());
      if (Math.random() < 0.32) meteors.push(make()); // occasional pair
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
      spawnTimer = window.setTimeout(spawn, rnd(1100, 2900));
    };
    spawnTimer = window.setTimeout(spawn, 500);

    const onVisibility = () => {
      if (document.hidden) {
        stopped = true;
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        clearTimeout(spawnTimer);
      } else if (stopped) {
        stopped = false;
        spawnTimer = window.setTimeout(spawn, rnd(600, 1800));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopped = true;
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      clearTimeout(spawnTimer);
      if (raf) cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, W, H);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
