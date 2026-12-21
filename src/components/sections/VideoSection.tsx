"use client";

import Image from "next/image";
import { Play, VideoOff } from "lucide-react";
import { useState } from "react";
import { videoItems, videoNote } from "@/data/videos";
import type { VideoItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

function VideoCard({ item }: { item: VideoItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="surface-card overflow-hidden">
      <div className="relative aspect-video overflow-hidden border-b border-ink bg-paper">
        <Image
          src={item.poster}
          alt={item.posterAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {playing ? (
          <video
            className="absolute inset-0 h-full w-full"
            controls
            autoPlay
            playsInline
            preload="none"
            poster={item.poster}
          >
            {item.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
            Your browser does not support embedded video.
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 grid place-items-center bg-ink/10 transition-colors hover:bg-ink/20"
            aria-label={`Play video: ${item.title}`}
          >
            <span className="grid h-16 w-16 place-items-center rounded-full border border-ink bg-paper text-ink">
              <Play className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true" />
            </span>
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
  return (
    <section id="videos" className="section-pad bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Video experiences"
          title={<>See the camping story unfold.</>}
          description="Videos are loaded only when you choose to play them, so the page stays fast on every device."
        />

        {videoItems.length > 0 ? (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {videoItems.map((item) => (
              <VideoCard key={item.id} item={item} />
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



