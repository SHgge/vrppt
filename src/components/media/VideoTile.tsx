import {
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, ExternalLink, Play, RotateCw, Video } from "lucide-react";
import { cldConfigured, cldSrc, cldVideo, cldVideoPoster } from "../../lib/cld";

// Code-split: the YouTube IFrame engine only loads when a YouTube video plays.
const YouTube = lazy(() => import("react-youtube"));
import type { VideoMedia } from "../../data/content";
import { clipReveal, noMotion } from "../../lib/motion";

const isValidYouTubeId = (id: string) => /^[A-Za-z0-9_-]{11}$/.test(id);

/** Player host. Switch to "https://www.youtube-nocookie.com" for privacy if
 *  your unlisted embeds are reliable there (nocookie has thrown Error 153 on
 *  some videos, so we default to the standard host for reliability). */
const YT_HOST = "https://www.youtube.com";

/** A silent hang / very slow load is treated as an error after this long. */
const LOAD_TIMEOUT_MS = 8000;

/* ── Shared pieces ──────────────────────────────────────────────────────── */

function Placeholder({ title, className }: { title: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reduce ? noMotion : clipReveal}
      role="img"
      aria-label={`${title} — видео удахгүй`}
      className={`flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-cyan/[0.07] text-mistdim ${className ?? ""}`}
    >
      <Video className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
      <span className="px-3 text-center text-xs font-medium">{title}</span>
    </motion.div>
  );
}

function Shell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reduce ? noMotion : clipReveal}
      className={`lumi-border relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-elev-2 ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

/** Resting facade: poster + brand play button + title. */
function PosterButton({
  posterUrl,
  title,
  onPlay,
  onPosterError,
  reduce,
}: {
  posterUrl: string;
  title: string;
  onPlay: () => void;
  onPosterError: () => void;
  reduce: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onPlay}
      aria-label={`${title} тоглуулах`}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group/play absolute inset-0 h-full w-full"
    >
      <img
        src={posterUrl}
        alt={title}
        loading="lazy"
        decoding="async"
        onError={onPosterError}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/play:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
      <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center">
        {!reduce && (
          <span className="absolute inset-0 animate-ping rounded-full bg-cyan/40" />
        )}
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-grad-brand text-navy-950 shadow-glow-cyan transition-transform duration-300 group-hover/play:scale-110">
          <Play className="h-7 w-7 translate-x-0.5 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 p-3 text-left text-sm font-semibold leading-snug text-white">
        {title}
      </span>
    </motion.button>
  );
}

/** Branded error card shown over the dimmed poster when YouTube can't play. */
function YouTubeFallback({
  title,
  youtubeId,
  onRetry,
  reduce,
}: {
  title: string;
  youtubeId: string;
  onRetry: () => void;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={reduce ? undefined : { opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/80 p-4 text-center backdrop-blur-sm"
    >
      <span className="grid h-12 w-12 place-items-center rounded-full bg-white/5 text-cyan-300 ring-1 ring-inset ring-white/10">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="max-w-xs text-sm font-medium text-white">
        Бичлэг ачаалахад асуудал гарлаа.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 rounded-full bg-grad-brand px-4 py-2 text-xs font-semibold text-navy-950 shadow-glow-cyan transition-transform duration-200 hover:scale-105"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          Дахин оролдох
        </button>
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} — YouTube дээр үзэх`}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-inset ring-white/15 backdrop-blur transition-colors hover:bg-white/15"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          YouTube дээр үзэх
        </a>
      </div>
    </motion.div>
  );
}

/* ── YouTube tile (react-youtube engine) ────────────────────────────────── */

