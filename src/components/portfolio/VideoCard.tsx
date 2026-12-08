import { useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type JSX } from "react";

import { DepthFrame3D } from "@/components/portfolio/motion";
import type { PortfolioItem } from "@/data/portfolio-ads";
import { cn } from "@/lib/utils";

export type PortfolioAd = PortfolioItem;

const FALLBACK_VIDEO_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 16'%3E%3C/svg%3E";

function useHydratedReducedMotion(): boolean {
  const reduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated && Boolean(reduced);
}

/** Lumen obsidian 9:16 video commercial showcase card with accessible playback controls. */
export function VideoCard({
  item,
  className,
  priority,
}: {
  item: PortfolioAd;
  className?: string | undefined;
  priority?: boolean | undefined;
}): JSX.Element {
  const prefersReducedMotion = useHydratedReducedMotion();
  const isImage = item.media === "image";
  const providedPoster = (item as PortfolioAd & { poster?: string }).poster;

  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const seekedRef = useRef(false);

  const [inView, setInView] = useState(Boolean(priority));
  const [posterUrl, setPosterUrl] = useState<string | undefined>(
    providedPoster || FALLBACK_VIDEO_POSTER,
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (isImage) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isImage]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  function handleLoadedMetadata() {
    const video = videoRef.current;
    if (!video || providedPoster || seekedRef.current) return;
    seekedRef.current = true;
    if (Number.isFinite(video.duration) && video.duration > 0.25 && video.paused) {
      video.currentTime = 0.2;
    }
  }

  function revealLiveFrame() {
    if (!providedPoster) {
      setPosterUrl(undefined);
    }
  }

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      revealLiveFrame();
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  function handleToggleMute() {
    setIsMuted((prev) => !prev);
  }

  const metricParts = item.metric
    .split(/\s*[·•]\s*/)
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <article
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn("flex h-full flex-col transition-colors duration-200", className)}
      style={{
        backgroundColor: "var(--color-paper-2)",
        borderColor: hovered ? "var(--color-rule-2)" : "var(--color-rule)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderRadius: "var(--radius-card)",
      }}
    >
      <div
        className="overflow-hidden rounded-t-[calc(var(--radius-card)-1px)]"
        style={{ backgroundColor: "var(--color-paper)" }}
      >
        {isImage ? (
          <img
            src={item.src}
            alt={item.title}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="block aspect-[9/16] w-full object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            src={item.src}
            poster={posterUrl}
            autoPlay={Boolean(priority) && !prefersReducedMotion}
            muted={isMuted}
            loop
            playsInline
            preload={priority || inView ? "auto" : "metadata"}
            onLoadedMetadata={handleLoadedMetadata}
            onLoadedData={revealLiveFrame}
            onSeeked={revealLiveFrame}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            aria-label={item.title}
            className="block aspect-[9/16] w-full object-cover"
          />
        )}
      </div>

      {!isImage && (
        <div
          className="flex items-center justify-between gap-2 border-t px-4 py-2.5"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap border px-3.5 text-[0.875rem] font-medium transition-colors duration-150"
            style={{
              backgroundColor: isPlaying ? "var(--color-paper-3)" : "var(--color-paper)",
              borderColor: isPlaying ? "var(--color-accent)" : "var(--color-rule-2)",
              borderRadius: "var(--radius-pill)",
              color: "var(--color-ink)",
            }}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{isPlaying ? "Pause" : "Play"}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-pressed={!isMuted}
            aria-label={isMuted ? `Unmute ${item.title}` : `Mute ${item.title}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 whitespace-nowrap border px-3.5 text-[0.875rem] font-medium transition-colors duration-150"
            style={{
              backgroundColor: "var(--color-paper)",
              borderColor: "var(--color-rule-2)",
              borderRadius: "var(--radius-pill)",
              color: "var(--color-ink-2)",
            }}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{isMuted ? "Sound" : "Mute"}</span>
          </button>
        </div>
      )}

      <div
        className="flex flex-1 flex-col justify-between gap-3 border-t p-4"
        style={{ borderColor: "var(--color-rule)" }}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {item.isNew && (
              <span
                className="inline-flex items-center px-2.5 py-0.5 text-[0.8125rem] font-medium leading-snug"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-accent-ink)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                New
              </span>
            )}
            <p className="text-[0.8125rem] leading-snug" style={{ color: "var(--color-muted)" }}>
              {item.category}
            </p>
          </div>
          <p className="text-base font-medium leading-snug" style={{ color: "var(--color-ink)" }}>
            {item.title}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-3 text-[0.8125rem] leading-snug"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <span style={{ color: "var(--color-ink-2)" }}>{item.tag}</span>
          {metricParts.map((part) => (
            <span key={part} style={{ color: "var(--color-muted)" }}>
              {part}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/** 3D tilted static still campaign plate wrapped cleanly in DepthFrame3D. */
export function StaticAdCard({
  item,
  className,
}: {
  item: PortfolioAd;
  className?: string | undefined;
}): JSX.Element {
  return (
    <DepthFrame3D className={cn("h-full", className)} maxTilt={4}>
      <figure className="flex h-full flex-col">
        <div
          className="overflow-hidden rounded-t-[calc(var(--radius-card)-1px)]"
          style={{ backgroundColor: "var(--color-paper)" }}
        >
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="block aspect-[4/5] w-full object-cover"
          />
        </div>
        <figcaption
          className="flex flex-1 flex-col justify-between gap-2 border-t p-4"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <div className="space-y-1.5">
            <p className="text-[0.8125rem] leading-snug" style={{ color: "var(--color-muted)" }}>
              {item.category}
            </p>
            <p
              className="text-[0.9375rem] font-medium leading-snug"
              style={{ color: "var(--color-ink)" }}
            >
              {item.title}
            </p>
          </div>
          <p
            className="border-t pt-2.5 text-[0.8125rem] leading-snug"
            style={{
              borderColor: "var(--color-rule)",
              color: "var(--color-ink-2)",
            }}
          >
            Static campaign plate
          </p>
        </figcaption>
      </figure>
    </DepthFrame3D>
  );
}
