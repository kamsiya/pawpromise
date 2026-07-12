import { useEffect, useState, type CSSProperties } from "react";
import { SKETCH_CYCLE_MS, footerDoodles } from "../data/footerDoodles";

export function FooterDoodle() {
  const [index, setIndex] = useState(0);
  const doodle = footerDoodles[index];
  const guideId = `promiseSketch-${doodle.id}`;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % footerDoodles.length);
    }, SKETCH_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="promise-doodle-feature"
      data-footer-doodle-slot
      style={{ "--sketch-cycle": `${SKETCH_CYCLE_MS}ms` } as CSSProperties}
    >
      <svg className="promise-line-art" viewBox="0 0 720 520" role="img" aria-hidden="true">
        <path
          id={guideId}
          className="promise-line-guide"
          d={doodle.path}
          pathLength={1}
          key={`guide-${doodle.id}`}
        />
        <path
          className="promise-line-draw"
          d={doodle.path}
          pathLength={1}
          key={`draw-${doodle.id}`}
        />
        <g className="promise-pen" key={`pen-${doodle.id}`}>
          <animateMotion
            dur={`${SKETCH_CYCLE_MS}ms`}
            repeatCount="indefinite"
            rotate="auto"
            calcMode="linear"
            keyPoints="0;1;1;0;0"
            keyTimes="0;0.38;0.48;0.82;1"
          >
            <mpath href={`#${guideId}`} />
          </animateMotion>
          <line className="promise-pen-nib" x1="-1" y1="0" x2="14" y2="-12" />
          <circle className="promise-pen-tip" cx="14" cy="-12" r="2.2" />
        </g>
      </svg>
    </div>
  );
}
