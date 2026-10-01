import { useEffect, useRef, useState } from 'react';

type ServeStepId = 'ice' | 'pour' | 'sip';

type ServeStep = {
  id: ServeStepId;
  number: string;
  eyebrow: string;
  title: string;
  text: string;
  label: string;
};

const SERVE_STEPS: readonly ServeStep[] = [
  {
    id: 'ice',
    number: '01',
    eyebrow: 'Primeiro, o frio',
    title: 'Gelo até o topo.',
    text: 'O copo começa cheio de gelo. A pausa já fica mais interessante antes mesmo de abrir a lata.',
    label: 'Gelo no copo',
  },
  {
    id: 'pour',
    number: '02',
    eyebrow: 'Depois, o estalo',
    title: 'Coca-Cola bem gelada.',
    text: 'Incline o copo, deixe a espuma respirar e veja as bolhas encontrarem cada espaço entre o gelo.',
    label: 'Servida devagar',
  },
  {
    id: 'sip',
    number: '03',
    eyebrow: 'Por fim, a pausa',
    title: 'O primeiro gole.',
    text: 'Agora não precisa acelerar. O mundo pode esperar enquanto o sabor faz o resto.',
    label: 'Hora de parar',
  },
];

function isServeStepId(value: string | undefined): value is ServeStepId {
  return SERVE_STEPS.some((step) => step.id === value);
}

export function ServeSequence() {
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeStep, setActiveStep] = useState<ServeStepId>('ice');
  const currentStep = SERVE_STEPS.find((step) => step.id === activeStep) ?? SERVE_STEPS[0];

  useEffect(() => {
    const steps = stepRefs.current.filter((step): step is HTMLElement => step !== null);

    if (!steps.length || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleStep = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleStep) {
          const target = visibleStep.target;

          if (!(target instanceof HTMLElement)) {
            return;
          }

          const nextStep = target.dataset.step;

          if (isServeStepId(nextStep)) {
            setActiveStep(nextStep);
          }
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.1, 0.35, 0.65, 0.9],
      },
    );

    steps.forEach((step) => observer.observe(step));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section serve-sequence-section" id="serve" aria-labelledby="serve-title">
      <div className="serve-sequence-intro" data-reveal="left">
        <div>
          <span className="eyebrow">O ritual em três passos</span>
          <h2 id="serve-title">Sirva do jeito certo.</h2>
        </div>
        <p>
          O segredo não é complicar. É dar tempo para o gelo, a bebida e a pausa
          chegarem juntos ao primeiro gole.
        </p>
      </div>

      <div className="serve-sequence-layout">
        <div className="serve-sequence-steps" aria-label="Passos para servir Coca-Cola">
          {SERVE_STEPS.map((step, index) => (
            <article
              className={`serve-step${activeStep === step.id ? ' is-active' : ''}`}
              data-step={step.id}
              data-reveal={index === 1 ? 'right' : 'left'}
              key={step.id}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
            >
              <div className="serve-step-index">
                <span>{step.number}</span>
                <i aria-hidden="true" />
              </div>
              <div className="serve-step-copy">
                <span className="serve-step-eyebrow">{step.eyebrow}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="serve-sequence-sticky" aria-hidden="true">
          <div className={`serve-stage serve-stage--${activeStep}`}>
            <div className="serve-stage-topline">
              <span>Como servir</span>
              <strong>{currentStep.number} / 03</strong>
            </div>

            <div className="serve-stage-art">
              <div className="serve-stage-layer serve-stage-layer--ice">
                <img src="/assets/serve-ice-ai.webp" alt="" />
              </div>
              <div className="serve-stage-layer serve-stage-layer--pour">
                <img src="/assets/serve-pour-ai.webp" alt="" />
              </div>
              <div className="serve-stage-layer serve-stage-layer--sip">
                <img src="/assets/serve-sip-ai.webp" alt="" />
              </div>
              <span className="serve-stage-orbit serve-stage-orbit--one" />
              <span className="serve-stage-orbit serve-stage-orbit--two" />
              <span className="serve-stage-bubble serve-stage-bubble--one" />
              <span className="serve-stage-bubble serve-stage-bubble--two" />
            </div>

            <div className="serve-stage-bottomline">
              <span>{currentStep.label}</span>
              <span className="serve-stage-line" />
              <span>Ice cold</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
