"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function GlobalNav() {
  const [open, setOpen] = useState(false);

  // Lock scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        open ? "bg-white" : "glass border-b border-black/[0.06]",
      )}
    >
      <nav
        aria-label="Global"
        className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-5"
      >
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-[-0.01em] text-ink"
          aria-label={`${siteConfig.name}, home`}
        >
          {siteConfig.name}
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-[12.5px] text-ink/80 transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-action px-3.5 py-[5px] text-[12.5px] font-medium text-white transition-colors hover:bg-action-hover"
            >
              Résumé
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 flex h-10 w-10 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-[18px]">
            <span
              className={cn(
                "absolute left-0 block h-[1.5px] w-full rounded bg-ink transition-transform duration-300",
                open ? "top-[5px] rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 block h-[1.5px] w-full rounded bg-ink transition-transform duration-300",
                open ? "top-[5px] -rotate-45" : "top-[10px]",
              )}
            />
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-12 bottom-0 overflow-y-auto bg-white px-10 pt-6 md:hidden"
      >
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-[28px] font-semibold tracking-[-0.02em] text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-[28px] font-semibold tracking-[-0.02em] text-action"
            >
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
