import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const Experience = forwardRef<HTMLElement>(function Experience(_, ref) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="story"
      className="section experience-section"
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="experience-band">
        <div className="experience-fizz" aria-hidden="true">
          <span data-parallax="18" />
          <span data-parallax="28" />
          <span data-parallax="12" />
          <span data-parallax="22" />
        </div>
        <svg
          className="experience-bear-holder"
          viewBox="0 0 420 520"
          aria-hidden="true"
          focusable="false"
        >
          <path
            className="bear-holder-shadow"
            d="M77 461c36-17 218-19 267-4 25 8 28 24 4 34-39 17-221 20-280 4-27-8-27-22 9-34Z"
          />
          <path
            className="bear-holder-body"
            d="M114 234c10-72 50-113 116-113 68 0 111 43 122 115l22 147c8 51-24 84-79 84H165c-55 0-87-33-79-84l28-149Z"
          />
          <path
            className="bear-holder-head"
            d="M126 120c0-62 43-103 105-103s104 42 104 103c0 59-42 99-104 99s-105-40-105-99Z"
          />
          <path
            className="bear-holder-ear"
            d="M112 86c-20-28 0-61 36-59 16 1 29 10 36 24-28 6-51 18-72 35Z"
          />
          <path
            className="bear-holder-ear"
            d="M278 51c10-25 43-32 63-12 20 19 14 52-11 66-15-24-31-40-52-54Z"
          />
          <path
            className="bear-holder-muzzle"
            d="M173 139c15-20 84-21 101 0 18 21 6 53-24 62-42 12-95-7-90-38 1-8 5-16 13-24Z"
          />
          <path
            className="bear-holder-paw bear-holder-paw--left"
            d="M101 281c-39 12-61 43-55 78 5 34 35 53 73 44 28-7 48-27 56-58"
          />
          <path
            className="bear-holder-paw bear-holder-paw--right"
            d="M350 279c39 12 61 43 55 79-6 34-36 52-74 43-29-7-49-28-56-59"
          />
          <g className="bear-holder-card-edge">
            <rect x="25" y="226" width="90" height="202" rx="36" />
            <path d="M58 254v142" />
          </g>
          <g className="bear-holder-can">
            <rect x="165" y="260" width="130" height="154" rx="28" />
            <path d="M188 284c22-12 64-12 86 0" />
            <path d="M188 391c22 13 64 13 86 0" />
            <text x="230" y="338" textAnchor="middle">ICE</text>
            <text x="230" y="369" textAnchor="middle">COLD</text>
          </g>
          <path
            className="bear-holder-detail"
            d="M198 122c9 8 20 12 34 12 13 0 24-4 33-12"
          />
          <circle className="bear-holder-eye" cx="190" cy="102" r="6" />
          <circle className="bear-holder-eye" cx="265" cy="102" r="6" />
        </svg>
        <motion.div
          className="experience-copy"
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          <span className="eyebrow eyebrow-light" data-reveal="left">
            Coca-Cola no cotidiano
          </span>
          <h2 data-reveal="left" data-reveal-delay="70">
            A pausa gelada que transforma qualquer momento em Coca-Cola.
          </h2>
          <p data-reveal="left" data-reveal-delay="130">
            Vermelho intenso, copo gelado e aquele instante clássico em que a
            marca entra na cena sem esforço.
          </p>

          <div className="experience-notes">
            <span data-reveal="pop" data-reveal-delay="180">Gelo</span>
            <span data-reveal="pop" data-reveal-delay="240">Vermelho icônico</span>
            <span data-reveal="pop" data-reveal-delay="300">Taste the Feeling</span>
          </div>
        </motion.div>

        <motion.div
          className="experience-media"
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
        >
          <div className="experience-media-frame is-can" data-parallax="12">
            <img
              src="/assets/coke-original-can.webp"
              alt="Lata de Coca-Cola Original Taste"
              loading="lazy"
              draggable="false"
            />
          </div>
          <div className="experience-caption" data-reveal="right" data-reveal-delay="220">
            A lata inteira em cena: rótulo, brilho e o vermelho clássico
            carregando o quadro sem ruído.
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
});
