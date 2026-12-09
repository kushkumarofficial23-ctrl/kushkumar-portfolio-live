import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type JSX } from "react";

import { DepthFrame3D } from "@/components/portfolio/motion";
import type { ImagePortfolioItem } from "@/data/imagePortfolio";
import type { PortfolioItem } from "@/data/portfolio-ads";
import { cn } from "@/lib/utils";

export type PortfolioAd = PortfolioItem;

function useHydratedReducedMotion(): boolean {
  const reduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated && Boolean(reduced);
}

/** Lumen obsidian 9:16 video commercial showcase card with crisp poster thumbnail and accessible playback controls. */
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
  const providedPoster = item.poster;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const seekedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hovered, setHovered] = useState(false);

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
      video.currentTime = 0.1;
    }
  }

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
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

  const resolvedVideoSrc = providedPoster ? item.src : `${item.src}#t=0.1`;

  return (
    <article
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
            src={resolvedVideoSrc}
            poster={providedPoster}
            autoPlay={Boolean(priority) && !prefersReducedMotion}
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            onLoadedMetadata={handleLoadedMetadata}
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

/** 9:16 showcase slot card inviting founders to book the next 24-hour campaign. */
export function NextProjectCard({
  onSelect,
  className,
}: {
  onSelect?: (() => void) | undefined;
  className?: string | undefined;
}): JSX.Element {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn("flex h-full flex-col transition-colors duration-200", className)}
      style={{
        backgroundColor: "var(--color-paper-2)",
        borderColor: hovered ? "var(--color-accent)" : "var(--color-rule-2)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderRadius: "var(--radius-card)",
      }}
    >
      <div
        className="stage-blueprint-grid flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-t-[calc(var(--radius-card)-1px)] p-6"
        style={{ backgroundColor: "var(--color-paper)" }}
      >
        <div className="space-y-3">
          <p
            className="text-[0.8125rem] tabular-nums leading-snug"
            style={{
              fontFamily: "var(--font-outlier)",
              color: "var(--color-accent)",
            }}
          >
            24-hour studio slot
          </p>
          <p
            className="text-[1.75rem] leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-ink)",
            }}
          >
            Your Product Next
          </p>
          <p className="text-[0.9375rem] leading-relaxed" style={{ color: "var(--color-ink-2)" }}>
            Send 1 product photo to start. Receive three vertical 9:16 video ads within 24 hours.
          </p>
        </div>

        <dl
          className="space-y-3 border-t pt-4 text-[0.875rem]"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <div className="flex items-baseline justify-between gap-2">
            <dt style={{ color: "var(--color-muted)" }}>Turnaround</dt>
            <dd
              className="tabular-nums"
              style={{ fontFamily: "var(--font-outlier)", color: "var(--color-ink)" }}
            >
              24 hours
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt style={{ color: "var(--color-muted)" }}>Creative hooks</dt>
            <dd
              className="tabular-nums"
              style={{ fontFamily: "var(--font-outlier)", color: "var(--color-ink)" }}
            >
              3 variations
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt style={{ color: "var(--color-muted)" }}>Shipping needed</dt>
            <dd
              className="tabular-nums"
              style={{ fontFamily: "var(--font-outlier)", color: "var(--color-ink)" }}
            >
              0 samples
            </dd>
          </div>
        </dl>
      </div>

      <div
        className="flex items-center justify-between gap-2 border-t px-4 py-2.5"
        style={{ borderColor: "var(--color-rule)" }}
      >
        <a
          href="#contact"
          onClick={() => onSelect?.()}
          className="btn btn--primary w-full justify-center"
        >
          Start Your Ad Slot
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <div
        className="flex flex-1 flex-col justify-between gap-3 border-t p-4"
        style={{ borderColor: "var(--color-rule)" }}
      >
        <div className="space-y-2">
          <p className="text-[0.8125rem] leading-snug" style={{ color: "var(--color-muted)" }}>
            Open Production Slot
          </p>
          <p className="text-base font-medium leading-snug" style={{ color: "var(--color-ink)" }}>
            Your Product Next
          </p>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[0.8125rem] leading-snug"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <span style={{ color: "var(--color-ink-2)" }}>Send 1 product photo to start</span>
        </div>
      </div>
    </article>
  );
}

