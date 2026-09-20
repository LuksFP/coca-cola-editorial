import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

const PRODUCTS = [
  {
    label: 'Coca-Cola Original',
    shortLabel: 'Original',
    image: '/assets/coke-original-can-studio.png',
    caption: 'Rótulo, brilho e o vermelho clássico. Nada além do necessário.',
  },
  {
    label: 'Coca-Cola Zero Açúcar',
    shortLabel: 'Zero',
    image: '/assets/coke-zero-can.webp',
    caption: 'Mais contraste, zero açúcar e o mesmo ritual gelado.',
  },
  {
    label: 'Coca-Cola Diet',
    shortLabel: 'Diet',
    image: '/assets/coke-diet-can.webp',
    caption: 'Leve, seca no final e feita para uma pausa mais leve.',
  },
] as const;

export const Experience = forwardRef<HTMLElement>(function Experience(_, ref) {
  const sectionRef = useRef<HTMLElement>(null);
  const [productIndex, setProductIndex] = useState(0);
  const product = PRODUCTS[productIndex];

  useImperativeHandle(ref, () => sectionRef.current as HTMLElement);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const rotation = window.setInterval(() => {
      setProductIndex((current) => (current + 1) % PRODUCTS.length);
    }, 4800);

    return () => window.clearInterval(rotation);
  }, []);

  const showPrevious = () => {
    setProductIndex((current) => (current - 1 + PRODUCTS.length) % PRODUCTS.length);
  };

  const showNext = () => {
    setProductIndex((current) => (current + 1) % PRODUCTS.length);
  };

  return (
    <section id="story" className="section experience-section" ref={sectionRef}>
      <div className="experience-band">
        <div className="experience-fizz" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <svg
          className="experience-bear-holder"
          viewBox="0 0 420 520"
          aria-hidden="true"
          focusable="false"
        >
          <path
            className="bear-holder-shadow"
            d="M77 461c36-17 218-19 267-4 25 8 28 24 4 34-39 17-221 20-280 4-27-8-27-22 9-34Z"
          />
          <path
            className="bear-holder-body"
            d="M114 234c10-72 50-113 116-113 68 0 111 43 122 115l22 147c8 51-24 84-79 84H165c-55 0-87-33-79-84l28-149Z"
          />
          <path
            className="bear-holder-head"
            d="M126 120c0-62 43-103 105-103s104 42 104 103c0 59-42 99-104 99s-105-40-105-99Z"
          />
          <path
            className="bear-holder-ear"
            d="M112 86c-20-28 0-61 36-59 16 1 29 10 36 24-28 6-51 18-72 35Z"
          />
          <path
            className="bear-holder-ear"
            d="M278 51c10-25 43-32 63-12 20 19 14 52-11 66-15-24-31-40-52-54Z"
          />
          <path
            className="bear-holder-muzzle"
            d="M173 139c15-20 84-21 101 0 18 21 6 53-24 62-42 12-95-7-90-38 1-8 5-16 13-24Z"
          />
          <path
            className="bear-holder-paw bear-holder-paw--left"
            d="M101 281c-39 12-61 43-55 78 5 34 35 53 73 44 28-7 48-27 56-58"
          />
          <path
            className="bear-holder-paw bear-holder-paw--right"
            d="M350 279c39 12 61 43 55 79-6 34-36 52-74 43-29-7-49-28-56-59"
          />
          <g className="bear-holder-card-edge">
            <rect x="25" y="226" width="90" height="202" rx="36" />
            <path d="M58 254v142" />
          </g>
          <g className="bear-holder-can">
            <rect x="165" y="260" width="130" height="154" rx="28" />
            <path d="M188 284c22-12 64-12 86 0" />
            <path d="M188 391c22 13 64 13 86 0" />
            <text x="230" y="338" textAnchor="middle">ICE</text>
            <text x="230" y="369" textAnchor="middle">COLD</text>
          </g>
          <path
            className="bear-holder-detail"
            d="M198 122c9 8 20 12 34 12 13 0 24-4 33-12"
          />
          <circle className="bear-holder-eye" cx="190" cy="102" r="6" />
          <circle className="bear-holder-eye" cx="265" cy="102" r="6" />
        </svg>
        <div className="experience-copy">
          <span className="eyebrow eyebrow-light">
            O ritual do original
          </span>
          <h2>
            Tem coisas que pedem gelo, copo e tempo.
          </h2>
          <p>
            O primeiro gole desacelera o mundo. O vermelho chama para perto,
            o gelo estala e a pausa encontra seu ritmo.
          </p>

          <div className="experience-notes">
            <span>Gelo até o topo</span>
            <span>Vermelho que chama</span>
            <span>Sabor que fica</span>
          </div>
        </div>

        <div className="experience-media">
          <div className="experience-media-frame is-can">
            <div className="experience-product-label" aria-live="polite">
              <span>{String(productIndex + 1).padStart(2, '0')}—03</span>
              <strong>{product.shortLabel}</strong>
            </div>
            <img
              key={product.image}
              className="experience-product-can"
              src={product.image}
              alt={`Lata de ${product.label}`}
              loading="lazy"
              draggable="false"
            />
            <div className="experience-carousel-controls" aria-label="Escolher produto">
              <button type="button" onClick={showPrevious} aria-label="Produto anterior">
                ←
              </button>
              <div className="experience-carousel-dots">
                {PRODUCTS.map((item, index) => (
                  <button
                    type="button"
                    key={item.shortLabel}
                    className={index === productIndex ? 'is-active' : undefined}
                    onClick={() => setProductIndex(index)}
                    aria-label={`Mostrar Coca-Cola ${item.shortLabel}`}
                    aria-current={index === productIndex ? 'true' : undefined}
                  />
                ))}
              </div>
              <button type="button" onClick={showNext} aria-label="Próximo produto">
                →
              </button>
            </div>
          </div>
          <div className="experience-caption" aria-live="polite">
            {product.caption}
          </div>
        </div>
      </div>
    </section>
  );
});
