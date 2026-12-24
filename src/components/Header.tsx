"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import { Button } from "./Button";

/** A frosted pill floating over the page, so photographs run up behind it. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // A deeper shadow once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: no page scroll behind it, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header light fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-[clamp(40px,8.33vw,120px)] md:pt-5" data-solid={scrolled || open}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-forest"
      >
        Skip to content
      </a>
      <div className="head-pill relative z-10 mx-auto flex h-[60px] max-w-[1200px] items-center justify-between gap-6 pr-2 pl-5 md:pl-6">
        <Logo tone="forest" compact />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} className="head-link py-2">
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <Button href="/booking" variant="accent" small>
            Book an experience
          </Button>
        </div>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full text-forest transition-colors hover:bg-forest/8 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" stroke="currentColor" strokeWidth="1.4">
            {open ? <path d="M2 0l14 14M16 0L2 14" /> : <path d="M0 2h18M0 12h18" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        data-open={open}
        inert={!open}
        className="menu-panel fixed inset-0 overflow-y-auto bg-stone pt-[96px] lg:hidden"
      >
        <ul className="wrap pb-10">
          {nav.map((item, i) => (
            <li key={item.href} className="menu-item" style={{ ["--i" as string]: i }}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block border-b border-forest/12 py-5 font-display text-[34px] leading-10 text-forest"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="menu-item pt-8" style={{ ["--i" as string]: nav.length }}>
            <Button href="/booking" variant="accent" className="w-full">
              Book an experience
            </Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
