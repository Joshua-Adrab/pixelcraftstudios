import Link from "next/link";

interface BrandLogoProps {
  lightText?: boolean;
}

export function BrandLogo({ lightText = false }: BrandLogoProps) {
  return (
    <Link href="/" className="nav-logo" aria-label="PixelCraftStudios home">
      <div className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none">
          <path
            d="M3 10L10 3L17 10L17 17L3 17Z"
            stroke="#c9a84c"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="10" cy="12" r="2.5" fill="#c9a84c" />
        </svg>
      </div>
      <span className={`logo-text ${lightText ? "logo-text-light" : ""}`}>
        PixelCraft<span>Studios</span>
      </span>
    </Link>
  );
}
