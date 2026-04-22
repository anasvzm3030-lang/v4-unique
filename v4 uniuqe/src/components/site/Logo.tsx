import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Unique Unisex Salon — Home"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-card shadow-silver">
        <span className="font-serif text-xl text-silver-gradient">U</span>
        <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-serif text-base tracking-wide text-silver-gradient sm:text-lg">
          Unique
        </span>
        <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Unisex Salon
        </span>
      </span>
    </Link>
  );
}
