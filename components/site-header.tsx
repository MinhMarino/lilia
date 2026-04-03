"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { List, X } from "@phosphor-icons/react";

const navItems = [
  { href: "#home", label: "Trang chủ" },
  { href: "#features", label: "Tính năng" },
  { href: "#ai", label: "Trợ lý A.I" },
  { href: "#operations", label: "Vận hành" },
  { href: "#contact", label: "Liên hệ" },
] as const;

type NavItem = (typeof navItems)[number];

function useDocumentHash() {
  const [hash, setHash] = useState("");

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
        <div className="flex flex-1 items-center">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2 rounded-lg outline-none ring-[var(--ring)] ring-offset-2 ring-offset-[var(--background)] transition-colors duration-200 focus-visible:ring-2"
          >
            <Image
              src="/images/lilia-logo.png"
              alt="Logo"
              width={120}
              height={40}
              className="h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80"
              priority
            />
          </Link>
        </div>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Chính"
        >
          {navItems.map((item) => {
            const current = isNavCurrent(item.href, hash);
            return (
              <NavItemLink
                key={item.href + item.label}
                item={item}
                isCurrent={current}
                className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium outline-none ring-[var(--ring)] transition-colors duration-200 focus-visible:ring-2 ${current
                  ? "text-[var(--foreground)]"
                  : "text-[var(--foreground)]/80 hover:bg-[rgba(213,60,75,0.08)] hover:text-[var(--foreground)]"
                  }`}
              />
            );
          })}
        </nav>

        <div className="flex flex-1 items-center justify-end">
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
      </div>

      <div
        id={menuId}
        inert={!mobileOpen}
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[var(--header-border)] bg-white/80 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/65 transition-[max-height,opacity] duration-200 ease-out motion-reduce:transition-none md:hidden ${mobileOpen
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
                className={`cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium outline-none ring-[var(--ring)] transition-colors duration-200 focus-visible:ring-2 ${current
                  ? "w-full text-[var(--foreground)]"
                  : "text-[var(--foreground)]/90 hover:bg-[rgba(213,60,75,0.08)]"
                  }`}
                onNavigate={() => setMobileOpen(false)}
              />
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
