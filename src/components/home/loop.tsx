"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/home/motion";

const DURATION = 700;

/** गोल घूमने वाला स्लाइडर: आख़िरी के बाद पहला, बिना पीछे लौटे */
export function useLoop(count: number, delay: number, pauseOnHover = true) {
  const [pos, setPos] = useState(count); // बीच वाली प्रति से शुरू
  const [animate, setAnimate] = useState(false);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);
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

  // उँगली या माउस से खींचकर छोड़ने पर अगली / पिछली स्लाइड
  const release = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) {
      dragged.current = true;
      move(dx < 0 ? 1 : -1);
    }
    if (e.pointerType !== "mouse" || !pauseOnHover) setPaused(false);
  };

  const handlers = {
    ...(pauseOnHover && {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    }),
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      startX.current = e.clientX;
      dragged.current = false;
      setPaused(true);
    },
    onPointerUp: release,
    onPointerLeave: release,
    onPointerCancel: () => {
      startX.current = null;
      setPaused(false);
    },
    // खींचने के बाद कार्ड का link न खुले
    onClickCapture: (e: React.MouseEvent) => {
      if (!dragged.current) return;
      e.preventDefault();
      e.stopPropagation();
      dragged.current = false;
    },
    onDragStart: (e: React.DragEvent) => e.preventDefault(),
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
  const box = useRef<HTMLDivElement>(null);
  const move = useRef(loop.move);
  move.current = loop.move;

  // Touchpad की आड़ी swipe
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); // इससे browser पिछले page पर नहीं जाता
      const now = Date.now();
      // एक swipe के लगातार आने वाले events से एक ही स्लाइड आगे बढ़े
      if (Math.abs(e.deltaX) > 15 && now - last > 450) move.current(e.deltaX > 0 ? 1 : -1);
      if (Math.abs(e.deltaX) > 15) last = now;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div ref={box} className={`cursor-grab touch-pan-y select-none overflow-clip active:cursor-grabbing [--gap:0px] ${className}`} {...loop.handlers}>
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
