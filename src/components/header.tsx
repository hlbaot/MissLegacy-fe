"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Container } from "@/src/components/common";
import type { HeaderAction, HeaderConfig, NavItem } from "@/src/types/layout.type";
import "@/src/css/header.css";

interface HeaderProps {
  config: HeaderConfig;
}

function renderActionButton(
  action: HeaderAction,
  variant: "primary" | "tertiary",
  size: "sm" | "md",
  fullWidth = false
) {
  if (!action.enabled) {
    return null;
  }

  return (
    <Button
      variant={variant}
      size={size}
      tone="on-dark"
      href={action.isAvailable && action.href ? action.href : undefined}
      disabled={!action.isAvailable || !action.href}
      fullWidth={fullWidth}
      title={action.statusNote}
    >
      {action.label}
    </Button>
  );
}

/**
 * Global responsive site header with desktop dropdown navigation and accessible mobile drawer.
 */
export function Header({ config }: HeaderProps) {
  const pathname = usePathname();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (openDropdownId) {
        const trigger = dropdownTriggerRefs.current[openDropdownId];
        setOpenDropdownId(null);
        trigger?.focus();
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        openDropdownId &&
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownId(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen, openDropdownId]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleFocusTrap(event: KeyboardEvent) {
      if (event.key !== "Tab" || !drawerRef.current) {
        return;
      }

      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleFocusTrap);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleFocusTrap);
    };
  }, [isMobileMenuOpen]);

  function isRouteActive(item: NavItem): boolean {
    if (item.isAvailable && item.href) {
      return pathname === item.href;
    }
    if (item.children) {
      return item.children.some((child) => isRouteActive(child));
    }
    return false;
  }

  return (
    <>
      <a href="#main-content" className="ml-skip-link">
        Bỏ qua đến nội dung chính
      </a>

      <header className="ml-header">
        <Container size="large">
          <div className="ml-header__inner" ref={navContainerRef}>
            <Link
              href="/"
              className="ml-header__brand"
              aria-label={config.logo.alt}
            >
              <Image
                src={config.logo.src}
                alt={config.logo.alt}
                width={config.logo.width}
                height={config.logo.height}
                className="ml-header__logo-img"
                priority
              />
              <span className="ml-header__brand-text">
                <span className="ml-header__brand-title">Miss Legacy</span>
                <span className="ml-header__brand-tagline">
                  {config.logo.tagline}
                </span>
              </span>
            </Link>

            <nav className="ml-header__nav" aria-label="Điều hướng chính">
              <ul className="ml-header__nav-list">
                {config.navigation.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isDropdownOpen = openDropdownId === item.id;
                  const active = isRouteActive(item);

                  if (hasChildren && item.children) {
                    return (
                      <li key={item.id} className="ml-header__nav-item">
                        <button
                          ref={(el) => {
                            dropdownTriggerRefs.current[item.id] = el;
                          }}
                          type="button"
                          className="ml-header__nav-trigger"
                          aria-expanded={isDropdownOpen}
                          aria-haspopup="true"
                          onClick={() =>
                            setOpenDropdownId((prev) =>
                              prev === item.id ? null : item.id
                            )
                          }
                        >
                          <span>{item.label}</span>
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M4 6L8 10L12 6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>

                        {isDropdownOpen ? (
                          <ul className="ml-header__dropdown" role="menu">
                            {item.children.map((child) => (
                              <li key={child.id} role="none">
                                {child.isAvailable && child.href ? (
                                  <Link
                                    href={child.href}
                                    role="menuitem"
                                    className="ml-header__dropdown-link"
                                    aria-current={
                                      pathname === child.href ? "page" : undefined
                                    }
                                    onClick={() => setOpenDropdownId(null)}
                                  >
                                    {child.label}
                                  </Link>
                                ) : (
                                  <span
                                    role="menuitem"
                                    aria-disabled="true"
                                    className="ml-header__dropdown-disabled"
                                    title="Trang đang được cập nhật"
                                  >
                                    <span>{child.label}</span>
                                    <span className="ml-mobile-drawer__badge">
                                      Sắp ra mắt
                                    </span>
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    );
                  }

                  return (
                    <li key={item.id} className="ml-header__nav-item">
                      {item.isAvailable && item.href ? (
                        <Link
                          href={item.href}
                          className={`ml-header__nav-link ${
                            active ? "ml-header__nav-link--active" : ""
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span
                          className="ml-header__nav-disabled"
                          aria-disabled="true"
                          title="Trang đang được cập nhật"
                        >
                          {item.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="ml-header__actions">
              {renderActionButton(config.loginAction, "tertiary", "sm")}
              {renderActionButton(config.primaryCta, "primary", "sm")}
            </div>

            <div className="ml-header__mobile-controls">
              <div className="ml-header__mobile-cta">
                {renderActionButton(config.primaryCta, "primary", "sm")}
              </div>
              <button
                ref={menuButtonRef}
                type="button"
                className="ml-header__menu-btn"
                aria-expanded={isMobileMenuOpen}
                aria-controls="ml-mobile-drawer"
                aria-label="Mở menu điều hướng"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 7H20M4 12H20M4 17H20"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </Container>
      </header>

      <div
        className={`ml-mobile-backdrop ${
          isMobileMenuOpen ? "ml-mobile-backdrop--open" : ""
        }`}
        aria-hidden="true"
        onClick={() => {
          setIsMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
      />

      <div
        ref={drawerRef}
        id="ml-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu điều hướng"
        aria-hidden={!isMobileMenuOpen}
        className={`ml-mobile-drawer ${
          isMobileMenuOpen ? "ml-mobile-drawer--open" : ""
        }`}
      >
        <div className="ml-mobile-drawer__header">
          <span className="ml-mobile-drawer__title">Miss Legacy</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="ml-mobile-drawer__close"
            aria-label="Đóng menu điều hướng"
            onClick={() => {
              setIsMobileMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="ml-mobile-drawer__nav" aria-label="Điều hướng di động">
          <ul className="ml-mobile-drawer__list">
            {config.navigation.map((item) => {
              if (item.children?.length) {
                return (
                  <li key={item.id}>
                    <span className="ml-mobile-drawer__group-label">
                      {item.label}
                    </span>
                    <ul className="ml-mobile-drawer__sublist">
                      {item.children.map((child) => (
                        <li key={child.id}>
                          {child.isAvailable && child.href ? (
                            <Link
                              href={child.href}
                              className={`ml-mobile-drawer__link ${
                                pathname === child.href
                                  ? "ml-mobile-drawer__link--active"
                                  : ""
                              }`}
                              aria-current={
                                pathname === child.href ? "page" : undefined
                              }
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ) : (
                            <span
                              className="ml-mobile-drawer__disabled"
                              aria-disabled="true"
                            >
                              <span>{child.label}</span>
                              <span className="ml-mobile-drawer__badge">
                                Sắp ra mắt
                              </span>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  {item.isAvailable && item.href ? (
                    <Link
                      href={item.href}
                      className={`ml-mobile-drawer__link ${
                        pathname === item.href
                          ? "ml-mobile-drawer__link--active"
                          : ""
                      }`}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className="ml-mobile-drawer__disabled"
                      aria-disabled="true"
                    >
                      <span>{item.label}</span>
                      <span className="ml-mobile-drawer__badge">
                        Sắp ra mắt
                      </span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-mobile-drawer__actions">
          {renderActionButton(config.loginAction, "tertiary", "md", true)}
          {renderActionButton(config.primaryCta, "primary", "md", true)}
        </div>
      </div>
    </>
  );
}
