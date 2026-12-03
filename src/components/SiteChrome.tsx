"use client";

import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { applyHover, clearHover } from "@/components/siteHover";

/** Flip to false to revert the site-wide floating parallax background. */
export const SITE_PARALLAX = false;

type SiteChromeProps = {
  home?: boolean;
  children: ReactNode;
};

export default function SiteChrome({ home = false, children }: SiteChromeProps) {
  return (
    <div
      className={SITE_PARALLAX ? "sj-site-parallax" : undefined}
      onMouseOver={applyHover}
      onMouseOut={clearHover}
      style={{ minHeight: "100vh", overflowX: "hidden", display: "flex", flexDirection: "column", position: "relative" }}
    >
      {SITE_PARALLAX ? (
        <div className="sj-site-parallax-bg" aria-hidden="true">
          <div className="sj-site-parallax-shade" />
        </div>
      ) : null}
      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <SiteHeader home={home} />
        <div style={{ flex: 1 }}>{children}</div>
        <SiteFooter home={home} />
      </div>
    </div>
  );
}
