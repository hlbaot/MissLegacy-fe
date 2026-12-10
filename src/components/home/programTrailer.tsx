"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ProgramTrailerProps } from "@/src/types/trailer";
import "@/src/css/programTrailer.css";

/**
 * Editorial 16:9 Program Trailer section for the homepage:
 * - Renders a forest-green heritage placeholder when videoSrc is empty or fails to load.
 * - Renders an HTML5 <video> with IntersectionObserver scroll-play/pause when videoSrc is provided.
 */
export function ProgramTrailer({
  eyebrow = "MISS LEGACY 2027",
  title,
  videoSrc = null,
  posterSrc = null,
  autoPlay = true,
  muted = true,
  loop = false,
}: ProgramTrailerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const programmaticPauseRef = useRef(false);
  const hasEndedRef = useRef(false);
  const [hasVideoError, setHasVideoError] = useState(false);

  const normalizedSrc = typeof videoSrc === "string" ? videoSrc.trim() : "";
  const hasValidVideo = normalizedSrc.length > 0 && !hasVideoError;

  useEffect(() => {
    const section = sectionRef.current;
    const header = document.querySelector<HTMLElement>(".ml-header");
    if (!section || !header) {
      return;
    }

    const updateHeaderHeight = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      section.style.setProperty("--visible-header-height", `${height}px`);
    };

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  useEffect(() => {
    if (!hasValidVideo) {
      return;
    }

    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }

        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          if (
            autoPlay &&
            !prefersReducedMotion &&
            !userPausedRef.current &&
            !hasEndedRef.current &&
            video.paused
          ) {
            video.play().catch(() => {
              // Browser blocked autoplay; user can start playback via native controls.
            });
          }
        } else if (!entry.isIntersecting && !video.paused) {
          programmaticPauseRef.current = true;
          video.pause();
        }
      },
      { threshold: [0, 0.5] }
    );

    observer.observe(frame);

    return () => {
      observer.disconnect();
    };
  }, [hasValidVideo, autoPlay]);

  return (
    <section
      ref={sectionRef}
      id="trailer-chuong-trinh"
      aria-labelledby="program-trailer-heading"
      className="ml-trailer"
    >
      <div className="ml-trailer__container">
        <header className="ml-trailer__header">
          <p className="ml-trailer__eyebrow">{eyebrow}</p>
          <h2 id="program-trailer-heading" className="ml-trailer__heading">
            {title}
          </h2>
          <div className="ml-trailer__divider" aria-hidden="true">
            <span className="ml-trailer__divider-line" />
            <svg
              width="24"
              height="16"
              viewBox="0 0 24 16"
              fill="none"
              className="ml-trailer__divider-lotus"
            >
              <path
                d="M12 1C13.9 4.5 14.5 7.5 12 11C9.5 7.5 10.1 4.5 12 1Z"
                fill="currentColor"
              />
              <path
                d="M12 11C15.2 8.2 18.2 7.2 21.5 8.4C18.8 11.4 15.6 12.4 12 11Z"
                fill="currentColor"
                opacity="0.85"
              />
              <path
                d="M12 11C8.8 8.2 5.8 7.2 2.5 8.4C5.2 11.4 8.4 12.4 12 11Z"
                fill="currentColor"
                opacity="0.85"
              />
            </svg>
            <span className="ml-trailer__divider-line" />
          </div>
        </header>

        <div ref={frameRef} className="ml-trailer__frame">
          {hasValidVideo ? (
            <video
              ref={videoRef}
              src={normalizedSrc}
              poster={posterSrc || undefined}
              muted={muted}
              playsInline
              preload="metadata"
              controls
              loop={loop}
              className="ml-trailer__video"
              onPlay={() => {
                userPausedRef.current = false;
                hasEndedRef.current = false;
              }}
              onPause={() => {
                if (programmaticPauseRef.current) {
                  programmaticPauseRef.current = false;
                  return;
                }
                if (!videoRef.current?.ended) {
                  userPausedRef.current = true;
                }
              }}
              onEnded={() => {
                hasEndedRef.current = true;
              }}
              onSeeked={() => {
                if (videoRef.current && !videoRef.current.ended) {
                  hasEndedRef.current = false;
                }
              }}
              onError={() => {
                setHasVideoError(true);
              }}
            />
          ) : (
            <div
              className="ml-trailer__placeholder"
              role="img"
              aria-label={`${title} – Trailer sẽ sớm được cập nhật`}
            >
              <Image
                src="/logo_gold.png"
                alt=""
                width={468}
                height={936}
                className="ml-trailer__placeholder-logo"
                aria-hidden="true"
              />
              <div className="ml-trailer__play-emblem" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M8.5 6.5L18.5 12L8.5 17.5V6.5Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p className="ml-trailer__placeholder-text">
                Trailer sẽ sớm được cập nhật
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
