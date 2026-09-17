import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const Bottle = forwardRef<HTMLDivElement>(function Bottle(_, ref) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="bottle-layer" ref={ref} aria-hidden="true">
      <div className="bottle-halo" />
      <motion.img
        className="bottle-image"
        src="/assets/coke-original-can.webp"
        alt=""
        loading="eager"
        draggable="false"
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -10, 0],
                rotate: [0, -1.5, 0],
                scale: [1, 1.012, 1],
                scaleX: [1.16, 1.2, 1.16],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      />
      <div className="bottle-floor-shadow" />
    </div>
  );
});