/** 3D tilted product & campaign photography card with click-to-zoom lightbox support. */
export function ImageGalleryCard({
  item,
  onZoom,
  onPlaceholderSelect,
  className,
}: {
  item: ImagePortfolioItem;
  onZoom?: ((item: ImagePortfolioItem) => void) | undefined;
  onPlaceholderSelect?: ((item: ImagePortfolioItem) => void) | undefined;
  className?: string | undefined;
}): JSX.Element {
  return (
    <DepthFrame3D className={cn("h-full", className)} maxTilt={4}>
      <figure className="m-0 flex h-full flex-col">
        {item.isPlaceholder ? (
          <>
            <div
              className="stage-blueprint-grid flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-t-[calc(var(--radius-card)-1px)] p-6 text-center"
              style={{ backgroundColor: "var(--color-paper)" }}
            >
              <ImagePlus
                className="h-7 w-7 shrink-0"
                style={{ color: "var(--color-accent)" }}
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <p
                  className="text-[0.8125rem] leading-snug"
                  style={{ color: "var(--color-muted)" }}
                >
                  {item.category}
                </p>
                <p
                  className="text-lg font-medium leading-snug"
                  style={{ color: "var(--color-ink)" }}
                >
                  {item.title}
                </p>
                <p className="text-[0.875rem] leading-snug" style={{ color: "var(--color-ink-2)" }}>
                  {item.styleTag}
                </p>
              </div>
              <a
                href="#contact"
                onClick={() => onPlaceholderSelect?.(item)}
                className="btn btn--secondary mt-1"
              >
                Book Attar Shoot
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <figcaption
              className="flex flex-1 flex-col justify-between gap-2 border-t p-4"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <div className="space-y-1.5">
                <p
                  className="text-[0.8125rem] leading-snug"
                  style={{ color: "var(--color-muted)" }}
                >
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
                {item.styleTag}
              </p>
            </figcaption>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onZoom?.(item)}
              aria-label={`Zoom image: ${item.title}`}
              className="group relative block w-full overflow-hidden rounded-t-[calc(var(--radius-card)-1px)] p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: "var(--color-paper)",
                minHeight: "44px",
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/5] w-full object-cover"
              />
            </button>
            <figcaption
              className="flex flex-1 flex-col justify-between gap-2 border-t p-4"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <div className="space-y-1.5">
                <p
                  className="text-[0.8125rem] leading-snug"
                  style={{ color: "var(--color-muted)" }}
                >
                  {item.category}
                </p>
                <p
                  className="text-[0.9375rem] font-medium leading-snug"
                  style={{ color: "var(--color-ink)" }}
                >
                  {item.title}
                </p>
              </div>
              <div
                className="flex items-center justify-between gap-2 border-t pt-2.5 text-[0.8125rem] leading-snug"
                style={{
                  borderColor: "var(--color-rule)",
                  color: "var(--color-ink-2)",
                }}
              >
                <span>{item.styleTag}</span>
                <button
                  type="button"
                  onClick={() => onZoom?.(item)}
                  aria-label={`Open full preview for ${item.title}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 whitespace-nowrap px-2 text-[0.8125rem] font-medium transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{
                    color: "var(--color-ink-2)",
                    borderRadius: "var(--radius-pill)",
                  }}
                >
                  <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
              </div>
            </figcaption>
          </>
        )}
      </figure>
    </DepthFrame3D>
  );
}

/** Accessible keyboard-navigable lightbox modal for full-screen campaign still inspection. */
export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: {
  items: readonly ImagePortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}): JSX.Element | null {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const activeItem = activeIndex !== null ? items[activeIndex] : undefined;
  const isOpen = Boolean(activeItem && !activeItem.isPlaceholder);

  const navigableIndices = items
    .map((entry, idx) => (!entry.isPlaceholder ? idx : -1))
    .filter((idx) => idx !== -1);

  const currentNavPos = activeIndex !== null ? navigableIndices.indexOf(activeIndex) : -1;
  const hasMultiple = navigableIndices.length > 1;

  function stepIndex(delta: number) {
    if (!hasMultiple || currentNavPos === -1) return;
    const nextPos = (currentNavPos + delta + navigableIndices.length) % navigableIndices.length;
    const nextIdx = navigableIndices[nextPos];
    if (nextIdx !== undefined) {
      onSelectIndex(nextIdx);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepIndex(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepIndex(1);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!isOpen || !activeItem) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={onClose}
      className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundColor: "color-mix(in oklab, var(--color-paper) 92%, transparent)",
      }}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden border"
        style={{
          backgroundColor: "var(--color-paper-2)",
          borderColor: "var(--color-rule-2)",
          borderRadius: "var(--radius-card)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <div
          className="flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-5"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <div className="min-w-0">
            <p className="truncate text-[0.8125rem]" style={{ color: "var(--color-muted)" }}>
              {activeItem.category}
            </p>
            <p
              className="truncate text-base font-medium leading-snug"
              style={{ color: "var(--color-ink)" }}
            >
              {activeItem.title}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border px-3 text-[0.875rem] font-medium transition-colors duration-150"
            style={{
              backgroundColor: "var(--color-paper)",
              borderColor: "var(--color-rule-2)",
              borderRadius: "var(--radius-pill)",
              color: "var(--color-ink)",
            }}
          >
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div
          className="flex min-h-0 flex-1 items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: "var(--color-paper)" }}
        >
          <img
            src={activeItem.imageUrl}
            alt={activeItem.title}
            className="max-h-[68dvh] w-auto max-w-full rounded-[6px] object-contain"
          />
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 sm:px-5"
          style={{ borderColor: "var(--color-rule)" }}
        >
          <p className="text-[0.875rem]" style={{ color: "var(--color-ink-2)" }}>
            {activeItem.styleTag}
            {hasMultiple && currentNavPos !== -1
              ? ` (${currentNavPos + 1} of ${navigableIndices.length})`
              : ""}
          </p>

          {hasMultiple && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepIndex(-1)}
                aria-label="Previous image"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 whitespace-nowrap border px-3 text-[0.875rem] font-medium transition-colors duration-150"
                style={{
                  backgroundColor: "var(--color-paper)",
                  borderColor: "var(--color-rule-2)",
                  borderRadius: "var(--radius-pill)",
                  color: "var(--color-ink)",
                }}
              >
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => stepIndex(1)}
                aria-label="Next image"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 whitespace-nowrap border px-3 text-[0.875rem] font-medium transition-colors duration-150"
                style={{
                  backgroundColor: "var(--color-paper)",
                  borderColor: "var(--color-rule-2)",
                  borderRadius: "var(--radius-pill)",
                  color: "var(--color-ink)",
                }}
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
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
      <figure className="m-0 flex h-full flex-col">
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
