"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [available, setAvailable] = useState(false);
  const scene = useRef<ReturnType<typeof import("./orbitScene").orbitScene>>();

  useEffect(() => {
    const element = canvas.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      loading = false,
      disposed = false;
    async function sync() {
      if (disposed) return;
      if (!visible || document.hidden || reduced.matches) {
        scene.current?.pause();
        return;
      }
      if (!scene.current && !loading) {
        loading = true;
        try {
          const { orbitScene } = await import("./orbitScene");
          if (disposed) return;
          scene.current = orbitScene(element);
          setAvailable(true);
          sync();
        } catch {
          // The static render remains visible when WebGL is unavailable.
          setAvailable(false);
        }
      } else if (element.dataset.paused !== "true") scene.current?.play();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      scene.current?.dispose();
      scene.current = undefined;
    };
  }, []);

  return (
    <div className="art">
      <Image
        src="/orbita.webp"
        alt=""
        priority
        unoptimized
        width={876}
        height={916}
      />
      <canvas ref={canvas} aria-hidden="true" data-paused={paused} />
      {available && (
        <button
          type="button"
          aria-label={paused ? "Retomar animação" : "Pausar animação"}
          onClick={() => {
            if (paused) scene.current?.play();
            else scene.current?.pause();
            setPaused(!paused);
          }}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  );
}
