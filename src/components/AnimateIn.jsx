import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

export default function AnimateIn({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  once = true,
}) {
  const ref = useRef(null)
  const shouldReduce = useReducedMotion()
  const isInView = useInView(ref, { once, margin: '-60px' })

  const offsets = {
    up:    { y: 30,  x: 0 },
    left:  { y: 0,   x: -30 },
    right: { y: 0,   x: 30 },
    none:  { y: 0,   x: 0 },
  }

  const offset = offsets[direction] ?? offsets.up

  return (
    <motion.div
      ref={ref}
      initial={shouldReduce ? false : { opacity: 0, ...offset }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
