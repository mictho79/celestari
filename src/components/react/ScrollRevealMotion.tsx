import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface Props {
  children: ReactNode;
  delay?: number;
  distance?: number;
}

/**
 * React island companion to <ScrollReveal>. Same visual API, same props.
 * Use this ONLY when you need Motion-specific features (stagger groups,
 * spring physics, drag). For plain fade-up on scroll, prefer <ScrollReveal>
 * (Astro-only, zero JS).
 *
 * Dormant in scope C — not hydrated anywhere. Kept for future use.
 */
export default function ScrollRevealMotion({ children, delay = 0, distance = 40 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
