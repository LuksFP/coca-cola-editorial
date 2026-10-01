type MomentTone = 'lunch' | 'work' | 'night';

type Moment = {
  number: string;
  tone: MomentTone;
  eyebrow: string;
  title: string;
  text: string;
  detail: string;
  image: string;
  secondaryImage?: string;
  reveal: 'left' | 'right' | 'zoom';
};

const MOMENTS: readonly Moment[] = [
  {
    number: '01',
    tone: 'lunch',
    eyebrow: 'Almoço de domingo',
    title: 'A mesa demora. Ainda bem.',
    text: 'Prato cheio, conversa atravessada e gelo batendo no copo. Domingo não tem hora para acabar.',
    detail: '12:36 · Todo mundo à mesa',
    image: '/assets/moment-sunday-lunch-ai.webp',
    secondaryImage: '/assets/coke-original-350-generated.png',
    reveal: 'left',
  },
  {
    number: '02',
    tone: 'work',
    eyebrow: 'Pausa no trabalho',
    title: 'Cinco minutos só seus.',
    text: 'Fecha a aba. Abre a lata. Às vezes, tudo que o dia precisa é de uma pausa bem gelada.',
    detail: '15:17 · Modo pausa ativado',
    image: '/assets/moment-work-break-ai.webp',
    reveal: 'right',
  },
  {
    number: '03',
    tone: 'night',
    eyebrow: 'Noite com amigos',
    title: 'Quando ninguém quer ir embora.',
    text: 'A playlist continua, as histórias melhoram e o próximo brinde já está gelando.',
    detail: '22:48 · Mais uma para dividir',
    image: '/assets/moment-friends-night-ai.webp',
    secondaryImage: '/assets/coke-original-350-generated.png',
    reveal: 'zoom',
  },
];

export function Moments() {
  return (
    <section className="section moments-section" id="drinks" aria-labelledby="moments-title">
      <div className="moments-intro" data-reveal="left">
        <div className="moments-intro-meta">
          <span className="eyebrow">Momentos que pedem Coca-Cola</span>
          <span className="moments-edition">03 cenas · 01 ritual</span>
        </div>

        <div className="moments-intro-copy">
          <h2 id="moments-title">A pausa muda. O primeiro gole, não.</h2>
          <p>
            Tem encontros que começam na mesa, outros no meio do expediente e alguns
            que atravessam a noite. Em todos, existe aquele instante que pede gelo e Coca-Cola.
          </p>
        </div>
      </div>

      <div className="moments-layout">
        {MOMENTS.map((moment, index) => (
          <article
            className={`moment-scene moment-scene--${moment.tone}`}
            data-reveal={moment.reveal}
            data-reveal-delay={index * 90}
            key={moment.number}
          >
            <div className="moment-scene-visual" aria-hidden="true">
              <span className="moment-scene-time">{moment.detail.split(' · ')[0]}</span>
              <img className="moment-scene-primary" src={moment.image} alt="" />
              {moment.secondaryImage ? (
                <img className="moment-scene-secondary" src={moment.secondaryImage} alt="" />
              ) : null}
              <span className="moment-scene-ring" />
              <span className="moment-scene-spark moment-scene-spark--one" />
              <span className="moment-scene-spark moment-scene-spark--two" />
            </div>

            <div className="moment-scene-copy">
              <div className="moment-scene-label">
                <span>{moment.number}</span>
                <strong>{moment.eyebrow}</strong>
              </div>
              <h3>{moment.title}</h3>
              <p>{moment.text}</p>
              <span className="moment-scene-detail">{moment.detail}</span>
            </div>
          </article>
        ))}
      </div>

      <p className="moments-closing" data-reveal="left">
        <span>Não importa o horário.</span>
        O momento começa quando a Coca-Cola abre.
      </p>
    </section>
  );
}