function YouTubeTile({
  youtubeId,
  title,
  poster,
  className,
}: {
  youtubeId: string;
  title: string;
  poster?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [errored, setErrored] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [posterFailed, setPosterFailed] = useState(false);

  // Treat anything that never starts playing/buffering as an error — this also
  // catches config errors (e.g. 153) that render inside the player WITHOUT
  // firing onError. Cleared the moment real playback/buffering begins.
  useEffect(() => {
    if (!playing || started || errored) return;
    const t = window.setTimeout(() => setErrored(true), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(t);
  }, [playing, started, errored, retryKey]);

  if (!isValidYouTubeId(youtubeId)) {
    return <Placeholder title={title} className={className} />;
  }

  const customPoster =
    poster && cldConfigured && !posterFailed ? cldSrc(poster, 1280) : null;
  const posterUrl =
    customPoster ??
    `https://i.ytimg.com/vi/${youtubeId}/${
      posterFailed ? "hqdefault" : "maxresdefault"
    }.jpg`;

  const retry = () => {
    setErrored(false);
    setStarted(false);
    setRetryKey((k) => k + 1);
  };

  return (
    <Shell className={className}>
      {/* poster backdrop (during load + behind the fallback) */}
      {playing && (
        <img
          src={posterUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {playing && !errored && (
        <Suspense fallback={null}>
          <YouTube
            key={retryKey}
            videoId={youtubeId}
          title={title}
          loading="lazy"
          className="absolute inset-0 h-full w-full"
          iframeClassName="absolute inset-0 h-full w-full"
          opts={{
            width: "100%",
            height: "100%",
            host: YT_HOST,
            playerVars: {
              origin: window.location.origin,
              rel: 0,
              modestbranding: 1,
              playsinline: 1,
              autoplay: 1,
            },
          }}
            onStateChange={(e: { data: number }) => {
              // 1 = playing, 3 = buffering → the embed is working.
              if (e.data === 1 || e.data === 3) setStarted(true);
            }}
            onError={() => setErrored(true)}
          />
        </Suspense>
      )}

      {playing && errored && (
        <YouTubeFallback
          title={title}
          youtubeId={youtubeId}
          onRetry={retry}
          reduce={!!reduce}
        />
      )}

      <AnimatePresence>
        {!playing && (
          <PosterButton
            key="facade"
            posterUrl={posterUrl}
            title={title}
            reduce={!!reduce}
            onPlay={() => setPlaying(true)}
            onPosterError={() => setPosterFailed(true)}
          />
        )}
      </AnimatePresence>
    </Shell>
  );
}

/* ── Cloudinary tile (clean native player; play() in gesture for sound) ──── */

function CloudinaryTile({
  publicId,
  title,
  poster,
  className,
}: {
  publicId: string;
  title: string;
  poster?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!cldConfigured || failed) {
    return <Placeholder title={title} className={className} />;
  }

  const posterUrl = poster ? cldSrc(poster, 1280) : cldVideoPoster(publicId);

  const handlePlay = () => {
    setPlaying(true);
    const v = videoRef.current;
    if (v) {
      v.muted = false;
      v.volume = 1;
      v.play().catch(() => {});
    }
  };

  return (
    <Shell className={className}>
      <video
        ref={videoRef}
        src={cldVideo(publicId)}
        poster={posterUrl}
        controls={playing}
        playsInline
        preload="none"
        onError={() => setFailed(true)}
        className={`absolute inset-0 h-full w-full bg-ink object-cover transition-opacity duration-500 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      />
      <AnimatePresence>
        {!playing && (
          <PosterButton
            key="facade"
            posterUrl={posterUrl}
            title={title}
            reduce={!!reduce}
            onPlay={handlePlay}
            onPosterError={() => setFailed(true)}
          />
        )}
      </AnimatePresence>
    </Shell>
  );
}

/**
 * Polished 16:9 video tile. Resting facade (poster + brand play button) until
 * clicked. YouTube uses the IFrame Player API (react-youtube) with the correct
 * `origin`, an `onError` handler and an 8s load timeout — on failure it shows a
 * branded retry / "watch on YouTube" card instead of YouTube's raw error.
 * Cloudinary plays a clean native <video> (audio enabled via play()-in-gesture).
 */
export default function VideoTile({
  media,
  className = "",
}: {
  media: VideoMedia;
  className?: string;
}) {
  if (media.provider === "youtube") {
    return (
      <YouTubeTile
        youtubeId={media.youtubeId}
        title={media.title}
        poster={media.poster}
        className={className}
      />
    );
  }
  return (
    <CloudinaryTile
      publicId={media.publicId}
      title={media.title}
      poster={media.poster}
      className={className}
    />
  );
}
