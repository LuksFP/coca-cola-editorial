import { forwardRef, useCallback, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type FlavorItem = {
  id: string;
  index: string;
  name: string;
  note: string;
  detail: string;
  image: string;
  artX: string;
  artY: string;
  artRotate: string;
  artScale: string;
  artWidth: string;
  accent: string;
  glow: string;
  format: 'bottle' | 'can';
};

type FlavorsProps = {
  items: FlavorItem[];
};

export const Flavors = forwardRef<HTMLElement, FlavorsProps>(function Flavors(
  { items },
  ref,
) {
  const reduceMotion = useReducedMotion();

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--cursor-x', String(x));
    card.style.setProperty('--cursor-y', String(y));
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--cursor-x', '50');
    e.currentTarget.style.setProperty('--cursor-y', '50');
  }, []);

  return (
    <motion.section
      id="lineup"
      className="section flavors-section"
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="section-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow" data-reveal="left">
          Linha Coca-Cola
        </span>
        <h2 data-reveal="left" data-reveal-delay="80">
          Os clássicos da marca em um layout limpo, atual e direto.
        </h2>
        <p data-reveal="left" data-reveal-delay="150">
          Cada bloco apresenta um rosto da Coca-Cola, do Original ao Zero,
          mantendo o mesmo código visual da marca.
        </p>
      </motion.div>

      <div className="flavors-bottle-anchor" data-bottle-anchor aria-hidden="true" />

      <div className="flavor-grid">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            className="flavor-card"
            data-flavor-id={item.id}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={
              {
                '--flavor-accent': item.accent,
                '--flavor-glow': item.glow,
                '--flavor-art-x': item.artX,
                '--flavor-art-y': item.artY,
                '--flavor-art-rotate': item.artRotate,
                '--flavor-art-scale': item.artScale,
                '--flavor-art-width': item.artWidth,
              } as CSSProperties
            }
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={reduceMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true, margin: '-10% 0px -8% 0px' }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
          >
            <div className="flavor-card-top" data-reveal="zoom" data-reveal-delay={index * 70}>
              <span className="flavor-index">{item.index}</span>
              <span className="flavor-chip">{item.format === 'bottle' ? 'Garrafa' : 'Lata'}</span>
            </div>

            <motion.div
              className="flavor-art"
              whileHover={reduceMotion ? undefined : { scale: 1.03 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {item.id === 'classic' ? (
                <>
                  <div className="flavor-art-slot" data-flavor-slot aria-hidden="true" />
                  <img
                    className="flavor-art-image flavor-art-image--fallback"
                    src={item.image}
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                </>
              ) : (
                <img
                  className="flavor-art-image"
                  src={item.image}
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
              )}
            </motion.div>

            <div className="flavor-copy">
              <h3 data-reveal="left" data-reveal-delay={90 + index * 70}>{item.name}</h3>
              <p data-reveal="left" data-reveal-delay={140 + index * 70}>{item.note}</p>
              <span data-reveal="left" data-reveal-delay={190 + index * 70}>{item.detail}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
});
