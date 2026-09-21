import { useState } from 'react';

const results = [
  ['Coca-Cola Original', 'Você gosta do que é clássico, intenso e impossível de confundir.'],
  ['Coca-Cola Zero', 'Você quer o sabor marcante com uma escolha mais leve.'],
  ['Coca-Cola Diet', 'Seu estilo é leve, direto e com personalidade própria.'],
  ['Coca-Cola Vanilla', 'Você procura uma pausa doce, cremosa e inesperada.'],
];

export function Quiz() {
  const [choice, setChoice] = useState<number | null>(null);
  const result = choice === null ? null : results[choice];

  return (
    <section className="section quiz-section" id="quiz">
      <div className="quiz-card">
        <span className="eyebrow eyebrow-light">Descubra seu sabor</span>
        <h2>Qual Coca combina com você?</h2>
        {result ? <div className="quiz-result"><span>Sua combinação</span><strong>{result[0]}</strong><p>{result[1]}</p><button type="button" onClick={() => setChoice(null)}>Refazer quiz</button></div> : <div className="quiz-question"><p>Quando a pausa começa, você procura…</p><div className="quiz-options">{['O clássico de sempre', 'Mais contraste', 'Leveza', 'Algo diferente'].map((label, index) => <button type="button" key={label} onClick={() => setChoice(index)}>{label}<span>→</span></button>)}</div></div>}
      </div>
    </section>
  );
}
