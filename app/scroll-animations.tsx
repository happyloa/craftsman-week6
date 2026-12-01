"use client";

import { useEffect } from "react";

let initializationStarted = false;

export function ScrollAnimations() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function enableAnimations() {
      if (motion.matches || initializationStarted) return;
      initializationStarted = true;
      void import("aos")
        .then(({ default: aos }) => {
          aos.init({
            once: true,
            offset: 24,
            duration: 350,
            easing: "ease-out",
          });
        })
        .catch(() => {
          initializationStarted = false;
        });
    }

    enableAnimations();
    motion.addEventListener("change", enableAnimations);
    return () => motion.removeEventListener("change", enableAnimations);
  }, []);

  return null;
}
