type FilmImageLayerProps = {
  src: string;
  alt?: string;
  className?: string;
};

export function FilmImageLayer({ src, alt = "", className = "" }: FilmImageLayerProps) {
  return (
    <div className={`film-image-layer ${className}`.trim()} aria-hidden={alt ? undefined : "true"}>
      <img className="film-image-layer__photo" src={src} alt={alt} />
      <div className="film-video-layer__grade" />
      <div className="film-video-layer__vignette" />
      <div className="film-video-layer__grain" />
      <div className="film-video-layer__scratches" />
    </div>
  );
}
