"use client";

import { motion, type Variants } from "framer-motion";
import React from "react";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

type ClipRevealProps = {
  /** Text to reveal. Use \n to split into separate clip lines. */
  text: string;
  className?: string;
  style?: React.CSSProperties;
  as?: Tag;
  /** Delay before the first line starts (seconds). */
  delay?: number;
  /** Stagger between each line (seconds). */
  stagger?: number;
  /** Duration of each line slide (seconds). */
  duration?: number;
  /** Trigger when scrolled into view instead of on mount. */
  inView?: boolean;
  /** Per-line extra className (matched by index, last value reused). */
  lineClassName?: string;
};

/**
 * Clip-style slide-up text reveal — each line lives inside an
 * overflow-hidden mask and slides up from below.
 */
export function ClipReveal({
  text,
  className,
  style,
  as = "h2",
  delay = 0,
  stagger = 0.12,
  duration = 0.9,
  inView = false,
  lineClassName,
}: ClipRevealProps) {
  const lines = text.split("\n");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const line: Variants = {
    hidden: { y: "110%" },
    visible: {
      y: "0%",
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const MotionTag = (motion as any)[as] as React.ElementType;

  const triggerProps = inView
    ? {
        whileInView: "visible" as const,
        viewport: { once: true, margin: "-80px" },
      }
    : { animate: "visible" as const };

  return (
    <MotionTag
      className={className}
      style={style}
      variants={container}
      initial="hidden"
      {...triggerProps}
    >
      {lines.map((ln, i) => (
        <span
          key={i}
          className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${lineClassName ?? ""}`}
        >
          <motion.span
            variants={line}
            className="block will-change-transform"
          >
            {ln || "\u00A0"}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Simple fade-up wrapper for staggered section content. */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: 0.1 + i * 0.08,
    },
  }),
};
