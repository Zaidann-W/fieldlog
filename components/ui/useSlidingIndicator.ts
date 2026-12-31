"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, RefObject } from "react";

type IndicatorBox = {
  width: number;
  height: number;
  x: number;
  y: number;
};

export function useSlidingIndicator<T extends HTMLElement>(
  trackRef: RefObject<T | null>,
  activeKey: string,
): CSSProperties | null {
  const [box, setBox] = useState<IndicatorBox | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function measure() {
      const active = track?.querySelector<HTMLElement>(
        "[data-tab-active='true']",
      );
      if (!active || active.offsetWidth === 0) return;

      setBox({
        width: active.offsetWidth,
        height: active.offsetHeight,
        x: active.offsetLeft,
        y: active.offsetTop,
      });
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    document.fonts?.ready.then(measure);

    return () => observer.disconnect();
  }, [trackRef, activeKey]);

  if (!box) return null;

  return {
    width: `${box.width}px`,
    height: `${box.height}px`,
    transform: `translate(${box.x}px, ${box.y}px)`,
  };
}
