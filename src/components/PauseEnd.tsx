export function PauseEnd() {
  return (
    <section className="pause-end-section" id="pause" aria-labelledby="pause-end-title">
      <div className="pause-end-bridge" aria-hidden="true">
        <span>Do último pedaço ao próximo gole</span>
        <i />
        <strong>Feche a pausa devagar</strong>
      </div>
      <div className="pause-end-backdrop" aria-hidden="true" />
      <div className="pause-end-content" data-reveal="left">
        <span className="eyebrow">Faça uma pausa</span>
        <h2 id="pause-end-title">O mundo pode esperar mais um gole.</h2>
        <p>Desacelere por um instante. Abra uma Coca-Cola e viva o momento que é só seu.</p>
        <a className="pause-end-cta" href="#hero">
          <span>Viva o momento</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </div>
      <div className="pause-end-product" aria-hidden="true" data-reveal="zoom">
        <img src="/assets/coke-original-can-studio.png" alt="" />
        <span className="pause-end-orbit pause-end-orbit--one" />
        <span className="pause-end-orbit pause-end-orbit--two" />
      </div>
      <p className="pause-end-footnote">Coca-Cola · Abra o momento</p>
    </section>
  );
}
