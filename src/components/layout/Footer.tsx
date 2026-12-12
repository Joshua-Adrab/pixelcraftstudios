import Link from "next/link";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICES_LINKS,
} from "@/config/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-grid">
        <div>
          <BrandLogo lightText />
          <p className="foot-brand-desc">
            Your global partner for custom small business website design,
            technical SEO, digital marketing, and iOS &amp; Android mobile app
            development worldwide.
          </p>
        </div>
        <div>
          <p className="foot-heading">Services</p>
          <ul>
            {FOOTER_SERVICES_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="foot-heading">Company</p>
          <ul>
            {FOOTER_COMPANY_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 PixelCraftStudios. All rights reserved.</span>
        <span>
          Global Website Design · SEO Optimized · Fast Delivery · Unlimited
          Revisions
        </span>
      </div>
    </footer>
  );
}
