import { Link } from "@tanstack/react-router";

export function Logo({
  size = "md",
  variant = "lockup",
}: {
  size?: "sm" | "md" | "lg";
  variant?: "lockup" | "header";
}) {
  const sizes = {
    sm: { mark: "h-10 w-10", title: "text-base", sub: "text-[9px]" },
    md: { mark: "h-14 w-14", title: "text-lg", sub: "text-[10px]" },
    lg: { mark: "h-20 w-20", title: "text-3xl", sub: "text-xs" },
  }[size];

  if (variant === "header") {
    return (
      <Link
        to="/"
        className={`site-logo site-logo-header site-logo-header-${size}`}
        aria-label="Rifa Solar"
      >
        <img
          src="/assets/rifa-solar/logo-rifa-solar-header.png?v=20260603-2035"
          alt="Rifa Solar"
          className="site-logo-header-image"
        />
      </Link>
    );
  }

  return (
    <Link to="/" className="site-logo flex items-center gap-3 group" aria-label="Rifa Solar">
      <div className={`${sizes.mark} site-logo-mark`}>
        <img
          src="/assets/rifa-solar/logo-rifa-solar.png"
          alt=""
          className="site-logo-image"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-semibold tracking-wide text-gradient-gold ${sizes.title}`}
        >
          RIFA SOLAR
        </span>
        <span className={`uppercase tracking-[0.3em] text-muted-foreground ${sizes.sub}`}>
          Rifas Online
        </span>
      </div>
    </Link>
  );
}
