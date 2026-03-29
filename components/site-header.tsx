"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { List, X } from "@phosphor-icons/react";

const navItems = [
  { href: "#home", label: "Trang chủ" },
  { href: "#features", label: "Nền tảng" },
  { href: "#ai", label: "Trợ lý A.I" },
  { href: "#operations", label: "Vận hành" },
  { href: "#contact", label: "Liên hệ" },
] as const;

type NavItem = (typeof navItems)[number];

function useDocumentHash() {
  const [hash, setHash] = useState(() =>
    typeof window !== "undefined" ? window.location.hash : ""
  );

  useEffect(() => {
    const read = () => setHash(window.location.hash);
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  return hash;
}

function isNavCurrent(itemHref: string, hash: string) {
  const h = hash.toLowerCase();
  if (itemHref === "#home") return h === "" || h === "#" || h === "#home";
  return h === itemHref.toLowerCase();
}

function NavItemLink({
  item,
  isCurrent,
  className,
  onNavigate,
}: {
  item: NavItem;
  isCurrent: boolean;
  className: string;
  onNavigate?: () => void;
}) {
  const mergedClassName = isCurrent
    ? `${className} border border-[var(--header-border)] bg-[rgba(213,60,75,0.12)] font-semibold text-[var(--primary)]`
    : className;

  const link = (
    <Link
      href={item.href}
      className={mergedClassName}
      aria-current={isCurrent ? "page" : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  );

  return link;
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();
  const reduceMotion = useReducedMotion();
  const hash = useDocumentHash();

  return (
    <motion.header
      className="sticky top-0 z-50 bg-white/90 px-4 pt-4 backdrop-blur-md supports-[backdrop-filter]:bg-white/75 sm:px-6 lg:px-8"
      initial={reduceMotion ? false : { y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "tween", duration: 0.85, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-[var(--header-border)] bg-white/75 px-4 py-3 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/60 transition-shadow duration-200">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 rounded-lg outline-none ring-[var(--ring)] ring-offset-2 ring-offset-[var(--background)] transition-colors duration-200 focus-visible:ring-2"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-white transition-colors duration-200 group-hover:bg-[var(--primary-hover)]"
            aria-hidden
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <path
                d="M12 3 2 8l10 5 10-5-10-5Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path
                d="M2 8v6c0 2.5 4 4.5 10 4.5s10-2 10-4.5V8"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M12 13v6.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
            EduLearn
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Chính"
        >
          {navItems.map((item) => {
            const current = isNavCurrent(item.href, hash);
            return (
              <NavItemLink
                key={item.href + item.label}
                item={item}
                isCurrent={current}
                className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-medium outline-none ring-[var(--ring)] transition-colors duration-200 focus-visible:ring-2 ${
                  current
                    ? "text-[var(--foreground)]"
                    : "text-[var(--foreground)]/80 hover:bg-[rgba(213,60,75,0.08)] hover:text-[var(--foreground)]"
                }`}
              />
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <Link
            href="#signin"
            className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-[var(--foreground)]/90 outline-none ring-[var(--ring)] transition-colors duration-200 hover:bg-[rgba(213,60,75,0.08)] focus-visible:ring-2"
          >
            Đăng nhập
          </Link>
          <Link
            href="#signup"
            className="cursor-pointer rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white outline-none ring-[var(--ring)] transition-colors duration-200 hover:bg-[var(--primary-hover)] focus-visible:ring-2"
          >
            Đăng ký
          </Link>
        </div>

        <button
          type="button"
          className="cursor-pointer rounded-lg p-2 text-[var(--foreground)] outline-none ring-[var(--ring)] transition-colors duration-200 hover:bg-[rgba(213,60,75,0.08)] focus-visible:ring-2 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" weight="bold" aria-hidden />
          ) : (
            <List className="h-6 w-6" weight="bold" aria-hidden />
          )}
        </button>
      </div>

      <div
        id={menuId}
        inert={!mobileOpen}
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[var(--header-border)] bg-white/80 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/65 transition-[max-height,opacity] duration-200 ease-out motion-reduce:transition-none md:hidden ${
          mobileOpen
            ? "max-h-96 opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-1 p-3" aria-label="Di động">
          {navItems.map((item) => {
            const current = isNavCurrent(item.href, hash);
            return (
              <NavItemLink
                key={`m-${item.href}-${item.label}`}
                item={item}
                isCurrent={current}
                className={`cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium outline-none ring-[var(--ring)] transition-colors duration-200 focus-visible:ring-2 ${
                  current
                    ? "w-full text-[var(--foreground)]"
                    : "text-[var(--foreground)]/90 hover:bg-[rgba(213,60,75,0.08)]"
                }`}
                onNavigate={() => setMobileOpen(false)}
              />
            );
          })}
          <div className="mt-2 flex flex-col gap-2 border-t border-[var(--header-border)] pt-3">
            <Link
              href="#signin"
              className="cursor-pointer rounded-lg px-3 py-2.5 text-center text-sm font-medium text-[var(--foreground)] outline-none ring-[var(--ring)] transition-colors duration-200 hover:bg-[rgba(213,60,75,0.08)] focus-visible:ring-2"
              onClick={() => setMobileOpen(false)}
            >
              Đăng nhập
            </Link>
            <Link
              href="#signup"
              className="cursor-pointer rounded-lg bg-[var(--primary)] px-3 py-2.5 text-center text-sm font-semibold text-white outline-none ring-[var(--ring)] transition-colors duration-200 hover:bg-[var(--primary-hover)] focus-visible:ring-2"
              onClick={() => setMobileOpen(false)}
            >
              Đăng ký
            </Link>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
