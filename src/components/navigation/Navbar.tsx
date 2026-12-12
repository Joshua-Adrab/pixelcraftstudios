"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV_ITEMS } from "@/config/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <BrandLogo />
        <ul className="nav-links" role="list">
          {MAIN_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={active ? "nav-active" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/contact"
              className={`nav-cta ${pathname === "/contact" ? "nav-active" : ""}`}
              aria-current={pathname === "/contact" ? "page" : undefined}
            >
              Free Consultation
            </Link>
          </li>
        </ul>
        <button
          type="button"
          className={`nav-hamburger ${open ? "open" : ""}`}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? "open" : ""}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <ul>
          {MAIN_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={active ? "mob-active" : undefined}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.mobileLabel ?? item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/contact"
          className="mob-cta-link"
          onClick={() => setOpen(false)}
        >
          Free Consultation
        </Link>
      </div>
    </>
  );
}
