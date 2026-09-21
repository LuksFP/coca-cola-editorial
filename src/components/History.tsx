const history = [
  ['1886', 'O primeiro gole', 'Em Atlanta, uma nova receita começa a escrever uma história mundial.'],
  ['1915', 'Uma forma reconhecível', 'A garrafa contour nasce para ser identificada até no escuro.'],
  ['1950', 'A pausa vira cultura', 'Coca-Cola entra nas mesas, nos cinemas e nas memórias de gerações.'],
  ['Hoje', 'Ainda gelada', 'O ritual continua: abrir, servir, compartilhar e fazer uma pausa.'],
];

export function History() {
  return (
    <section className="section history-section" id="history">
      <div className="history-intro"><span className="eyebrow">Desde 1886</span><h2>Uma pausa que atravessa o tempo.</h2></div>
      <div className="history-timeline">
        {history.map(([year, title, text]) => <article key={year}><span className="history-year">{year}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
      </div>
    </section>
  );
}
