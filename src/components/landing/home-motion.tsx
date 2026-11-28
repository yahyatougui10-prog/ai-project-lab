"use client";

import { useEffect } from "react";

/**
 * Home-only motion controller.
 * Adds reveal-on-scroll, pointer parallax, cursor lighting, and a one-time
 * count-up. All effects are skipped for reduced motion and touch pointers.
 */
export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home-page");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    document.body.dataset.homeMotion = "true";

    const cleanups: Array<() => void> = [];
    const revealElements = Array.from(
      root.querySelectorAll<HTMLElement>(".home-reveal")
    );

    let revealObserver: IntersectionObserver | null = null;
    let countObserver: IntersectionObserver | null = null;
    let countFrame = 0;
    let countTimeout = 0;
    let countStarted = false;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver?.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      revealElements.forEach((element) => revealObserver?.observe(element));
    }

    const countElement = root.querySelector<HTMLElement>("[data-home-count]");
    const target = countElement ? Number(countElement.dataset.homeCount) : NaN;

    if (countElement && Number.isFinite(target) && !reducedMotion) {
      const format = (value: number) => String(value).padStart(2, "0");

      const startCount = () => {
        if (countStarted) return;
        countStarted = true;
        countObserver?.disconnect();

        const startedAt = performance.now();
        const duration = 1100;
        countElement.textContent = format(0);

        const finish = () => {
          if (countFrame) cancelAnimationFrame(countFrame);
          countFrame = 0;
          countTimeout = 0;
          countElement.textContent = format(target);
        };

        countTimeout = window.setTimeout(finish, duration + 100);

        const tick = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          countElement.textContent = format(Math.round(target * eased));
          if (progress < 1 && countTimeout) {
            countFrame = requestAnimationFrame(tick);
          } else {
            finish();
          }
        };
        countFrame = requestAnimationFrame(tick);
      };

      if ("IntersectionObserver" in window) {
        countObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) startCount();
          },
          { threshold: 0.6 }
        );
        countObserver.observe(countElement);
      }

      const syncVisibleElements = () => {
        revealElements.forEach((element) => {
          if (element.classList.contains("is-visible")) return;
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
            element.classList.add("is-visible");
            revealObserver?.unobserve(element);
          }
        });

        if (!countStarted) {
          const rect = countElement.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) startCount();
        }
      };

      const initialSync = window.setTimeout(syncVisibleElements, 80);
      window.addEventListener("scroll", syncVisibleElements, { passive: true });
      window.addEventListener("resize", syncVisibleElements);
      cleanups.push(() => {
        window.clearTimeout(initialSync);
        window.removeEventListener("scroll", syncVisibleElements);
        window.removeEventListener("resize", syncVisibleElements);
      });
    }

    const hero = root.querySelector<HTMLElement>(".home-hero");
    if (hero && !reducedMotion && finePointer) {
      let parallaxFrame = 0;
      let parallaxX = 0;
      let parallaxY = 0;

      const applyParallax = () => {
        root.style.setProperty("--home-parallax-x", `${parallaxX.toFixed(2)}px`);
        root.style.setProperty("--home-parallax-y", `${parallaxY.toFixed(2)}px`);
        parallaxFrame = 0;
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        parallaxX = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
        parallaxY = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
        if (!parallaxFrame) parallaxFrame = requestAnimationFrame(applyParallax);
      };

      const onPointerLeave = () => {
        parallaxX = 0;
        parallaxY = 0;
        if (!parallaxFrame) parallaxFrame = requestAnimationFrame(applyParallax);
      };

      hero.addEventListener("pointermove", onPointerMove);
      hero.addEventListener("pointerleave", onPointerLeave);
      cleanups.push(() => {
        hero.removeEventListener("pointermove", onPointerMove);
        hero.removeEventListener("pointerleave", onPointerLeave);
        if (parallaxFrame) cancelAnimationFrame(parallaxFrame);
        root.style.removeProperty("--home-parallax-x");
        root.style.removeProperty("--home-parallax-y");
      });
    }

    if (!reducedMotion && finePointer) {
      root.querySelectorAll<HTMLElement>(".home-cursor-glow").forEach((card) => {
        let rect = card.getBoundingClientRect();
        let glowFrame = 0;
        let glowX = 0;
        let glowY = 0;

        const applyGlow = () => {
          card.style.setProperty("--home-cursor-x", `${glowX.toFixed(1)}px`);
          card.style.setProperty("--home-cursor-y", `${glowY.toFixed(1)}px`);
          glowFrame = 0;
        };

        const onEnter = () => {
          rect = card.getBoundingClientRect();
          card.classList.add("is-cursor-active");
        };

        const onMove = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          glowX = event.clientX - rect.left;
          glowY = event.clientY - rect.top;
          if (!glowFrame) glowFrame = requestAnimationFrame(applyGlow);
        };

        const onLeave = () => card.classList.remove("is-cursor-active");

        card.addEventListener("pointerenter", onEnter);
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("pointerenter", onEnter);
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
          if (glowFrame) cancelAnimationFrame(glowFrame);
          card.classList.remove("is-cursor-active");
        });
      });
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      revealObserver?.disconnect();
      countObserver?.disconnect();
      if (countFrame) cancelAnimationFrame(countFrame);
      if (countTimeout) window.clearTimeout(countTimeout);
      delete document.body.dataset.homeMotion;
    };
  }, []);

  return null;
}
