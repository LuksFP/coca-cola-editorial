import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const navLinks = [
  { href: '#hero', label: 'Início' },
  { href: '#story', label: 'Marca' },
  { href: '#lineup', label: 'Produtos' },
  { href: '#drinks', label: 'Momentos' },
  { href: '#impact', label: 'Final' },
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
          <span className="brand-mark-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9.4 3h5.2l-.5 2.2c-.2.9.1 1.5.6 2.3.7 1 1 1.9.9 3l-.7 7.6c-.1 1.6-1.4 2.9-3 2.9h-1c-1.6 0-2.9-1.3-3-2.9l-.7-7.6c-.1-1.1.2-2 .9-3 .5-.8.8-1.4.6-2.3L9.4 3Z" />
            </svg>
          </span>
          <span className="brand-mark-word">Coca-Cola</span>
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
          href="#impact"
          whileHover={reduceMotion ? undefined : { y: -1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          <span>Abrir Coca-Cola</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </motion.a>
      </div>
    </motion.header>
  );
}
