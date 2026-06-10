import ShootingStars from "./ShootingStars";

/**
 * Global atmosphere layer: a deep navy mesh, slowly drifting brand-coloured
 * glow orbs, a parallax starfield with realistic shooting stars (fits the
 * Cosmic Museum theme) and a fine film grain. Fixed behind all content; purely
 * decorative. Drift/twinkle are CSS animations and the meteors honour
 * `prefers-reduced-motion`, so everything calms for those users.
 */
export default function Ambient() {
  return (
    <div
      aria-hidden="true"
      className="grain pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-grad-navy"
    >
      {/* drifting glow orbs — lighter blur on phones for paint performance */}
      <div className="absolute -top-40 -right-32 h-[42rem] w-[42rem] animate-drift rounded-full bg-cyan/12 blur-[70px] sm:blur-[120px]" />
      <div
        className="absolute top-1/3 -left-40 h-[36rem] w-[36rem] animate-drift rounded-full bg-teal/10 blur-[70px] sm:blur-[120px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute -bottom-48 left-1/3 h-[34rem] w-[34rem] animate-drift rounded-full bg-orange/[0.06] blur-[80px] sm:blur-[130px]"
        style={{ animationDelay: "-11s" }}
      />

      {/* starfield */}
      <div className="absolute inset-0">
        {STARS.map((s, i) => (
          <span
            key={i}
            className={`absolute rounded-full bg-white ${
              s.twinkle ? "animate-pulse-glow" : ""
            }`}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.r,
              height: s.r,
              opacity: s.o,
              animationDelay: s.twinkle ? `${(i % 5) * 0.7}s` : undefined,
            }}
          />
        ))}
      </div>

      {/* realistic shooting stars (canvas; idle-efficient, reduced-motion aware) */}
      <ShootingStars />

      {/* vignette to deepen the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_55%,rgba(6,5,26,0.7)_100%)]" />
    </div>
  );
}

// Deterministic pseudo-random scatter (no Math.random — stable across renders).
const STARS = Array.from({ length: 46 }, (_, i) => {
  const x = (i * 97.13) % 100;
  const y = (i * 53.71) % 100;
  const seed = (i * 7) % 11;
  return {
    x,
    y,
    r: seed > 8 ? 2.2 : seed > 5 ? 1.6 : 1,
    o: 0.25 + (seed % 6) * 0.1,
    twinkle: seed % 4 === 0,
  };
});
