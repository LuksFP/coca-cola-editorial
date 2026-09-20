import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const CTA = forwardRef<HTMLElement>(function CTA(_, ref) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="impact"
      className="section cta-section"
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="cta-word" aria-hidden="true">
        TASTE
      </div>

      <div className="cta-grid">
        <motion.div
          className="cta-panel"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
        >
          <span className="eyebrow" data-reveal="left">
            Um último brinde
          </span>
          <h2 data-reveal="left" data-reveal-delay="80">
            A pausa termina. O sabor fica.
          </h2>
          <p data-reveal="left" data-reveal-delay="150">
            Abra uma Coca-Cola, encontre seu momento e deixe o resto acontecer
            no ritmo do primeiro gole.
          </p>

          <div className="cta-actions" data-reveal="zoom" data-reveal-delay="230">
            <motion.a
              className="button button-primary"
              href="#hero"
              whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Voltar ao começo
            </motion.a>
            <motion.a
              className="button button-secondary"
              href="#drinks"
              whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Escolher um momento
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="cta-visual"
          initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <div className="cta-sphere" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="cta-glass-motion" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="cta-fizz" aria-hidden="true">
            <span data-parallax="22" />
            <span data-parallax="14" />
            <span data-parallax="28" />
          </div>
          <img
            src="/assets/coke-glass-real.webp"
            alt=""
            aria-hidden="true"
            draggable="false"
          />
        </motion.div>
      </div>

      <footer className="site-footer">
        <span data-reveal="left">Coca-Cola Brasil</span>
        <span data-reveal="right">O sabor de uma pausa bem feita</span>
      </footer>
    </motion.section>
  );
});
