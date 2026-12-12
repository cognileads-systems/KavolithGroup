import { useEffect, useState } from "react";

const HERO_VIDEO_URL = "/kavolith-home-hero.mp4";
const HERO_POSTER_URL = "/kavolith-home-hero-poster.jpg";

type IdleHandle = number;

export function HomeHeroVideo() {
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;

    if (query.matches || connection?.saveData) {
      setShouldMountVideo(false);
      return;
    }

    let idleId: IdleHandle | undefined;
    let fallbackTimer: number | undefined;
    let cancelled = false;

    const scheduleVideoMount = () => {
      if (cancelled || query.matches) return;
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (handle: number) => void;
      };
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(
          () => {
            if (!cancelled) setShouldMountVideo(true);
          },
          { timeout: 1400 },
        );
      } else {
        fallbackTimer = window.setTimeout(() => {
          if (!cancelled) setShouldMountVideo(true);
        }, 1100);
      }
    };

    if (document.readyState === "complete") {
      scheduleVideoMount();
    } else {
      window.addEventListener("load", scheduleVideoMount, { once: true });
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setShouldMountVideo(false);
        setVideoReady(false);
      } else {
        scheduleVideoMount();
      }
    };
    query.addEventListener("change", onMotionChange);

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleVideoMount);
      query.removeEventListener("change", onMotionChange);
      const win = window as Window & { cancelIdleCallback?: (handle: number) => void };
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <img
        src={HERO_POSTER_URL}
        alt=""
        width={1280}
        height={720}
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover"
      />
      {shouldMountVideo && (
        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          poster={HERO_POSTER_URL}
          muted
          autoPlay
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          onCanPlay={() => setVideoReady(true)}
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/65 to-background/15" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-b from-transparent via-background/55 to-background" />
    </div>
  );
}
