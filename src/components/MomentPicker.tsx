import { useState } from 'react';

type MomentChoice = {
  number: string;
  title: string;
  note: string;
  image: string;
  alt: string;
  tone: string;
};

const CHOICES: readonly MomentChoice[] = [
  { number: '01', title: 'Almoço', note: 'A mesa reúne todo mundo.', image: '/assets/moment-sunday-lunch-ai.webp', alt: 'Família e amigos reunidos em um almoço com Coca-Cola', tone: 'lunch' },
  { number: '02', title: 'Praia', note: 'Sol, sal e uma lata gelada.', image: '/assets/moment-beach-ai.webp', alt: 'Amigos compartilhando Coca-Cola em uma tarde na praia', tone: 'beach' },
  { number: '03', title: 'Cinema', note: 'O filme começa depois do primeiro gole.', image: '/assets/moment-cinema-ai.webp', alt: 'Amigos com Coca-Cola e pipoca em uma sala de cinema', tone: 'cinema' },
  { number: '04', title: 'Churrasco', note: 'Fumaça no ar, gelo no copo.', image: '/assets/moment-grill-ai.webp', alt: 'Amigos servindo churrasco e Coca-Cola no quintal', tone: 'grill' },
  { number: '05', title: 'Jogo', note: 'Cada lance pede uma pausa.', image: '/assets/moment-game-ai.webp', alt: 'Amigos assistindo a um jogo de futebol com Coca-Cola', tone: 'game' },
  { number: '06', title: 'Festa', note: 'A noite ainda está começando.', image: '/assets/moment-friends-night-ai.webp', alt: 'Amigos brindando com Coca-Cola durante uma festa', tone: 'party' },
];

export function MomentPicker() {
  const [active, setActive] = useState(0);
  const selected = CHOICES[active];

  return (
    <section className="section moment-picker-section" id="moments" aria-labelledby="moment-picker-title">
      <div className="moment-picker-heading" data-reveal="left">
        <span className="eyebrow">Escolha seu momento</span>
        <h2 id="moment-picker-title">Qual pausa combina com você?</h2>
        <p>Seis jeitos de abrir uma Coca-Cola. Escolha um e deixe o resto do dia esperar.</p>
      </div>

      <div className="moment-picker-layout">
        <div className={`moment-picker-feature moment-picker-feature--${selected.tone}`} data-reveal="zoom">
          <img src={selected.image} alt={selected.alt} />
          <div className="moment-picker-feature-copy">
            <span>{selected.number} / 06</span>
            <strong>{selected.title}</strong>
            <p>{selected.note}</p>
          </div>
        </div>

        <div className="moment-picker-grid" role="list" aria-label="Momentos">
          {CHOICES.map((choice, index) => (
            <button
              className={index === active ? 'moment-choice is-active' : 'moment-choice'}
              key={choice.title}
              type="button"
              role="listitem"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <span>{choice.number}</span>
              <strong>{choice.title}</strong>
              <i aria-hidden="true">↗</i>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
