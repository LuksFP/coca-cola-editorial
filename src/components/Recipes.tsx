import { type CSSProperties, forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type RecipeItem = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  artwork: string;
  accent: string;
};

type RecipesProps = {
  items: RecipeItem[];
};

function normalizeOffset(offset: number, total: number) {
  if (offset > total / 2) {
    return offset - total;
  }

  if (offset < -total / 2) {
    return offset + total;
  }

  return offset;
}

export const Recipes = forwardRef<HTMLElement, RecipesProps>(function Recipes(
  { items },
  ref,
) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useImperativeHandle(ref, () => sectionRef.current!);

  /* Color bleed: update section accent based on active card */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !items[activeIndex]) return;
    const accent = items[activeIndex].accent;
    const [r, g, b] = [
      parseInt(accent.slice(1, 3), 16),
      parseInt(accent.slice(3, 5), 16),
      parseInt(accent.slice(5, 7), 16),
    ];
    section.style.setProperty(
      '--recipe-bleed',
      `rgba(${r}, ${g}, ${b}, 0.12)`,
    );
  }, [activeIndex, items]);

  useEffect(() => {
    if (reduceMotion || items.length < 2) {
      return undefined;
    }

    const rotation = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 4200);

    return () => window.clearInterval(rotation);
  }, [items.length, reduceMotion]);

  const positionedItems = useMemo(
    () =>
      items.map((item, index) => {
        const rawOffset = index - activeIndex;
        const offset = normalizeOffset(rawOffset, items.length);

        return {
          ...item,
          offset,
        };
      }),
    [activeIndex, items],
  );

  return (
    <motion.section
      id="drinks"
      className="section recipes-section"
      ref={sectionRef}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="recipes-header"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px -8% 0px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <span className="eyebrow eyebrow-light" data-reveal="left">
            Momentos Coca-Cola
          </span>
          <h2 data-reveal="left" data-reveal-delay="80">
            Combinações geladas para servir Coca-Cola do seu jeito.
          </h2>
        </div>

        <div className="recipes-controls" data-reveal="right" data-reveal-delay="160">
          <motion.button
            type="button"
            className="recipe-arrow"
            onClick={() => setActiveIndex((current) => (current - 1 + items.length) % items.length)}
            aria-label="Momento anterior"
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          >
            <span aria-hidden="true">←</span>
          </motion.button>
          <motion.button
            type="button"
            className="recipe-arrow"
            onClick={() => setActiveIndex((current) => (current + 1) % items.length)}
            aria-label="Próximo momento"
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          >
            <span aria-hidden="true">→</span>
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        className="recipes-stage"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        {positionedItems.map((item) => {
          const style = {
            '--recipe-accent': item.accent,
            '--recipe-shift': `${item.offset * 46}%`,
            '--recipe-raise': `${Math.abs(item.offset) * 1.35}rem`,
            '--recipe-scale': item.offset === 0 ? 1 : 0.86,
            '--recipe-opacity': Math.abs(item.offset) > 1 ? 0 : item.offset === 0 ? 1 : 0.48,
            '--recipe-blur': `${Math.abs(item.offset) * 2.5}px`,
            '--recipe-tilt': `${item.offset * -5}deg`,
            '--recipe-index': `${12 - Math.abs(item.offset)}`,
          } as CSSProperties;

          return (
            <motion.article
              key={item.id}
              className="recipe-card"
              data-active={item.offset === 0 ? 'true' : 'false'}
              data-recipe-id={item.id}
              style={style}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: 1,
                    }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="recipe-card-copy">
                <span className="eyebrow eyebrow-light" data-reveal="left">{item.eyebrow}</span>
                <h3 data-reveal="left" data-reveal-delay="90">{item.title}</h3>
                <p data-reveal="left" data-reveal-delay="150">{item.description}</p>
                <span data-reveal="left" data-reveal-delay="210">{item.detail}</span>
              </div>

              <motion.div
                className="recipe-card-media"
                whileHover={reduceMotion ? undefined : { scale: 1.015 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={item.artwork}
                  alt={item.title}
                  loading="eager"
                  draggable="false"
                />
              </motion.div>
            </motion.article>
          );
        })}
      </motion.div>
    </motion.section>
  );
});
