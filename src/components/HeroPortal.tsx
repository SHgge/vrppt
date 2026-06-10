/* Sketchfab "Meta Quest 3s" by Noware. Өөр загвар тавихдаа MODEL_ID-г л солино. */
const MODEL_ID = "35ab1560f62c4f0785f1fcbd5211b5d5";
const MODEL_TITLE = "Meta Quest 3s";
const EMBED_SRC = `https://sketchfab.com/models/${MODEL_ID}/embed?ui_theme=dark&dnt=1`;

/**
 * Hero 3D viewer — the interactive Sketchfab "Meta Quest 3s" model shown
 * directly. Sketchfab serves its own poster + play, so the heavy viewer only
 * fully spins up on interaction. No three.js ships from our side.
 */
export default function HeroPortal() {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-line/10 bg-base/60 shadow-elev-3">
        <iframe
          title={MODEL_TITLE}
          src={EMBED_SRC}
          className="absolute inset-0 h-full w-full"
          style={{ border: 0 }}
          allow="autoplay; fullscreen; xr-spatial-tracking; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Sketchfab attribution (embed лицензийн дагуу заавал) */}
      <p className="mt-3 text-center text-[11px] leading-relaxed text-fg/40">
        <a
          href={`https://sketchfab.com/3d-models/meta-quest-3s-${MODEL_ID}`}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="font-medium text-fg/60 hover:text-cyan"
        >
          {MODEL_TITLE}
        </a>{" "}
        загвар — бүтээсэн{" "}
        <a
          href="https://sketchfab.com/noha.3d"
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="font-medium text-fg/60 hover:text-cyan"
        >
          Noware
        </a>{" "}
        ·{" "}
        <a
          href="https://sketchfab.com"
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="hover:text-cyan"
        >
          Sketchfab
        </a>
      </p>
    </div>
  );
}
