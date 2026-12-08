import { useEffect, useRef } from "react";
import { drawCity } from "../lib/cityScene";

export function ParallaxCity() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const intro = hero?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !intro || !context) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let travel = 1;
    let previousProgress = -1;

    function paint() {
      frame = 0;
      if (!hero || !intro || !context) return;

      const { top, bottom } = intro.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) return;

      const progress = motionPreference.matches ? 0 : Math.min(1, Math.max(0, -top / travel));
      if (progress === previousProgress) return;

      hero.style.setProperty("--journey-progress", String(progress));
      drawCity(context, width, height, progress);
      previousProgress = progress;
    }

    function schedulePaint() {
      if (!frame) frame = window.requestAnimationFrame(paint);
    }

    const resize = new ResizeObserver(() => {
      width = hero.clientWidth;
      height = hero.clientHeight;
      travel = Math.max(1, intro.offsetHeight - height);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, width < 720 ? 1.5 : 2);
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      previousProgress = -1;
      schedulePaint();
    });

    resize.observe(hero);
    window.addEventListener("scroll", schedulePaint, { passive: true });
    motionPreference.addEventListener("change", schedulePaint);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedulePaint);
      motionPreference.removeEventListener("change", schedulePaint);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas className="city-canvas" ref={canvasRef} aria-hidden="true" />;
}
