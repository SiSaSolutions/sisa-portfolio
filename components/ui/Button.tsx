import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "quiet";
type Size = "md" | "lg";

/*
 * One button vocabulary for both surfaces. Colors come from semantic tokens,
 * so the same variant reads correctly on Ivory and Midnight. `group/btn` lets
 * icon children respond to hover, e.g. `group-hover/btn:translate-x-0.5`.
 */
const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[color,background-color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus disabled:cursor-not-allowed aria-disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "bg-btn text-btn-ink hover:bg-btn-hover disabled:bg-line disabled:text-disabled",
  secondary:
    "border border-line-strong text-ink hover:border-link hover:text-link-hover disabled:text-disabled",
  /* Text-weight action with a copper underline. */
  quiet:
    "rounded-none px-0 text-ink underline decoration-link decoration-1 underline-offset-[0.35em] hover:text-link-hover hover:decoration-2",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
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

/**
 * Shared button/anchor. Internal hrefs (starting with "/") use next/link so
 * cross-page hash links (e.g. "/#contact" from a case study) navigate softly.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } =
    props;
  const classes = cn(
    base,
    variants[variant],
    variant === "quiet" ? "min-h-11 text-base" : sizes[size],
    className,
  );

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } =
      rest as React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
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
