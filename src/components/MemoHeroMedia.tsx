import { useEffect, useRef, useState } from "react";
import { petImageFallback, type FilmVideo } from "../data/filmVideos";

type MemoHeroMediaProps = {
  video: FilmVideo;
};

export function MemoHeroMedia({ video }: MemoHeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [photoSrc, setPhotoSrc] = useState(video.poster || petImageFallback);

  useEffect(() => {
    setVideoReady(false);
    setPhotoSrc(video.poster || petImageFallback);

    const el = videoRef.current;
    if (!el) return;

    el.load();
    const tryPlay = () => {
      void el.play().then(() => setVideoReady(true)).catch(() => undefined);
    };

    tryPlay();
    el.addEventListener("canplay", tryPlay);
    el.addEventListener("loadeddata", tryPlay);

    return () => {
      el.removeEventListener("canplay", tryPlay);
      el.removeEventListener("loadeddata", tryPlay);
    };
  }, [video.src, video.poster]);

  return (
    <div className="memo-hero-media-visual" aria-hidden="true">
      <img
        className="memo-hero-media-photo"
        src={photoSrc}
        alt=""
        decoding="sync"
        fetchPriority="high"
        onError={() => {
          if (photoSrc !== petImageFallback) {
            setPhotoSrc(petImageFallback);
          }
        }}
      />
      <video
        ref={videoRef}
        className={`memo-hero-media-video${videoReady ? " is-ready" : ""}`}
        src={video.src}
        poster={photoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlaying={() => setVideoReady(true)}
        onCanPlay={() => setVideoReady(true)}
        onError={() => setVideoReady(false)}
      />
    </div>
  );
}
