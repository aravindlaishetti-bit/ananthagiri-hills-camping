"use client";

import Image from "next/image";
import { Play, VideoOff, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { videoItems, videoNote } from "@/data/videos";
import type { VideoItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

type PlaybackActivation = "auto" | "manual";

type ActiveVideo = {
  id: string;
  source: PlaybackActivation;
};

type VideoCardProps = {
  item: VideoItem;
  isActive: boolean;
  activationSource: PlaybackActivation | null;
  onManualPlay: (id: string) => void;
  onVisible: (id: string, ratio: number) => void;
  onHidden: (id: string) => void;
  onNativePlay: (id: string) => void;
};

function VideoCard({
  item,
  isActive,
  activationSource,
  onManualPlay,
  onVisible,
  onHidden,
  onNativePlay,
}: VideoCardProps) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playRequestRef = useRef(0);
  const wasActiveRef = useRef(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // Start once mostly visible; pause only after clearly leaving the viewport.
        // Hysteresis prevents pause/restart flicker during small scroll movements.
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          onVisible(item.id, entry.intersectionRatio);
        } else if (!entry.isIntersecting || entry.intersectionRatio < 0.25) {
          onHidden(item.id);
        }
      },
      { threshold: [0, 0.25, 0.6, 1] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [item.id, onHidden, onVisible]);

  const startPlayback = useCallback((allowSound: boolean) => {
    const video = videoRef.current;
    if (!video) return;

    const requestId = ++playRequestRef.current;
    if (!allowSound) {
      video.muted = true;
    }

    const playPromise = video.play();
    if (playPromise === undefined) return;

    void playPromise.catch(() => {
      if (playRequestRef.current !== requestId) return;
      // If unmuted playback was blocked by autoplay rules, retry muted inline.
      if (allowSound && !video.muted) {
        video.muted = true;
        void video.play().catch(() => {
          if (playRequestRef.current === requestId) {
            setIsMuted(true);
          }
        });
      } else {
        setIsMuted(video.muted);
      }
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      const justActivated = !wasActiveRef.current;
      wasActiveRef.current = true;

      // Only start playback on activation so native pause is respected while visible.
      if (justActivated && video.paused && !video.ended) {
        startPlayback(activationSource === "manual");
      }
      return;
    }

    wasActiveRef.current = false;
    // Pause when scrolled away or when another video takes over; keep the last frame.
    if (!video.paused) {
      video.pause();
    }
  }, [activationSource, isActive, shouldLoad, startPlayback]);

  const handleManualPlay = () => {
    // Load the video source only after the visitor asks to play it.
    setShouldLoad(true);
    setHasStarted(true);
    onManualPlay(item.id);
  };

  const handleSoundToggle = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (!video.muted) {
      onManualPlay(item.id);
    }
  };

  return (
    <article className="surface-card overflow-hidden">
      <div
        ref={containerRef}
        className="relative aspect-video overflow-hidden border-b border-ink bg-ink/5"
      >
        {!hasStarted && (
          <Image
            src={item.poster}
            alt={item.posterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority={false}
          />
        )}

        {shouldLoad ? (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full bg-black object-contain ${
              hasStarted ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            controls={hasStarted}
            playsInline
            preload="auto"
            // No poster attribute: once playback starts, only the real video frame is shown.
            onPlay={() => {
              setHasStarted(true);
              setIsMuted(videoRef.current?.muted ?? true);
              onNativePlay(item.id);
            }}
            onVolumeChange={() => {
              setIsMuted(videoRef.current?.muted ?? true);
            }}
          >
            {item.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
            Your browser does not support embedded video.
          </video>
        ) : null}

        {!hasStarted && (
          <button
            type="button"
            onClick={handleManualPlay}
            className="absolute inset-0 grid place-items-center bg-ink/15 transition-colors hover:bg-ink/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset"
            aria-label={`Play video: ${item.title}`}
          >
            <span className="grid h-16 w-16 place-items-center rounded-full border border-ink bg-paper text-ink shadow-sm transition-transform duration-200 hover:scale-[1.03] sm:h-[4.5rem] sm:w-[4.5rem]">
              <Play className="ml-1 h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}

        {hasStarted && (
          <button
            type="button"
            onClick={handleSoundToggle}
            className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-paper/40 bg-ink/60 text-paper backdrop-blur-sm transition-colors hover:bg-ink/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper sm:right-4 sm:top-4 sm:h-9 sm:w-9"
            aria-label={isMuted ? `Enable sound for ${item.title}` : `Mute sound for ${item.title}`}
            title={isMuted ? "Enable sound" : "Mute sound"}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="text-xl text-ink sm:text-2xl">{item.title}</h3>
        <p className="mt-2 text-sm leading-6 text-ink/65">{item.description}</p>
      </div>
    </article>
  );
}

export function VideoSection() {
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);
  const activeRef = useRef<ActiveVideo | null>(null);
  const visibleRatiosRef = useRef<Map<string, number>>(new Map());
  const manualIdRef = useRef<string | null>(null);

  const setActive = useCallback((next: ActiveVideo | null) => {
    activeRef.current = next;
    setActiveVideo(next);
  }, []);

  const activateBestVisible = useCallback(() => {
    let bestId: string | null = null;
    let bestRatio = 0;
    for (const [id, ratio] of visibleRatiosRef.current) {
      if (ratio > bestRatio) {
        bestRatio = ratio;
        bestId = id;
      }
    }

    if (!bestId) {
      if (activeRef.current) setActive(null);
      return;
    }
    const current = activeRef.current;
    if (current?.id === bestId) return;

    // Only switch away from an active (still visible) video when another is
    // clearly more visible, so slight scrolling never causes playback thrash.
    if (current) {
      const currentRatio = visibleRatiosRef.current.get(current.id) ?? 0;
      if (bestRatio <= currentRatio + 0.15) return;
    }

    setActive({
      id: bestId,
      source: manualIdRef.current === bestId ? "manual" : "auto",
    });
  }, [setActive]);

  const handleVisible = useCallback(
    (id: string, ratio: number) => {
      visibleRatiosRef.current.set(id, ratio);
      if (activeRef.current?.id === id) return;
      activateBestVisible();
    },
    [activateBestVisible]
  );

  const handleHidden = useCallback(
    (id: string) => {
      visibleRatiosRef.current.delete(id);
      if (activeRef.current?.id === id) {
        activateBestVisible();
      }
    },
    [activateBestVisible]
  );

  const handleManualPlay = useCallback(
    (id: string) => {
      manualIdRef.current = id;
      setActive({ id, source: "manual" });
    },
    [setActive]
  );

  const handleNativePlay = useCallback(
    (id: string) => {
      if (activeRef.current?.id !== id) {
        manualIdRef.current = id;
        setActive({ id, source: "manual" });
      }
    },
    [setActive]
  );

  return (
    <section id="videos" className="section-pad bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Video experiences"
          title={<>See the camping story unfold.</>}
          description="Click any video to load and play it. Videos pause when you scroll away, so you can browse the moments comfortably."
        />

        {videoItems.length > 0 ? (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {videoItems.map((item) => (
              <VideoCard
                key={item.id}
                item={item}
                isActive={activeVideo?.id === item.id}
                activationSource={activeVideo?.id === item.id ? activeVideo.source : null}
                onManualPlay={handleManualPlay}
                onVisible={handleVisible}
                onHidden={handleHidden}
                onNativePlay={handleNativePlay}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 flex flex-col items-start gap-6 border border-ink bg-paper p-8 sm:flex-row sm:p-10">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ink text-ink">
              <VideoOff className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-2xl text-ink sm:text-3xl">Video gallery is ready for your footage.</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/65">{videoNote}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
