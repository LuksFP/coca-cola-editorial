import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { StatsCard, type StatItem } from './StatsCard';

type HeroProps = {
  stats: StatItem[];
};

export const Hero = forwardRef<HTMLElement, HeroProps>(function Hero({ stats }, ref) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className="section hero-section" ref={ref}>
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-word">TASTE</span>
        <span className="hero-word">THE FEELING</span>
      </div>

      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            Coca-Cola Original
          </motion.span>
          <motion.span
            className="hero-year"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Taste the Feeling
          </motion.span>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-line">O sabor clássico no centro.</span>
            <span className="hero-line hero-line--alt">A pausa gelada em volta dele.</span>
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Uma página Coca-Cola com ritmo de campanha, brilho gelado e foco total
            no vermelho mais reconhecível do mundo.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.a
              className="button button-primary"
              href="#lineup"
              whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Ver a linha Coca-Cola
            </motion.a>
            <motion.a
              className="button button-secondary"
              href="#story"
              whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Explorar o sabor
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-stage"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div className="hero-stage-bubbles" aria-hidden="true">
            <span data-parallax="22" />
            <span data-parallax="14" />
            <span data-parallax="18" />
          </div>
          <motion.div
            className="hero-stage-ring"
            animate={
              reduceMotion
                ? undefined
                : {
                    rotate: [0, 1.5, 0, -1.5, 0],
                    scale: [1, 1.025, 1],
                  }
            }
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: 12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          />
          <motion.div className="hero-stage-copy">
            <span>Taste the Feeling</span>
            <p>
              Ícone clássico em destaque, com presença forte e leitura premium no
              primeiro impacto.
            </p>
          </motion.div>
          <motion.div
            className="hero-stage-meta"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          >
            <motion.span whileHover={reduceMotion ? undefined : { y: -3 }}>Ice Cold</motion.span>
            <motion.span whileHover={reduceMotion ? undefined : { y: -3 }}>Coca-Cola</motion.span>
            <motion.span whileHover={reduceMotion ? undefined : { y: -3 }}>Taste the Feeling</motion.span>
          </motion.div>
        </motion.div>

        <div className="hero-aside">
          <StatsCard items={stats} />
        </div>
      </div>

      <motion.div
        className="hero-marquee"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      >
        <motion.div
          className="hero-marquee-line"
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, -22, 0],
                }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 14,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          <span>Coca-Cola</span>
          <span>Ice Cold</span>
          <span>Taste the Feeling</span>
        </motion.div>
        <p>
          Um fluxo visual pensado para a marca: vermelho, gelo, brilho e o
          ritual da pausa que todo mundo reconhece.
        </p>
        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </motion.div>
    </section>
  );
});
