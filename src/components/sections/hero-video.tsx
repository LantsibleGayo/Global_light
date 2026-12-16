"use client";

import Image from "next/image";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";

const posterSrc = "/images/batiment 1.jpeg";

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
};

type HeroVideoProps = {
  hasPoster: boolean;
  hasMp4: boolean;
  mp4Src: string;
  hasWebm: boolean;
  /** Position du bouton lecture, relative à la section hero. */
  controlClassName?: string;
};

function getConnection(): NetworkInformation | undefined {
  if (typeof navigator === "undefined") return undefined;
  return (navigator as Navigator & { connection?: NetworkInformation })
    .connection;
}

function isSlowConnection(connection: NetworkInformation | undefined): boolean {
  const effectiveType = connection?.effectiveType;
  return (
    connection?.saveData === true ||
    effectiveType === "2g" ||
    effectiveType === "slow-2g"
  );
}

function subscribeToPreferences(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const connection = getConnection();

  motion.addEventListener("change", onChange);
  connection?.addEventListener?.("change", onChange);

  return () => {
    motion.removeEventListener("change", onChange);
    connection?.removeEventListener?.("change", onChange);
  };
}

function getPreferenceSnapshot(): boolean {
  if (typeof window === "undefined") return false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  return !reducedMotion && !isSlowConnection(getConnection());
}

function getServerSnapshot(): boolean {
  return false;
}

export function HeroVideo({
  hasPoster,
  hasMp4,
  mp4Src,
  hasWebm,
  controlClassName = "bottom-4 right-4",
}: HeroVideoProps) {
  const hasVideo = hasMp4 || hasWebm;
  const videoRef = useRef<HTMLVideoElement>(null);
  const autoplayAllowed = useSyncExternalStore(
    subscribeToPreferences,
    getPreferenceSnapshot,
    getServerSnapshot,
  );
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  const allowVideo = hasVideo && autoplayAllowed && !failed;

  const togglePlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch {
        return;
      }
    } else {
      video.pause();
    }
  }, []);

  return (
    <>
      <div className="hero-video-viewport absolute inset-0 overflow-hidden bg-navy-deep">
        {hasPoster ? (
          <Image
            src={posterSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-video-media h-full w-full object-cover"
          />
        ) : null}

        {allowVideo ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            poster={hasPoster ? posterSrc : undefined}
            onCanPlay={() => setReady(true)}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
            onError={() => {
              setReady(false);
              setFailed(true);
            }}
            className={`hero-video-element hero-video-media absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            {hasWebm ? (
              <source src="/videos/hero.webm" type="video/webm" />
            ) : null}
            {hasMp4 ? (
              <source src={mp4Src} type="video/mp4" />
            ) : null}
          </video>
        ) : null}
      </div>

      {/* bouton lecture/pause retiré */}
    </>
  );
}
