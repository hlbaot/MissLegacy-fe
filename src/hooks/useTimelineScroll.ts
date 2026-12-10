"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import type {
  TimelineEventStatus,
  TimelineMilestone,
} from "@/src/types/timeline.type";

const DEFAULT_HEADER_HEIGHT = 80;
const STICKY_GAP = 24;
const STAGGER_STEP_MS = 65;
const STAGGER_MAX_MS = 260;

const emptySubscribe = () => () => {};

/**
 * Returns today's ISO date string (YYYY-MM-DD) in Asia/Ho_Chi_Minh timezone.
 */
function getTodayInHoChiMinh(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

/**
 * Computes each milestone's real-time status strictly from explicit startDate / endDate
 * (never from UI dateLabel parsing or row index).
 * Returns "upcoming" during SSR/prerender (today === null) to prevent hydration mismatch.
 */
function computeEventStatuses(
  milestones: TimelineMilestone[],
  today: string | null
): TimelineEventStatus[] {
  if (!today) {
    return milestones.map(() => "upcoming");
  }

  return milestones.map((milestone) => {
    if (today < milestone.startDate) {
      return "upcoming";
    }
    if (today > milestone.endDate) {
      return "past";
    }
    return "ongoing";
  });
}

interface UseTimelineScrollResult {
  sectionRef: React.RefObject<HTMLElement | null>;
  listRef: React.RefObject<HTMLOListElement | null>;
  eventStatuses: TimelineEventStatus[];
}

/**
 * Decoupled Timeline controller managing two independent concerns:
 * 1. One-time Scroll Reveal (`hasRevealed`) via IntersectionObserver (never re-runs or dims on scroll).
 * 2. Real-time date status (`eventStatus`) in Asia/Ho_Chi_Minh via explicit startDate/endDate.
 * Also syncs `--timeline-sticky-top` with the actual `.ml-header` height.
 */
export function useTimelineScroll(
  milestones: TimelineMilestone[]
): UseTimelineScrollResult {
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const todayInHoChiMinh = useSyncExternalStore(
    emptySubscribe,
    getTodayInHoChiMinh,
    () => null
  );

  const eventStatuses = useMemo(
    () => computeEventStatuses(milestones, todayInHoChiMinh),
    [milestones, todayInHoChiMinh]
  );

  // Sync sticky left column top offset with actual Header height
  useEffect(() => {
    const syncStickyOffset = () => {
      const headerEl = document.querySelector<HTMLElement>(".ml-header");
      const measured = headerEl
        ? Math.round(headerEl.getBoundingClientRect().height)
        : DEFAULT_HEADER_HEIGHT;
      const headerHeight = measured > 0 ? measured : DEFAULT_HEADER_HEIGHT;

      if (sectionRef.current) {
        sectionRef.current.style.setProperty(
          "--timeline-sticky-top",
          `${headerHeight + STICKY_GAP}px`
        );
      }
    };

    syncStickyOffset();
    window.addEventListener("resize", syncStickyOffset, { passive: true });

    const headerEl = document.querySelector<HTMLElement>(".ml-header");
    let resizeObserver: ResizeObserver | null = null;
    if (headerEl && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(syncStickyOffset);
      resizeObserver.observe(headerEl);
    }

    return () => {
      window.removeEventListener("resize", syncStickyOffset);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list || typeof IntersectionObserver === "undefined") {
      return;
    }

    const items = Array.from(list.querySelectorAll<HTMLLIElement>(".ml-timeline__item"));
    const itemIndexes = new Map<Element, number>(items.map((item, index) => [item, index]));
    const dots = items.map((item) => item.querySelector<HTMLElement>(".ml-timeline__dot"));
    const intro = section.querySelector(".ml-timeline__intro");
    const footer = section.querySelector(".ml-timeline__footer");
    const parallaxQuery = window.matchMedia("(min-width: 1200px) and (prefers-reduced-motion: no-preference)");

    let furthest = items.reduce(
      (index, item, position) => item.dataset.revealed === "true" ? position : index,
      -1
    );
    let sectionInView = false;
    let frame: number | null = null;

    function updateRail() {
      const firstDot = dots[0];
      const lastDot = dots.at(-1);
      if (!firstDot || !lastDot || !list) return;

      const listTop = list.getBoundingClientRect().top;
      const center = (dot: HTMLElement) => {
        const rect = dot.getBoundingClientRect();
        return rect.top - listTop + rect.height / 2;
      };

      const start = center(firstDot);
      const span = Math.max(1, center(lastDot) - start);
      const reached = dots[furthest];
      const progress = reached ? Math.min(1, Math.max(0, (center(reached) - start) / span)) : 0;

      list.parentElement?.style.setProperty("--timeline-rail-span", `${span}px`);
      list.parentElement?.style.setProperty("--timeline-progress", String(progress));
      list.parentElement?.toggleAttribute("data-drawing", progress > 0);
    }

    function updateParallax() {
      frame = null;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const fraction = Math.min(1, Math.max(0, (innerHeight - rect.top) / (innerHeight + rect.height)));
      section.style.setProperty("--timeline-parallax", `${28 * fraction - 14}px`);
    }

    function scheduleParallax() {
      if (frame === null && sectionInView && parallaxQuery.matches) {
        frame = window.requestAnimationFrame(updateParallax);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      const entering: number[] = [];
      for (const entry of entries) {
        if (entry.target === section) {
          sectionInView = entry.isIntersecting;
        } else if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          const index = itemIndexes.get(target);
          if (index === undefined) {
            target.dataset.revealed = "true";
          } else {
            entering.push(index);
          }
          observer.unobserve(target);
        }
      }

      if (entering.length > 0) {
        entering.sort((a, b) => a - b).forEach((index, order) => {
          const item = items[index];
          item.style.setProperty("--reveal-delay", `${Math.min(order * STAGGER_STEP_MS, STAGGER_MAX_MS)}ms`);
          item.dataset.revealed = "true";
          furthest = Math.max(furthest, index);
        });
        updateRail();
      }

      scheduleParallax();
    }, { threshold: 0.08, rootMargin: "-64px 0px 0px 0px" });

    section.dataset.motion = "ready";
    updateRail();
    observer.observe(section);
    for (const target of [intro, ...items, footer]) {
      if (target instanceof HTMLElement && target.dataset.revealed !== "true") {
        observer.observe(target);
      }
    }

    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateRail);
    resizeObserver?.observe(list);
    items.forEach((item) => resizeObserver?.observe(item));
    window.addEventListener("resize", updateRail, { passive: true });
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    parallaxQuery.addEventListener("change", scheduleParallax);

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateRail);
      window.removeEventListener("scroll", scheduleParallax);
      parallaxQuery.removeEventListener("change", scheduleParallax);
      if (frame !== null) window.cancelAnimationFrame(frame);
      delete section.dataset.motion;
    };
  }, [milestones]);

  return { sectionRef, listRef, eventStatuses };
}
