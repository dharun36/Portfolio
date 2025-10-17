import { ReactNode } from "react";

import { motion } from "framer-motion";

export interface FadeRightProps {
  children: ReactNode;
  duration: number;
  delay?: number;
  className?: string;
  whileInView?: boolean;
}

export default function FadeRight({
  children,
  duration,
  delay,
  className,
  whileInView = false,
}: FadeRightProps) {
  const animation = {
    opacity: 1,
    x: 0,
    transition: {
      duration,
      // use cubic-bezier array to satisfy framer-motion typings
      ease: [0.42, 0, 0.58, 1],
      delay,
    },
  };
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      whileInView={whileInView ? (animation as any) : undefined}
      animate={!whileInView ? (animation as any) : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
