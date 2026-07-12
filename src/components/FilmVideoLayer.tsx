import { useEffect, useRef } from "react";
import type { FilmVideo } from "../data/filmVideos";

type FilmVideoLayerProps = {
  videos: FilmVideo[];
  cycleSeconds?: number;
  className?: string;
};

export function FilmVideoLayer({ videos, cycleSeconds = 24, className = "" }: FilmVideoLayerProps) {
  const step = cycleSeconds / videos.length;
  const multi = videos.length > 1;
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const fallbackPoster = videos[0]?.poster;

  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      void video.play().catch(() => undefined);
    });
  }, [videos]);

  return (
    <div
      className={`film-video-layer ${className}`.trim()}
      style={
        fallbackPoster
          ? {
              backgroundImage: `url(${fallbackPoster})`,
            }
          : undefined
      }
      aria-hidden="true"
    >
      {videos.map((video, index) => (
        <video
          key={video.src}
          ref={(element) => {
            videoRefs.current[index] = element;
          }}
          className={`film-video-layer__clip${multi ? " is-cycling" : " is-continuous"}`}
          src={video.src}
          poster={video.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={(event) => {
            void event.currentTarget.play().catch(() => undefined);
          }}
          style={
            multi
              ? {
                  animationDelay: `${index * step}s, 0s`,
                  ["--film-cycle" as string]: `${cycleSeconds}s`,
                }
              : undefined
          }
        />
      ))}
      <div className="film-video-layer__grade" />
      <div className="film-video-layer__vignette" />
      <div className="film-video-layer__grain" />
      <div className="film-video-layer__scratches" />
    </div>
  );
}
