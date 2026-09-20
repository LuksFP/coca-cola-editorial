import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Carrossel lento de fotografia de produto e dos ícones clássicos da marca.
 * Os recortes de urso e Papai Noel entram como cenas próprias, com tratamento
 * controlado para funcionarem como imagem de campanha atrás do texto.
 */
const FRAMES = [
  {
    id: "can",
    src: "/assets/hero-coke-can.jpg",
    kind: "photo",
    objectPosition: "50% 34%",
    from: { scale: 1.12, x: "-1.5%" },
    to: { scale: 1.02, x: "1.5%" },
  },
  {
    id: "glass",
    src: "/assets/hero-cola-glass.jpg",
    kind: "photo",
    objectPosition: "50% 52%",
    from: { scale: 1.04, x: "2%" },
    to: { scale: 1.14, x: "-2%" },
  },
  {
    id: "bear",
    src: "/assets/polar-bear.webp",
    kind: "cutout",
    objectPosition: "50% 50%",
    from: { scale: 1.02, x: "-1%" },
    to: { scale: 1.08, x: "1%" },
  },
  {
    id: "santa",
    src: "/assets/santa-claus.webp",
    kind: "cutout",
    objectPosition: "50% 50%",
    from: { scale: 1.04, x: "1%" },
    to: { scale: 1.1, x: "-1%" },
  },
  {
    id: "detail",
    src: "/assets/hero-coke-can.jpg",
    kind: "photo",
    objectPosition: "50% 65%",
    from: { scale: 1.08, x: "1.5%" },
    to: { scale: 1.02, x: "-1%" },
  },
];

const HOLD_MS = 5600;

export function HeroBackdrop() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      return undefined;
    }

    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % FRAMES.length),
      HOLD_MS,
    );

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  // pré-carrega a próxima foto para a troca não piscar
  useEffect(() => {
    const next = new Image();
    next.src = FRAMES[(index + 1) % FRAMES.length].src;
  }, [index]);

  const frame = FRAMES[index];

  return (
    <>
      <div className="hero-bg-plate" data-parallax="110">
        <AnimatePresence initial={false}>
        <motion.img
          key={frame.id}
          className={`hero-bg-image${frame.kind === "cutout" ? " hero-bg-image--cutout" : ""}`}
          src={frame.src}
          style={{ objectPosition: frame.objectPosition }}
          alt=""
          draggable="false"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, ...frame.from }}
          animate={
            reduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  ...frame.to,
                  transition: {
                    opacity: { duration: 1.6, ease: "easeInOut" },
                    scale: { duration: HOLD_MS / 1000 + 2.2, ease: "linear" },
                    x: { duration: HOLD_MS / 1000 + 2.2, ease: "linear" },
                  },
                }
          }
          exit={reduceMotion ? undefined : { opacity: 0, transition: { duration: 1.6, ease: "easeInOut" } }}
        />
        </AnimatePresence>
      </div>

      <div className="hero-bg-reel" aria-hidden="true">
        {FRAMES.map((item, position) => (
          <i key={item.id} className={position === index ? "is-active" : undefined} />
        ))}
      </div>
    </>
  );
}
