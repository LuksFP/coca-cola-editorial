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

  return (
    <motion.header
      className="site-nav"
      initial={reduceMotion ? false : { y: -18, opacity: 0 }}
      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.a
        className="brand-mark"
        href="#hero"
        aria-label="Coca-Cola"
        whileHover={reduceMotion ? undefined : { y: -2 }}
      >
        Coca-Cola
      </motion.a>

      <nav className="site-nav-links" aria-label="Navegação principal">
        {navLinks.map((link) => (
          <motion.a
            key={link.href}
            href={link.href}
            whileHover={reduceMotion ? undefined : { y: -2, color: '#cc1f26' }}
            transition={{ duration: 0.25 }}
          >
            {link.label}
          </motion.a>
        ))}
      </nav>

      <motion.a
        className="nav-cta"
        href="#impact"
        whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      >
        Abrir Coca-Cola
      </motion.a>
    </motion.header>
  );
}
