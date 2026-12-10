"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { JudgesMentorsProps } from "@/src/types/judgesMentors";
import "@/src/css/judgesMentors.css";

const MARQUEE_SPEED_PX_PER_SEC = 40;
const DUPLICATE_COPIES = [1, 2] as const;

function normalizeOffset(value: number, setWidth: number): number {
  if (setWidth <= 0) {
    return 0;
  }
  return ((value % setWidth) + setWidth) % setWidth;
}

/**
 * Editorial "Ban Giám khảo & Mentor" section for the homepage:
 * - Full-bleed heritage background with transparent cutout portraits aligned on a shared baseline.
 * - Seamless infinite horizontal marquee driven by requestAnimationFrame + translate3d
 *   (no per-frame React state updates) with hover pause, mouse drag, touch swipe,
 *   viewport visibility pause/resume, and prefers-reduced-motion support.
 */
export function JudgesMentors({ data }: JudgesMentorsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLUListElement>(null);

  const [hasRevealed, setHasRevealed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [visibleHeaderHeight, setVisibleHeaderHeight] = useState<number | null>(
    null
  );

  const hasRevealedRef = useRef(false);
  const isEntrancePlayingRef = useRef(false);
  const isInViewportRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isReducedMotionRef = useRef(false);

  const offsetRef = useRef(0);
  const setWidthRef = useRef(0);
  const resumeAfterRef = useRef(0);

  const dragStateRef = useRef<{
    pointerId: number | null;
    pointerType: string;
    startX: number;
    startY: number;
    startOffset: number;
    locked: boolean;
  }>({
    pointerId: null,
    pointerType: "",
    startX: 0,
    startY: 0,
    startOffset: 0,
    locked: false,
  });

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  }, []);

  // Sync dynamic visible header height so the section fits 1 viewport on desktop/laptop
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".ml-header");
    if (!header) {
      return;
    }

    const announcement = document.querySelector<HTMLElement>(".ml-announcement");

    const updateHeaderHeight = () => {
      let totalHeight = Math.ceil(header.getBoundingClientRect().height);
      if (announcement) {
        const annStyle = window.getComputedStyle(announcement);
        if (annStyle.position === "sticky" || annStyle.position === "fixed") {
          totalHeight += Math.ceil(announcement.getBoundingClientRect().height);
        }
      }
      if (totalHeight > 0) {
        setVisibleHeaderHeight((prev) =>
          prev === totalHeight ? prev : totalHeight
        );
      }
    };

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    if (announcement) {
      observer.observe(announcement);
    }
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  // Measure single-group width and preserve seamless offset across resizes
  useEffect(() => {
    const group = firstGroupRef.current;
    if (!group) {
      return;
    }

    const measure = () => {
      const nextWidth = group.getBoundingClientRect().width;
      if (nextWidth > 0) {
        const prevWidth = setWidthRef.current;
        setWidthRef.current = nextWidth;
        if (prevWidth > 0 && prevWidth !== nextWidth) {
          offsetRef.current = normalizeOffset(
            (offsetRef.current / prevWidth) * nextWidth,
            nextWidth
          );
        } else {
          offsetRef.current = normalizeOffset(offsetRef.current, nextWidth);
        }
        applyTransform();
      }
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(group);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [applyTransform]);

  // Track prefers-reduced-motion media query
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      isReducedMotionRef.current = mql.matches;
      if (mql.matches) {
        isEntrancePlayingRef.current = false;
      }
    };

    syncPreference();
    mql.addEventListener("change", syncPreference);
    return () => {
      mql.removeEventListener("change", syncPreference);
    };
  }, []);

  // One-time scroll reveal + viewport visibility pause/resume + rAF marquee loop
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      return;
    }

    let rafId: number | null = null;
    let lastTimestamp = 0;

    const tick = (now: number) => {
      if (!isInViewportRef.current) {
        rafId = null;
        return;
      }

      if (lastTimestamp === 0) {
        lastTimestamp = now;
      }

      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      const canAutoplay =
        hasRevealedRef.current &&
        !isEntrancePlayingRef.current &&
        !isReducedMotionRef.current &&
        !isHoveredRef.current &&
        !dragStateRef.current.locked &&
        now >= resumeAfterRef.current &&
        setWidthRef.current > 0;

      if (canAutoplay) {
        offsetRef.current = normalizeOffset(
          offsetRef.current + MARQUEE_SPEED_PX_PER_SEC * dt,
          setWidthRef.current
        );
        applyTransform();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }

        isInViewportRef.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          if (!hasRevealedRef.current) {
            hasRevealedRef.current = true;
            isEntrancePlayingRef.current = !isReducedMotionRef.current;
            setHasRevealed(true);
          }
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      stopLoop();
    };
  }, [applyTransform]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      isHoveredRef.current = true;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      isHoveredRef.current = false;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) {
      return;
    }

    dragStateRef.current = {
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      startOffset: offsetRef.current,
      locked: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (drag.pointerId !== e.pointerId) {
      return;
    }

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.locked) {
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        drag.locked = true;
        setIsDragging(true);
        try {
          viewportRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      } else if (
        drag.pointerType !== "mouse" &&
        Math.abs(dy) > 8 &&
        Math.abs(dy) > Math.abs(dx)
      ) {
        // Yield to native vertical page scrolling on touch devices
        drag.pointerId = null;
        return;
      } else {
        return;
      }
    }

    const setWidth = setWidthRef.current;
    if (setWidth > 0) {
      offsetRef.current = normalizeOffset(drag.startOffset - dx, setWidth);
      applyTransform();
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (drag.pointerId !== e.pointerId) {
      return;
    }

    if (drag.locked) {
      try {
        viewportRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer was not captured
      }
      setIsDragging(false);
      resumeAfterRef.current = performance.now() + 280;
    }

    drag.pointerId = null;
    drag.locked = false;
  };

  const sectionStyle = {
    backgroundImage: `url("${data.backgroundSrc}")`,
    ...(visibleHeaderHeight !== null
      ? { "--visible-header-height": `${visibleHeaderHeight}px` }
      : {}),
  } as React.CSSProperties;

  return (
    <section
      ref={sectionRef}
      id="ban-giam-khao-mentor"
      aria-labelledby="judges-mentors-heading"
      className={`ml-jm${hasRevealed ? " ml-jm--revealed" : ""}`}
      style={sectionStyle}
    >
      <div className="ml-jm__inner">
        <header className="ml-jm__header">
          <div className="ml-jm__eyebrow-wrap">
            <span
              className="ml-jm__eyebrow-line ml-jm__eyebrow-line--left"
              aria-hidden="true"
            />
            <p className="ml-jm__eyebrow">{data.eyebrow}</p>
            <span
              className="ml-jm__eyebrow-line ml-jm__eyebrow-line--right"
              aria-hidden="true"
            />
          </div>

          <h2 id="judges-mentors-heading" className="ml-jm__heading">
            {data.heading}
          </h2>

          <div className="ml-jm__divider" aria-hidden="true">
            <span className="ml-jm__divider-line ml-jm__divider-line--left" />
            <svg
              className="ml-jm__divider-lotus"
              width="36"
              height="22"
              viewBox="0 0 36 22"
              fill="none"
            >
              <path
                d="M18 2.2C20.2 6.2 20.8 10.2 18 14.5C15.2 10.2 15.8 6.2 18 2.2Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M18 14.5C21.2 10.5 24.4 8.2 27.6 7.8C26.4 11.8 23.4 14.8 18 15.6"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 14.5C14.8 10.5 11.6 8.2 8.4 7.8C9.6 11.8 12.6 14.8 18 15.6"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 15.6C22.4 14.4 26.8 14 31.2 14.8C27.8 17.8 23.2 18.8 18 17.6"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
              <path
                d="M18 15.6C13.6 14.4 9.2 14 4.8 14.8C8.2 17.8 12.8 18.8 18 17.6"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
            </svg>
            <span className="ml-jm__divider-line ml-jm__divider-line--right" />
          </div>
        </header>

        <div
          className="ml-jm__stage"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) {
              isEntrancePlayingRef.current = false;
            }
          }}
        >
          <div
            ref={viewportRef}
            className={`ml-jm__viewport${isDragging ? " ml-jm__viewport--dragging" : ""}`}
            role="region"
            aria-roledescription="carousel"
            aria-label="Danh sách Ban Giám khảo và Mentor"
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            <div ref={trackRef} className="ml-jm__track">
              {/* Primary accessible list */}
              <ul ref={firstGroupRef} className="ml-jm__group" role="list">
                {data.members.map((member) => (
                  <li key={member.id} className="ml-jm__item">
                    <article className="ml-jm__member">
                      <div className="ml-jm__portrait-box">
                        <Image
                          src={member.imageSrc}
                          alt={`${member.name} – ${member.role}`}
                          width={1024}
                          height={1536}
                          sizes="(max-width: 767px) 62vw, (max-width: 1023px) 32vw, 20vw"
                          className="ml-jm__portrait"
                          loading="eager"
                          draggable={false}
                        />
                      </div>
                      <div className="ml-jm__info">
                        <h3 className="ml-jm__name">{member.name}</h3>
                        <p className="ml-jm__role">{member.role}</p>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>

              {/* Duplicate visual groups for seamless infinite loop (hidden from AT & tab order) */}
              {DUPLICATE_COPIES.map((copyIndex) => (
                <div
                  key={`clone-${copyIndex}`}
                  className="ml-jm__group"
                  aria-hidden="true"
                >
                  {data.members.map((member) => (
                    <div
                      key={`clone-${copyIndex}-${member.id}`}
                      className="ml-jm__item"
                    >
                      <div className="ml-jm__member">
                        <div className="ml-jm__portrait-box">
                          <Image
                            src={member.imageSrc}
                            alt=""
                            width={1024}
                            height={1536}
                            sizes="(max-width: 767px) 62vw, (max-width: 1023px) 32vw, 20vw"
                            className="ml-jm__portrait"
                            loading="eager"
                            draggable={false}
                          />
                        </div>
                        <div className="ml-jm__info">
                          <span className="ml-jm__name">{member.name}</span>
                          <span className="ml-jm__role">{member.role}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
