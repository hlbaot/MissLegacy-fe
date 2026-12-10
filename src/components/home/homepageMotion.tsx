"use client";

import { useEffect } from "react";

// Observe the visible parts of each scene separately, never the full page or
// the independently controlled timeline and marquee tracks.
const sceneSelector = [
  ".ml-mo__header",
  ".ml-mo__divider",
  ".ml-mo-card",
  ".ml-trailer__header",
  ".ml-trailer__frame",
  ".ml-sponsors__header",
  ".ml-sponsors__group",
  ".ml-media-patronage__header",
  ".ml-media-patronage__card",
  ".ml-nl__grid",
  ".ml-cta__box",
  ".ml-footer__grid",
  ".ml-footer__bottom",
].join(", ");

export function HomepageMotion() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const scenes = document.querySelectorAll<HTMLElement>(sceneSelector);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-home-entered", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -36px 0px" }
    );

    scenes.forEach((scene) => observer.observe(scene));

    return () => {
      observer.disconnect();
      scenes.forEach((scene) => scene.removeAttribute("data-home-entered"));
    };
  }, []);

  return null;
}
