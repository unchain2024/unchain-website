import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  amount?: number;
  as?: "div" | "p" | "h2" | "h3" | "h4" | "a" | "span";
  style?: React.CSSProperties;
  [key: string]: unknown;
}

const ScrollReveal = ({
  children,
  className,
  delay = 0,
  y = 50,
  duration = 1,
  amount = 0,
  as = "div",
  style,
  ...rest
}: ScrollRevealProps) => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  // Content stays readable even if an observer never fires or a section is
  // taller than the viewport. Start the entrance just before it scrolls in.
  const inView = useInView(ref, { once: true, amount, margin: "160px 0px" });

  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      ref={ref}
      initial={false}
      animate={inView && !reducedMotion ? { opacity: [0, 1], y: [y, 0] } : undefined}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;
