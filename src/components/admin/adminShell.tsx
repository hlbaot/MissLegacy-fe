"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminSeed } from "@/src/data/seeds/admin/admin.seed";
import type { AdminRole } from "@/src/types/admin/admin.type";
import "@/src/css/admin/admin.css";

interface AdminShellProps {
  children: ReactNode;
}

/**
 * Dedicated Admin/CMS shell with Forest Green sidebar, role preview switcher, and responsive mobile drawer.
 */
export function AdminShell({ children }: AdminShellProps) {
  const pathname = usePathname();
  const [activeRole, setActiveRole] = useState<AdminRole>("Super Admin");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isMobileNavOpen) {
        setIsMobileNavOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileNavOpen]);

  const visibleNavItems = adminSeed.navigation.filter((item) =>
    item.allowedRoles.includes(activeRole)
  );

  const navList = (
    <nav aria-label="Menu quản trị CMS">
      <ul className="ml-admin__nav-list">
        {visibleNavItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <li key={item.slug}>
              <Link
                href={item.href}
                className={`ml-admin__nav-link ${
                  isActive ? "ml-admin__nav-link--active" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsMobileNavOpen(false)}
              >
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <div className="ml-admin">
      <aside className="ml-admin__sidebar" aria-label="Thanh bên quản trị">
        <Link href="/admin" className="ml-admin__brand">
          <Image
            src="/logo_gold.png"
            alt="Miss Legacy CMS"
            width={468}
            height={936}
            className="ml-admin__logo"
          />
          <div>
            <p className="ml-admin__brand-title">Miss Legacy</p>
            <p className="ml-admin__brand-sub">CMS & Quản trị (Preview)</p>
          </div>
        </Link>

        {navList}

        <Link href="/" className="ml-admin__nav-link">
          ← Về trang công khai
        </Link>
      </aside>

      {isMobileNavOpen ? (
        <div
          className="ml-dialog-backdrop"
          role="presentation"
          onClick={() => setIsMobileNavOpen(false)}
        >
          <div
            className="ml-admin__drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu quản trị"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="ml-admin__topbar-left">
              <span className="ml-admin__brand-title">Miss Legacy CMS</span>
              <button
                type="button"
                className="ml-admin__mobile-toggle"
                aria-label="Đóng menu quản trị"
                onClick={() => setIsMobileNavOpen(false)}
              >
                ✕
              </button>
            </div>
            {navList}
            <Link href="/" className="ml-admin__nav-link">
              ← Về trang công khai
            </Link>
          </div>
        </div>
      ) : null}

      <div className="ml-admin__main">
        <header className="ml-admin__topbar">
          <div className="ml-admin__topbar-left">
            <button
              type="button"
              className="ml-admin__mobile-toggle"
              aria-label="Mở menu quản trị"
              aria-expanded={isMobileNavOpen}
              onClick={() => setIsMobileNavOpen(true)}
            >
              ☰
            </button>
            <span className="ml-form-field__label">
              Hệ thống Quản trị Miss Legacy (UI Preview)
            </span>
          </div>

          <div className="ml-admin__role-bar">
            <label htmlFor="admin-role-select" className="ml-form-field__hint">
              Vai trò xem trước:
            </label>
            <select
              id="admin-role-select"
              className="ml-admin__role-select"
              value={activeRole}
              onChange={(event) =>
                setActiveRole(event.target.value as AdminRole)
              }
            >
              {adminSeed.roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
        </header>

        <main className="ml-admin__content">{children}</main>
      </div>
    </div>
  );
}
