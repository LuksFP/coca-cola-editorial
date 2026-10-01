import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const navLinks = [
  { href: '#hero', label: 'Início' },
  { href: '#story', label: 'O ritual' },
  { href: '#drinks', label: 'Momentos' },
  { href: '#serve', label: 'Servir' },
  { href: '#moments', label: 'Escolher' },
];

export function Navbar() {
  const reduceMotion = useReducedMotion();
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const update = () => setOverHero(window.scrollY < window.innerHeight * 0.72);

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <motion.header
      className={overHero ? 'site-nav site-nav--over-hero' : 'site-nav'}
      initial={reduceMotion ? false : { y: -18, opacity: 0 }}
      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-nav-bar">
        <a className="brand-mark" href="#hero" aria-label="Coca-Cola">
          <img className="brand-logo-image" src="/assets/coca-cola-logo.svg" alt="Coca-Cola" />
        </a>

        <nav className="site-nav-links" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.25 }}
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        <motion.a
          className="nav-cta"
          href="#drinks"
          whileHover={reduceMotion ? undefined : { y: -1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          <span>Fazer uma pausa</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </motion.a>
      </div>
    </motion.header>
  );
}
