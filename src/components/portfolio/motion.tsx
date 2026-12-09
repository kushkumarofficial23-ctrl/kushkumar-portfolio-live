import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type JSX,
  type MouseEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

const SPRING_CONFIG = { stiffness: 170, damping: 24, mass: 0.8 } as const;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const STAGE_BEATS = [
  {
    id: "hook",
    time: "00:00 to 03.5",
    label: "Hook",
    seekSeconds: 0,
    cue: "First-frame visual hook built directly from product stills.",
  },
  {
    id: "detail-lock",
    time: "03.5 to 24.0",
    label: "Product detail lock",
    seekSeconds: 3.5,
    cue: "Fabric weave, stone setting, and label typography hold true in motion.",
  },
  {
    id: "offer-close",
    time: "24.0 to 30.0",
    label: "Offer close",
    seekSeconds: 24,
    cue: "Spoken CTA and offer frame paced for Meta Reels and Shorts.",
  },
] as const;

export interface StudioStagePlate {
  src: string;
  alt: string;
  label: string;
}

export interface OutcomeStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  proof: string;
  outcome: string;
  imageSrc: string;
  imageAlt: string;
}

function useCanHover(): boolean {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return canHover;
}

function useHydratedReducedMotion(): boolean {
  const reduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated && Boolean(reduced);
}

function SheenLayer({
  sx,
  sy,
  active,
}: {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  active: boolean;
}): JSX.Element {
  const x = useTransform(sx, [-0.5, 0.5], [-40, 40]);
  const y = useTransform(sy, [-0.5, 0.5], [-24, 24]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      style={{ transform: "translateZ(2px)" }}
    >
      <motion.div
        className="absolute -inset-12 transition-opacity duration-200"
        style={{
          x,
          y,
          opacity: active ? 0.85 : 0,
          backgroundImage:
            "linear-gradient(115deg, transparent 32%, color-mix(in oklab, var(--color-accent) 14%, transparent) 50%, color-mix(in oklab, var(--color-ink) 8%, transparent) 55%, transparent 72%)",
        }}
      />
    </div>
  );
}

/** Left-edge subtle 2px scroll indicator using pure GPU transform via .scrollSpine. */
export function ScrollSpine(): JSX.Element {
  return <div aria-hidden="true" className="scrollSpine" />;
}

