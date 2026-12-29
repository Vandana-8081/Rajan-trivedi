"use client";

import { useEffect, useRef, useState } from "react";

// Photo that wipes in from the bottom and settles as it enters the screen
export function ImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}) {
  // The unclipped wrapper is observed: a fully clipped element never "intersects"
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <div
        style={{ transitionDelay: `${delay}ms` }}
        className={`h-full w-full overflow-hidden rounded-xl shadow-lg shadow-ink/10 transition-[clip-path] duration-1000 ease-out motion-reduce:transition-none ${
          shown ? "[clip-path:inset(0_0_0_0)]" : "motion-safe:[clip-path:inset(100%_0_0_0)]"
        }`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ transitionDelay: `${delay}ms` }}
          className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out motion-reduce:transition-none ${
            shown ? "scale-100" : "motion-safe:scale-125"
          } ${imgClassName}`}
        />
      </div>
    </div>
  );
}
