type Pairing = {
  number: string;
  food: string;
  phrase: string;
  image: string;
  className: string;
};

const PAIRINGS: readonly Pairing[] = [
  { number: '01', food: 'Hambúrguer', phrase: 'O clássico que nunca falha.', image: '/assets/pairing-burger-coke-ai.webp', className: 'burger' },
  { number: '02', food: 'Pizza', phrase: 'Massa quente. Coca-Cola gelada.', image: '/assets/pairing-pizza-coke-ai.webp', className: 'pizza' },
  { number: '03', food: 'Pipoca', phrase: 'A sessão começa no primeiro gole.', image: '/assets/pairing-popcorn-coke-ai.webp', className: 'popcorn' },
  { number: '04', food: 'Pastel', phrase: 'Crocante, quente e bem gelada.', image: '/assets/pairing-pastel-coke-ai.webp', className: 'pastel' },
  { number: '05', food: 'Churrasco', phrase: 'Fumaça pede refrescância.', image: '/assets/pairing-grill-coke-ai.webp', className: 'grill' },
  { number: '06', food: 'Sobremesa', phrase: 'O doce fica ainda melhor.', image: '/assets/pairing-dessert-coke-ai.webp', className: 'dessert' },
];

export function Pairings() {
  return (
    <section className="section pairings-section" id="pairings" aria-labelledby="pairings-title">
      <div className="pairings-heading" data-reveal="left">
        <div>
          <span className="eyebrow">Combina com tudo</span>
          <h2 id="pairings-title">Tem sabor que pede outro.</h2>
        </div>
        <p>Do primeiro pedaço à última batata, existe uma Coca-Cola para acompanhar cada vontade.</p>
      </div>

      <div className="pairings-grid">
        {PAIRINGS.map((pairing, index) => (
          <article className={`pairing-card pairing-card--${pairing.className}`} key={pairing.food} data-reveal={index % 2 ? 'right' : 'left'}>
            <div className="pairing-card-image">
              <img src={pairing.image} alt="" />
              <span>{pairing.number}</span>
            </div>
            <div className="pairing-card-copy">
              <h3>{pairing.food}</h3>
              <p>{pairing.phrase}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
