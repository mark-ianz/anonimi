import { useEffect, useRef } from "react";

/** Runs a callback on an interval only while `active` is true (e.g. while a chapter is on screen). */
export function useWhileActive(active: boolean, ms: number, tick: () => void) {
  const saved = useRef(tick);
  useEffect(() => {
    saved.current = tick;
  });
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => saved.current(), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
}
