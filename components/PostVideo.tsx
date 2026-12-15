"use client";

import { useEffect, useRef } from "react";

/**
 * Hero video for a post: muted, looping, plays inline.
 * Starts on its own only when the visitor hasn't asked for reduced motion;
 * otherwise it waits on the poster until they press play.
 */
export function PostVideo({ src, fallback, poster }: { src: string; fallback?: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (reduce.matches) video.pause();
      else video.play().catch(() => {});
    };
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      poster={poster}
      className="aspect-video w-full bg-surface object-contain"
    >
      <source src={src} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
      {fallback && <source src={fallback} type="video/mp4" />}
    </video>
  );
}
