"use client";

import { useEffect, useRef, useState } from "react";

interface FadeInProps {
  children: React.ReactNode;
  /** Delay in ms before the element animates in. */
  delay?: number;
  className?: string;
  /** Render as a different element (defaults to div). */
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Soft fade-up on scroll, powered by IntersectionObserver.
 *
 * Lightweight (no animation library). Fully respects prefers-reduced-motion:
 * when reduced motion is requested, content is shown immediately with no
 * transform or opacity transition.
 */
export function FadeIn({
  children,
  delay = 0,
  className = "",
  as = "div",
}: FadeInProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);

    if (mq.matches) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      className={className}
      style={
        reduced
          ? undefined
          : {
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
              transitionDelay: `${delay}ms`,
              willChange: "opacity, transform",
            }
      }
    >
      {children}
    </Tag>
  );
}
