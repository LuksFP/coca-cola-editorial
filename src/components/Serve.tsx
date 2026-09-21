import { useState } from 'react';

const serves = [
  { label: 'Com gelo', title: 'Estala primeiro.', text: 'Copo cheio de gelo, condensação por fora e o ritual mais clássico.', image: '/assets/coke-served-glass.webp' },
  { label: 'Lata gelada', title: 'Direto da geladeira.', text: 'O alumínio frio na mão e o som da abertura marcando a pausa.', image: '/assets/coke-original-350-generated.png' },
  { label: 'Para dividir', title: 'Chama mais um.', text: 'Uma garrafa no centro da mesa para ninguém ficar de fora.', image: '/assets/coke-bottle.svg' },
  { label: 'Com limão', title: 'Um toque a mais.', text: 'Cítrico, gelado e simples: Coca-Cola com uma fatia de limão.', image: '/assets/coke-glass-real.webp' },
];

export function Serve() {
  const [active, setActive] = useState(0);
  const item = serves[active];

  return (
    <section className="section serve-section" id="serve">
      <div className="serve-copy">
        <span className="eyebrow eyebrow-light">Sirva do seu jeito</span>
        <h2>{item.title}</h2>
        <p>{item.text}</p>
        <div className="serve-tabs" role="tablist" aria-label="Formas de servir">
          {serves.map((serve, index) => (
            <button className={index === active ? 'is-active' : ''} key={serve.label} type="button" onClick={() => setActive(index)} role="tab" aria-selected={index === active}>
              <span>{String(index + 1).padStart(2, '0')}</span>{serve.label}
            </button>
          ))}
        </div>
      </div>
      <div className="serve-visual"><span className="serve-stamp">COLD<br />&amp; OPEN</span><img src={item.image} alt={item.label} /></div>
    </section>
  );
}
