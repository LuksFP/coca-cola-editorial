import { motion, useReducedMotion } from 'framer-motion';

export function AmbientLayers() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="ambient-layers" aria-hidden="true">
      <motion.div
        className="ambient-orb ambient-orb--one"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 18, 0],
                y: [0, -20, 0],
                scale: [1, 1.06, 1],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 16,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      />
      <motion.div
        className="ambient-orb ambient-orb--two"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -16, 0],
                y: [0, 14, 0],
                scale: [1, 0.96, 1],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 18,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      />
      <motion.div
        className="ambient-orb ambient-orb--three"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 22, 0],
                y: [0, -18, 0],
                scale: [1, 1.08, 1],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 22,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      />
      <motion.div
        className="ambient-grid"
        animate={
          reduceMotion
            ? undefined
            : {
                opacity: [0.16, 0.24, 0.16],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
          }
        }
      />
      <svg
        className="polar-bear-backdrop"
        viewBox="0 0 880 420"
        role="presentation"
        focusable="false"
      >
        <path
          className="polar-bear-shadow"
          d="M90 331c79 21 216 22 343 13 128-9 264-16 358 2 31 6 49 17 48 27-1 21-83 34-255 39-166 5-347-1-457-17-68-10-98-24-90-39 5-10 22-18 53-25Z"
        />
        <path
          className="polar-bear-body"
          d="M170 255c7-71 59-121 142-127 45-3 82 3 119 22 39-43 107-65 179-55 84 12 135 64 149 148 31 7 53 27 58 57 6 38-20 66-63 66H233c-48 0-74-25-63-111Z"
        />
        <path
          className="polar-bear-head"
          d="M613 93c48-18 104 2 129 43 20 32 15 74-10 98-28 26-78 25-118-2-36-25-52-61-43-93 5-20 19-37 42-46Z"
        />
        <path
          className="polar-bear-muzzle"
          d="M694 171c33-1 60 13 65 34 4 18-11 34-39 39-34 7-70-8-78-31-7-21 13-41 52-42Z"
        />
        <path
          className="polar-bear-leg"
          d="M231 315c15-40 50-58 92-52 15 3 24 18 19 34l-19 66h-94c-9-14-8-30 2-48Z"
        />
        <path
          className="polar-bear-leg"
          d="M487 315c18-42 55-60 95-49 14 4 21 20 15 35l-26 62h-98c-5-16 0-32 14-48Z"
        />
        <path
          className="polar-bear-ear"
          d="M627 83c-3-24 14-43 38-40 24 4 35 27 23 49-21-8-39-11-61-9Z"
        />
        <path
          className="polar-bear-ear"
          d="M724 108c13-19 38-21 53-4 15 18 7 43-16 52-10-19-21-34-37-48Z"
        />
        <path
          className="polar-bear-detail"
          d="M662 169c20 14 43 18 68 13"
        />
        <path
          className="polar-bear-detail"
          d="M276 240c73-33 152-30 236-5"
        />
      </svg>
      <div className="ambient-bubbles" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
