import { motion, useReducedMotion } from 'framer-motion'

/* Scroll-triggered reveal wrapper used across all sections.
 * Honours prefers-reduced-motion by falling back to a plain fade. */

export default function Reveal({ children, delay = 0, y = 20, className, as = 'div' }) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: reduce ? 0.25 : 0.65, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
