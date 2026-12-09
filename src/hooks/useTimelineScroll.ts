"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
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
  setItemRef: (index: number) => (node: HTMLLIElement | null) => void;
  revealedMap: Record<string, boolean>;
  isRailRevealed: boolean;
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
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [isRailRevealed, setIsRailRevealed] = useState(false);

  const todayInHoChiMinh = useSyncExternalStore(
    emptySubscribe,
    getTodayInHoChiMinh,
    () => null
  );

  const eventStatuses = useMemo(
    () => computeEventStatuses(milestones, todayInHoChiMinh),
    [milestones, todayInHoChiMinh]
  );

  const setItemRef = useCallback(
    (index: number) => (node: HTMLLIElement | null) => {
      itemRefs.current[index] = node;
    },
    []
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

  // One-time Scroll Reveal via IntersectionObserver
  useEffect(() => {
    if (milestones.length === 0) {
      return;
    }

    const revealAllFallback = () => {
      const all: Record<string, boolean> = {};
      for (const milestone of milestones) {
        all[milestone.id] = true;
      }
      setRevealedMap(all);
      setIsRailRevealed(true);
    };

    if (typeof IntersectionObserver === "undefined") {
      revealAllFallback();
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      revealAllFallback();
      return;
    }

    const itemObserver = new IntersectionObserver(
      (entries, observer) => {
        const newlyRevealedIds: string[] = [];
        let batchOrder = 0;

        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const target = entry.target as HTMLLIElement;
          const id = target.dataset.milestoneId;
          if (id) {
            const delayMs = Math.min(
              batchOrder * STAGGER_STEP_MS,
              STAGGER_MAX_MS
            );
            target.style.setProperty("--reveal-delay", `${delayMs}ms`);
            newlyRevealedIds.push(id);
            batchOrder += 1;
          }

          // Stop observing once revealed so animation runs strictly once
          observer.unobserve(target);
        }

        if (newlyRevealedIds.length > 0) {
          setIsRailRevealed(true);
          setRevealedMap((prev) => {
            let changed = false;
            const next = { ...prev };
            for (const id of newlyRevealedIds) {
              if (!next[id]) {
                next[id] = true;
                changed = true;
              }
            }
            return changed ? next : prev;
          });
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    for (let i = 0; i < milestones.length; i += 1) {
      const node = itemRefs.current[i];
      if (node) {
        itemObserver.observe(node);
      }
    }

    let railObserver: IntersectionObserver | null = null;
    if (listRef.current) {
      railObserver = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setIsRailRevealed(true);
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.05 }
      );
      railObserver.observe(listRef.current);
    }

    return () => {
      itemObserver.disconnect();
      if (railObserver) {
        railObserver.disconnect();
      }
    };
  }, [milestones]);

  return {
    sectionRef,
    listRef,
    setItemRef,
    revealedMap,
    isRailRevealed,
    eventStatuses,
  };
}
