import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { type StatItem } from "./StatsCard";
import { HeroMotifs } from "./HeroMotifs";

type HeroProps = {
  stats: StatItem[];
};

const TITLE = [
  { text: "A pausa", mark: false },
  { text: "gelada", mark: true },
  { text: "que o mundo", mark: false },
  { text: "inteiro reconhece.", mark: false },
];

const TRUST_ICONS = [
  // globo
  <svg key="globe" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
  </svg>,
  // gelo
  <svg key="ice" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2v20M4 7l16 10M20 7L4 17" />
  </svg>,
  // selo
  <svg key="seal" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="9.5" r="6" />
    <path d="M8.4 14.6 7 22l5-2.4L17 22l-1.4-7.4" />
  </svg>,
];

export const Hero = forwardRef<HTMLElement, HeroProps>(function Hero(
  { stats },
  ref,
) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className="section hero-section" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-plate" data-parallax="86">
          <motion.img
            className="hero-bg-image"
            src="/assets/hero-glass.webp"
            alt=""
            loading="eager"
            draggable="false"
            initial={reduceMotion ? false : { scale: 1.18 }}
            animate={reduceMotion ? undefined : { scale: 1 }}
            transition={{ duration: 9, ease: "linear" }}
          />
        </div>
        <div className="hero-scrim" />
        <HeroMotifs />
        <div className="hero-bubbles">
          <span data-parallax="22" />
          <span data-parallax="14" />
          <span data-parallax="18" />
        </div>
      </div>

      <div className="hero-inner">
        <motion.span
          className="eyebrow eyebrow-light"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Coca-Cola Original · Taste the Feeling
        </motion.span>

        <h1 className="hero-title">
          {TITLE.map((chunk, index) => (
            <span className="hero-line" key={chunk.text}>
              <motion.span
                className={
                  chunk.mark ? "hero-line-in hero-line--mark" : "hero-line-in"
                }
                initial={reduceMotion ? false : { y: "110%" }}
                animate={reduceMotion ? undefined : { y: "0%" }}
                transition={{
                  delay: 0.3 + index * 0.08,
                  duration: 0.85,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {chunk.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-lead"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Gelo, vermelho e o primeiro gole. Uma página com ritmo de campanha
          para o sabor que não precisa de apresentação.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.84, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.a
            className="button button-primary"
            href="#lineup"
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          >
            Ver a linha Coca-Cola
            <svg
              className="button-arrow"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </motion.a>
          <motion.a
            className="button button-glass"
            href="#story"
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          >
            Explorar o sabor
          </motion.a>
        </motion.div>

        <motion.ul
          className="hero-trust"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ delay: 0.98, duration: 0.6 }}
        >
          {stats.map((stat, index) => (
            <li key={stat.value}>
              {TRUST_ICONS[index % TRUST_ICONS.length]}
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
});
