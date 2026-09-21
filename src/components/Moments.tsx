import { motion, useReducedMotion } from 'framer-motion';

const moments = [
  { number: '01', title: 'Almoço', text: 'Gelo no copo, conversa longa e o sabor clássico acompanhando a mesa.', image: '/assets/coke-served-glass.webp' },
  { number: '02', title: 'Rolê com amigos', text: 'Uma lata gelada passa de mão em mão quando a pausa vira história.', image: '/assets/coke-original-350-generated.png' },
  { number: '03', title: 'Noite de filme', text: 'Luz baixa, cobertor e aquele primeiro gole antes dos créditos.', image: '/assets/coke-glass-real.webp' },
];

export function Moments() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section moments-section" id="moments">
      <div className="section-heading moments-heading">
        <span className="eyebrow">O sabor acontece aqui</span>
        <h2>Todo momento pede um jeito.</h2>
        <p>Da mesa cheia ao sofá vazio, Coca-Cola encontra o ritmo certo de cada pausa.</p>
      </div>
      <div className="moments-grid">
        {moments.map((moment, index) => (
          <motion.article
            className="moment-card"
            key={moment.number}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-12% 0px' }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
          >
            <span className="moment-number">{moment.number}</span>
            <div className="moment-art"><img src={moment.image} alt="" /></div>
            <div className="moment-copy"><h3>{moment.title}</h3><p>{moment.text}</p></div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
