"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { type ReactNode } from "react";

/**
 * Scroll-triggered fade-and-rise reveal. Fires once when the element
 * enters the viewport; stays put afterward. Used to compose sections
 * "in front of" the visitor without re-triggering on scroll-back.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as,
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
} & Omit<HTMLMotionProps<"div">, "children" | "className">) {
  const Tag = (as ?? "div") as "div";
  const Motion = motion[Tag];

  return (
    <Motion
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...rest}
    >
      {children}
    </Motion>
  );
}

export default Reveal;
