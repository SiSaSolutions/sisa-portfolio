import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

/*
 * `group/btn` lets icon children respond to button hover, e.g.
 * `group-hover/btn:translate-x-0.5` for the arrow slide.
 */
const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[color,background-color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-px active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-ink [box-shadow:inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-accent-strong hover:[box-shadow:inset_0_1px_0_rgba(255,255,255,0.16),var(--shadow-accent)] active:bg-accent-strong",
  secondary:
    "border border-line-strong bg-surface text-ink hover:border-accent/50 hover:bg-elevated hover:shadow-card",
  ghost: "text-muted hover:text-ink hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type AnchorProps = CommonProps & { href: string } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className" | "children"
  >;

type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

export type ButtonProps = AnchorProps | NativeButtonProps;

/** Shared button/anchor with a small, deliberate set of variants. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } =
    props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (typeof rest.href === "string") {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
