import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

interface CommonProps {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
}

interface LinkButtonProps extends CommonProps {
  href: string;
  /** Set for external links (adds target/rel and is announced to AT). */
  external?: boolean;
  download?: boolean;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2";

const variantStyles: Record<Variant, string> = {
  primary: "bg-accent-600 text-white hover:bg-accent-700",
  secondary:
    "border border-navy-200 bg-white text-navy-800 hover:border-navy-300 hover:bg-navy-50",
  ghost: "text-navy-700 hover:bg-navy-50",
};

/**
 * Anchor-based button. Use for navigation, downloads, and external links.
 */
export function LinkButton({
  href,
  variant = "primary",
  external = false,
  download = false,
  className = "",
  children,
}: LinkButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (external || download) {
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...(download ? { download: true } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
