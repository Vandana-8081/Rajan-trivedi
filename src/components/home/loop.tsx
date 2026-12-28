"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/home/motion";

const DURATION = 700;

/** गोल घूमने वाला स्लाइडर: आख़िरी के बाद पहला, बिना पीछे लौटे */
export function useLoop(count: number, delay: number, pauseOnHover = true) {
  const [pos, setPos] = useState(count); // बीच वाली प्रति से शुरू
  const [animate, setAnimate] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);
  const reduced = usePrefersReducedMotion();
  const outside = pos < count || pos >= count * 2;

  const move = (step: number) => {
    setAnimate(!reduced);
    // प्रति बदलने से पहले अगला क्लिक अनदेखा, ताकि खाली जगह न दिखे
    setPos((p) => (p < count || p >= count * 2 ? p : p + step));
  };

  const goTo = (index: number) => {
    setAnimate(!reduced);
    setPos(count + index);
  };

  // किनारे पर पहुँचते ही बिना animation के बीच वाली प्रति पर लौटें
  useEffect(() => {
    if (!outside) return;
    const timer = setTimeout(
      () => {
        setAnimate(false);
        setPos((p) => (((p % count) + count) % count) + count);
      },
      reduced ? 0 : DURATION + 50,
    );
    return () => clearTimeout(timer);
  }, [pos, outside, count, reduced]);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => {
      if (!document.hidden) move(1);
    }, delay);
    return () => clearInterval(timer);
  }, [paused, reduced, delay, pos]);

  const handlers = {
    ...(pauseOnHover && {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    }),
    onTouchStart: (e: React.TouchEvent) => {
      touchX.current = e.touches[0].clientX;
      setPaused(true);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
      setPaused(false);
    },
  };

  return { pos, animate, move, goTo, active: ((pos % count) + count) % count, handlers };
}

/** className में --w (एक स्लाइड की चौड़ाई) और ज़रूरत हो तो --gap दें */
export function LoopTrack<T>({
  items,
  loop,
  render,
  className,
}: {
  items: readonly T[];
  loop: ReturnType<typeof useLoop>;
  render: (item: T, index: number, copy: number) => ReactNode;
  className: string;
}) {
  const count = items.length;
  return (
    <div className={`overflow-clip [--gap:0px] ${className}`} {...loop.handlers}>
      <div
        className="flex h-full gap-[var(--gap)]"
        style={
          {
            transform: `translateX(calc(${-loop.pos} * (var(--w) + var(--gap))))`,
            transition: loop.animate ? `transform ${DURATION}ms ease-out` : "none",
          } as CSSProperties
        }
      >
        {[0, 1, 2].flatMap((copy) =>
          items.map((item, index) => (
            <div key={`${copy}-${index}`} aria-hidden={copy !== 1} className="w-[var(--w)] shrink-0">
              {render(item, index, copy)}
            </div>
          )),
        )}
      </div>
    </div>
  );
}
