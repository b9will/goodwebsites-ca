"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Check for reduced motion preference
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Fade up animation on scroll
 */
export function useFadeUp<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return ref;
}

/**
 * Stagger children elements on scroll
 */
export function useStaggerChildren<T extends HTMLElement>(
  selector: string = ":scope > *",
  staggerDelay: number = 0.15
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const children = ref.current.querySelectorAll(selector);

    gsap.fromTo(
      children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: staggerDelay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [selector, staggerDelay]);

  return ref;
}

/**
 * Slide in from left or right on scroll
 */
export function useSlideIn<T extends HTMLElement>(
  direction: "left" | "right" = "left"
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    gsap.fromTo(
      ref.current,
      { opacity: 0, x: direction === "left" ? -60 : 60 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [direction]);

  return ref;
}

/**
 * Scale in animation on scroll
 */
export function useScaleIn<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    gsap.fromTo(
      ref.current,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return ref;
}

/**
 * Hero entrance animation (on page load, not scroll)
 */
export function useHeroAnimation<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    const el = ref.current;

    const headline = el.querySelector("[data-hero-headline]");
    const subtext = el.querySelector("[data-hero-subtext]");
    const cta = el.querySelector("[data-hero-cta]");
    const visual = el.querySelector("[data-hero-visual]");
    const smiley = el.querySelector("[data-hero-smiley]");

    if (headline) {
      tl.fromTo(headline, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 });
    }
    if (subtext) {
      tl.fromTo(subtext, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");
    }
    if (cta) {
      tl.fromTo(cta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3");
    }
    if (visual) {
      tl.fromTo(
        visual,
        { opacity: 0, x: 60, rotation: 10 },
        { opacity: 1, x: 0, rotation: 6, duration: 0.8 },
        "-=0.6"
      );
    }
    if (smiley) {
      tl.fromTo(
        smiley,
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "elastic.out(1, 0.5)" },
        "-=0.3"
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return ref;
}

/**
 * Count-up animation for metric numbers
 */
export function useCountUp<T extends HTMLElement>(
  target: number,
  suffix: string = ""
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) {
      if (ref.current) ref.current.textContent = `${target}${suffix}`;
      return;
    }

    const obj = { val: 0 };

    gsap.to(obj, {
      val: target,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        once: true,
      },
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = `${Math.round(obj.val)}${suffix}`;
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [target, suffix]);

  return ref;
}

/**
 * Parallax-lite effect for decorative elements
 */
export function useParallax<T extends HTMLElement>(speed: number = 0.3) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    gsap.to(ref.current, {
      y: () => speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [speed]);

  return ref;
}
