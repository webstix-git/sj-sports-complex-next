"use client";

import { useEffect, useRef, useState } from "react";

type SiteHeaderProps = {
  /** When true, nav uses #anchors and scroll-solid behavior. When false, links go to /# and header stays solid. */
  home?: boolean;
};

type NavItem = { href: string; label: string };

const nav: readonly NavItem[] = [
  { href: "vision", label: "Vision" },
  { href: "story", label: "Our Story" },
  { href: "testimonials", label: "Testimonials" },
  { href: "park", label: "The Park" },
  { href: "gallery", label: "Gallery" },
  { href: "faq", label: "FAQ" },
  { href: "contact", label: "Contact" },
];

const spyTargets = [
  "vision",
  "story",
  "testimonials",
  "miracle",
  "park",
  "gallery",
  "location",
  "faq",
  "contact",
] as const;

export default function SiteHeader({ home = false }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const headInnerRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledSolid, setScrolledSolid] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const solid = !home || scrolledSolid;

  useEffect(() => {
    if (!home) {
      const lg = logoRef.current;
      const hi = headInnerRef.current;
      if (lg) {
        lg.style.height = "96px";
      }
      if (hi) hi.style.minHeight = "0";
      return;
    }

    let raf = 0;
    const tick = () => {
      raf = 0;
      const hero = document.getElementById("top");
      const top = hero ? hero.getBoundingClientRect().top : 0;
      const nextSolid = top < -60;
      setScrolledSolid(nextSolid);
      const lg = logoRef.current;
      const hi = headInnerRef.current;
      if (lg) {
        const narrow = window.matchMedia("(max-width: 1024px)").matches;
        if (!narrow) {
          lg.style.height = nextSolid ? "96px" : "192px";
        } else {
          lg.style.height = "";
        }
      }
      if (hi) hi.style.minHeight = "0";

      const headerH = headerRef.current?.offsetHeight ?? 88;
      const marker = headerH + 24;
      let current = "";
      for (const id of spyTargets) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    raf = requestAnimationFrame(tick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("scroll", onScroll, { capture: true } as AddEventListenerOptions);
      window.removeEventListener("resize", onScroll);
    };
  }, [home]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const link = (id: string) => (home ? `#${id}` : `/#${id}`);
  const homeHref = home ? "#top" : "/";
  const headerSolid = solid || menuOpen;
  const ink = "#fff";

  return (
    <header
      ref={headerRef}
      className={`site-header${solid ? " is-sticky" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 30,
        background: headerSolid ? "#00214D" : "transparent",
        color: ink,
        borderBottom: headerSolid ? "1px solid rgba(255,255,255,.1)" : "0",
        boxShadow: headerSolid ? "0 10px 28px rgba(0,0,0,.28)" : "none",
        transition: "background .3s ease,box-shadow .3s ease,border-color .3s ease,color .3s ease",
      }}
    >
      <div
        ref={headInnerRef}
        className="site-header-inner"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: solid ? "12px 28px" : "8px 28px 12px",
          minHeight: "0",
          transition: "min-height .3s ease,padding .3s ease",
          display: "grid",
          gridTemplateColumns: "auto minmax(0,1fr)",
          alignItems: solid ? "center" : "flex-start",
          gap: solid ? "28px" : "16px",
        }}
      >
        <a
          href={homeHref}
          aria-label="St. Joseph Youth Sports Foundation home"
          className="site-brand"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "0",
            marginLeft: 0,
            zIndex: 2,
            color: "inherit",
            minWidth: 0,
          }}
          data-hover='{"opacity": ".95"}'
          onClick={() => setMenuOpen(false)}
        >
          <img
            ref={logoRef}
            src="/images/logo.png"
            alt="St. Joseph Youth Sports Foundation logo"
            style={{
              height: home && !solid ? "192px" : "96px",
              width: "auto",
              display: "block",
              flexShrink: 0,
              marginLeft: "-6px",
              objectFit: "contain",
              objectPosition: "left center",
              transition: "height .3s ease",
              boxSizing: "border-box",
            }}
          />
        </a>

        <div className={`site-header-right${solid ? " is-sticky" : ""}`}>
          <nav className="site-nav-desktop" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={link(item.href)}
                className={activeId === item.href ? "is-active" : undefined}
                aria-current={activeId === item.href ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={link("contact")}
            className="site-header-cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>
              <span className="site-header-cta-label">Donate Now</span>
            </span>
          </a>

          <button
            type="button"
            className="site-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="site-mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
            style={{ color: ink }}
          >
            <span className={menuOpen ? "is-open" : undefined} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div
        id="site-mobile-nav"
        className={`site-mobile-nav${menuOpen ? " is-open" : ""}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <a
              key={item.href}
              href={link(item.href)}
              className={activeId === item.href ? "is-active" : undefined}
              aria-current={activeId === item.href ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href={link("contact")} onClick={() => setMenuOpen(false)}>
            DONATE NOW
          </a>
        </nav>
      </div>
    </header>
  );
}
