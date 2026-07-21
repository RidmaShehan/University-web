import Link from "next/link";
import { cn } from "@/lib/utils";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:ring-offset-2",
        variant === "primary" &&
          "bg-[var(--brand-red)] text-white shadow-sm hover:bg-[#b01e1e] hover:-translate-y-0.5 hover:shadow-md",
        variant === "secondary" &&
          "border border-[var(--line)] bg-white text-[var(--brand-blue)] hover:border-[var(--brand-blue)] hover:bg-[var(--soft)] hover:-translate-y-0.5 hover:shadow-sm",
        variant === "ghost" &&
          "text-[var(--brand-blue)] hover:bg-[var(--soft)]",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  text,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-red)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tighter text-[var(--ink)] md:text-5xl md:leading-tight">
        {title}
      </h2>
      {text ? <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">{text}</p> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--soft)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-red)]">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--ink)] md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">{text}</p>
        </div>
      </div>
    </section>
  );
}

export function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l border-[var(--line)] pl-5">
      <div className="text-3xl font-semibold text-[var(--brand-blue)]">{value}</div>
      <div className="mt-1 text-sm text-[var(--muted)]">{label}</div>
    </div>
  );
}
