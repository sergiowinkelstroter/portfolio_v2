"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const root = scope.current;
      if (!root) return;

      const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
      gsap.fromTo(
        heroItems,
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.14, ease: "power3.out", delay: 0.12 },
      );

      root.querySelectorAll<HTMLElement>("[data-scroll-reveal]:not(#top)").forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 86%", once: true },
          },
        );
      });

      root.querySelectorAll<HTMLElement>("[data-project-list]").forEach((list) => {
        const cards = list.querySelectorAll<HTMLElement>("[data-project-card]");
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.13,
            ease: "power2.out",
            scrollTrigger: { trigger: list, start: "top 82%", once: true },
          },
        );
      });

      root.querySelectorAll<HTMLOListElement>("[data-trajectory]").forEach((timeline) => {
        const milestones = timeline.querySelectorAll<HTMLElement>("[data-trajectory-item]");
        const track = timeline.querySelector<HTMLElement>(".trajectory-track");
        const animation = gsap.timeline({
          scrollTrigger: { trigger: timeline, start: "top 78%", once: true },
        });

        if (track) animation.fromTo(track, { scaleY: 0 }, { scaleY: 1, duration: 1.15, ease: "power2.inOut" }, 0);
        animation.fromTo(
          milestones,
          { autoAlpha: 0, x: 16 },
          { autoAlpha: 1, x: 0, duration: 0.55, stagger: 0.18, ease: "power2.out" },
          0.12,
        );
      });
    },
    { scope },
  );

  return <div ref={scope} className="contents">{children}</div>;
}