/** Scroll-triggered subtle vertical settle that keeps opacity at 1 for no-JS resilience. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
}: {
  children: ReactNode;
  className?: string | undefined;
  delay?: number | undefined;
  y?: number | undefined;
}): JSX.Element {
  const prefersReducedMotion = useHydratedReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, y }}
      {...(prefersReducedMotion
        ? {
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0 },
          }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.15 },
            transition: { duration: 0.42, delay, ease: EASE_OUT_EXPO },
          })}
    >
      {children}
    </motion.div>
  );
}

/** Centered three-plane 3D studio stage featuring reference stills, 9:16 film, and timecode rail. */
export function StudioStage3D({
  videoSrc,
  posterSrc,
  title,
  plates,
}: {
  videoSrc: string;
  posterSrc?: string | undefined;
  title: string;
  plates: StudioStagePlate[];
}): JSX.Element {
  const prefersReducedMotion = useHydratedReducedMotion();
  const canHover = useCanHover();
  const interactive = canHover && !prefersReducedMotion;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, SPRING_CONFIG);
  const sy = useSpring(my, SPRING_CONFIG);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const video = videoRef.current;
      if (video && !video.paused) {
        video.pause();
      }
      setIsPaused(true);
    }
  }, [prefersReducedMotion]);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    setHovered(false);
    mx.set(0);
    my.set(0);
  }

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  }

  function handleToggleMute() {
    setIsMuted((prev) => !prev);
  }

  function handleSelectBeat(index: number) {
    setActiveBeatIndex(index);
    const beat = STAGE_BEATS[index];
    const video = videoRef.current;
    if (!beat || !video) return;
    if (video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
      const target = Math.min(beat.seekSeconds, Math.max(0, video.duration - 0.5));
      video.currentTime = target;
    }
  }

  const currentBeat = STAGE_BEATS[activeBeatIndex] ?? STAGE_BEATS[0];
  const visiblePlates = plates.slice(0, 3);
  const resolvedSrc = posterSrc ? videoSrc : `${videoSrc}#t=0.1`;

  return (
    <div className="relative mx-auto w-full max-w-[490px]" style={{ perspective: "1200px" }}>
      <motion.div
        className="stage-blueprint-grid relative p-3.5 sm:p-4"
        style={{
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: "preserve-3d",
          backgroundColor: "var(--color-paper-2)",
          borderColor: hovered ? "var(--color-rule-2)" : "var(--color-rule)",
          borderWidth: "1px",
          borderStyle: "solid",
          borderRadius: "var(--radius-card)",
          transition: "border-color 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        onMouseEnter={() => {
          if (interactive) setHovered(true);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {interactive && <SheenLayer sx={sx} sy={sy} active={hovered} />}

        <div
          className="relative flex flex-col items-center gap-3"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Reference plane (+6px): centered 3-column source photo strip */}
          <div
            className="mx-auto grid w-full max-w-[336px] grid-cols-3 gap-2"
            style={{
              transform: interactive ? "translateZ(6px)" : "none",
            }}
          >
            {visiblePlates.map((plate) => (
              <div key={`${plate.label}-${plate.src}`} className="min-w-0 text-center">
                <div
                  className="overflow-hidden border"
                  style={{
                    borderColor: "var(--color-rule)",
                    backgroundColor: "var(--color-paper)",
                    borderRadius: "6px",
                  }}
                >
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    loading="eager"
                    decoding="async"
                    className="block aspect-[16/10] w-full object-cover"
                  />
                </div>
                <p
                  className="mt-1 truncate text-[0.8125rem] leading-tight"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  {plate.label}
                </p>
              </div>
            ))}
          </div>

          {/* Center plane (+18px): horizontally centered 9:16 vertical video player + controls */}
          <div
            className="mx-auto flex w-full max-w-[260px] flex-col items-center gap-2.5"
            style={{
              transform: interactive ? "translateZ(18px)" : "none",
            }}
          >
            <div
              className="mx-auto w-full max-w-[206px] overflow-hidden border"
              style={{
                borderColor: "var(--color-rule-2)",
                backgroundColor: "var(--color-paper)",
                borderRadius: "8px",
              }}
            >
              <video
                ref={videoRef}
                src={resolvedSrc}
                poster={posterSrc}
                autoPlay={!prefersReducedMotion}
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                onPlay={() => setIsPaused(false)}
                onPause={() => setIsPaused(true)}
                aria-label={title}
                className="block aspect-[9/16] w-full object-cover"
              />
            </div>

            <div className="flex w-full max-w-[260px] items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-pressed={!isPaused}
                aria-label={isPaused ? "Play studio preview" : "Pause studio preview"}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap border px-3 text-[0.875rem] font-medium transition-colors duration-150"
                style={{
                  backgroundColor: "var(--color-paper)",
                  borderColor: "var(--color-rule-2)",
                  borderRadius: "var(--radius-pill)",
                  color: "var(--color-ink)",
                }}
              >
                {isPaused ? (
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{isPaused ? "Play" : "Pause"}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-pressed={!isMuted}
                aria-label={isMuted ? "Unmute studio preview" : "Mute studio preview"}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 whitespace-nowrap border px-3 text-[0.875rem] font-medium transition-colors duration-150"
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
          </div>
        </div>

        {/* Front plane (+30px): 3-beat interactive timecode telemetry rail */}
        <div
          className="relative mt-3 border p-2.5"
          style={{
            transform: interactive ? "translateZ(30px)" : "none",
            backgroundColor: "var(--color-paper)",
            borderColor: "var(--color-rule)",
            borderRadius: "8px",
          }}
        >
          <div
            aria-hidden="true"
            className="relative mb-2 h-[2px] w-full overflow-hidden"
            style={{ backgroundColor: "var(--color-rule)" }}
          >
            <div
              className="h-full w-1/3 transition-transform duration-200 ease-out motion-reduce:transition-none"
              style={{
                backgroundColor: "var(--color-accent)",
                transform: `translateX(${activeBeatIndex * 100}%)`,
              }}
            />
          </div>

          <div role="group" aria-label="Ad pacing timeline" className="grid grid-cols-3 gap-1.5">
            {STAGE_BEATS.map((beat, index) => {
              const active = activeBeatIndex === index;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => handleSelectBeat(index)}
                  aria-pressed={active}
                  className="min-h-[44px] min-w-0 rounded-[6px] px-2 py-1.5 text-left transition-colors duration-150"
                  style={{
                    backgroundColor: active ? "var(--color-paper-3)" : "transparent",
                  }}
                >
                  <span
                    className="block text-[0.8125rem] tabular-nums leading-tight"
                    style={{
                      fontFamily: "var(--font-outlier)",
                      color: active ? "var(--color-accent)" : "var(--color-muted)",
                    }}
                  >
                    {beat.time}
                  </span>
                  <span
                    className="mt-0.5 block text-[0.8125rem] font-medium leading-tight"
                    style={{
                      color: active ? "var(--color-ink)" : "var(--color-ink-2)",
                    }}
                  >
                    {beat.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            className="mt-2 border-t pt-2 text-[0.8125rem] leading-snug"
            style={{
              borderColor: "var(--color-rule)",
              color: "var(--color-ink-2)",
            }}
          >
            {currentBeat.cue}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/** 3D card perspective container with 1px hairline highlight and GPU specular sheen. */
export function DepthFrame3D({
  children,
  className,
  maxTilt = 4,
}: {
  children: ReactNode;
  className?: string | undefined;
  maxTilt?: number | undefined;
}): JSX.Element {
  const prefersReducedMotion = useHydratedReducedMotion();
  const canHover = useCanHover();
  const interactive = canHover && !prefersReducedMotion;
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, SPRING_CONFIG);
  const sy = useSpring(my, SPRING_CONFIG);
  const rotateX = useTransform(sy, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-maxTilt, maxTilt]);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    setHovered(false);
    mx.set(0);
    my.set(0);
  }

  return (
    <div className={className} style={{ perspective: "1200px" }}>
      <motion.div
        className="relative h-full"
        style={{
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: "preserve-3d",
          backgroundColor: "var(--color-paper-2)",
          borderColor: hovered ? "var(--color-rule-2)" : "var(--color-rule)",
          borderWidth: "1px",
          borderStyle: "solid",
          borderRadius: "var(--radius-card)",
          transition: "border-color 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        onMouseEnter={() => {
          if (interactive) setHovered(true);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {interactive && <SheenLayer sx={sx} sy={sy} active={hovered} />}
        <div
          className="relative h-full"
          style={{ transform: interactive ? "translateZ(4px)" : "none" }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Interactive 3-tab dark architectural switcher pairing factual studio output with client outcome. */
export function OutcomeSwitcher3D({ stages }: { stages: OutcomeStage[] }): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();

  const current = stages[activeIndex] ?? stages[0];
  if (!current) {
    return <div />;
  }

  return (
    <div
      className="stage-blueprint-grid grid gap-6 border p-4 sm:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start"
      style={{
        backgroundColor: "var(--color-paper)",
        borderColor: "var(--color-rule)",
        borderRadius: "var(--radius-card)",
      }}
    >
      <div
        role="tablist"
        aria-label="Production stages and brand outcomes"
        aria-orientation="vertical"
        className="flex flex-col justify-start gap-3"
      >
        {stages.map((stage, index) => {
          const active = index === activeIndex;
          const tabId = `${baseId}-tab-${stage.id}`;
          const panelId = `${baseId}-panel-${stage.id}`;

          return (
            <button
              key={stage.id}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={panelId}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "min-h-[48px] w-full border px-4 py-3.5 text-left transition-colors duration-150",
              )}
              style={{
                backgroundColor: active ? "var(--color-paper-3)" : "var(--color-paper-2)",
                borderColor: active ? "var(--color-accent)" : "var(--color-rule)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <span
                className="block text-[0.8125rem] tabular-nums leading-snug"
                style={{
                  fontFamily: "var(--font-outlier)",
                  color: active ? "var(--color-accent)" : "var(--color-muted)",
                }}
              >
                {stage.step}
              </span>
              <span
                className="mt-1 block text-base font-medium leading-snug"
                style={{ color: "var(--color-ink)" }}
              >
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${current.id}`}
        className="min-w-0"
      >
        <DepthFrame3D className="h-full" maxTilt={3.5}>
          <div className="flex h-full flex-col">
            <div
              className="overflow-hidden rounded-t-[calc(var(--radius-card)-1px)]"
              style={{ backgroundColor: "var(--color-paper)" }}
            >
              <img
                src={current.imageSrc}
                alt={current.imageAlt}
                loading="eager"
                decoding="async"
                className="block aspect-[16/9] w-full object-cover"
              />
            </div>

            <div
              className="flex flex-1 flex-col justify-between gap-4 border-t p-5"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <div>
                <p
                  className="text-lg font-medium leading-snug"
                  style={{ color: "var(--color-ink)" }}
                >
                  {current.title}
                </p>
                <p
                  className="mt-2 text-[0.9375rem] leading-relaxed"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  {current.summary}
                </p>
              </div>

              <dl
                className="grid gap-4 border-t pt-4 sm:grid-cols-2"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <div>
                  <dt
                    className="text-[0.8125rem] leading-snug"
                    style={{ color: "var(--color-muted)" }}
                  >
                    What we produced
                  </dt>
                  <dd
                    className="mt-1 text-[0.875rem] leading-relaxed"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {current.proof}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-[0.8125rem] leading-snug"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Client outcome
                  </dt>
                  <dd
                    className="mt-1 text-[0.875rem] leading-relaxed"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {current.outcome}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </DepthFrame3D>
      </div>
    </div>
  );
}
