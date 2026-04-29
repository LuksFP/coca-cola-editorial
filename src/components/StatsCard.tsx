import { motion, useReducedMotion } from 'framer-motion';

export type StatItem = {
  value: string;
  label: string;
  context: string;
};

type StatsCardProps = {
  items: StatItem[];
};

export function StatsCard({ items }: StatsCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      className="stats-card"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px -10% 0px' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="stats-card-header">
        <span className="eyebrow">Coca-Cola em números</span>
        <p>
          Uma marca que atravessa gerações com o mesmo vermelho e a mesma
          sensação de pausa gelada.
        </p>
      </div>

      <div className="stats-list">
        {items.map((item) => (
          <motion.article
            key={item.label}
            className="stat-item"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { x: 6 }}
          >
            <div className="stat-value">{item.value}</div>
            <div className="stat-body">
              <h3>{item.label}</h3>
              <p>{item.context}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.aside>
  );
}
