interface ChipProps {
  children: React.ReactNode;
  /** Slightly stronger styling for emphasis. */
  variant?: "default" | "solid";
}

/**
 * Compact tech/skill chip. Used for tech stacks and skill groups.
 */
export function Chip({ children, variant = "default" }: ChipProps) {
  const styles =
    variant === "solid"
      ? "bg-navy-900 text-white border-navy-900"
      : "bg-navy-50 text-navy-700 border-navy-100";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${styles}`}
    >
      {children}
    </span>
  );
}
