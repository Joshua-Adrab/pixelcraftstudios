import { SITE_CONFIG } from "@/config/site";

export function getCanonicalUrl(path: string = "/"): string {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  if (!path || path === "/") {
    return `${base}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized.replace(/\/$/, "")}`;
}
