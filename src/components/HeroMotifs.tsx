/**
 * Camadas decorativas do hero: os ícones que o público liga à Coca-Cola
 * (urso polar e Papai Noel em foto recortada, garrafa contour e flocos),
 * cada um com uma taxa de parallax própria para dar profundidade.
 * Créditos e licenças das fotos: public/assets/CREDITS.md
 */
export function HeroMotifs() {
  return (
    <div className="hero-motifs" aria-hidden="true">
      <img
        className="hero-motif hero-motif--bear"
        src="/assets/polar-bear.webp"
        alt=""
        loading="lazy"
        draggable="false"
        data-parallax="46"
      />

      <img
        className="hero-motif hero-motif--santa"
        src="/assets/santa-claus.webp"
        alt=""
        loading="lazy"
        draggable="false"
        data-parallax="30"
      />

      <svg className="hero-motif hero-motif--bottle" viewBox="0 0 120 320" data-parallax="66">
        <path
          className="hero-motif-fill"
          d="M48 8h24c3 0 5 2 5 5l-2 16c-1 7 1 12 5 17 9 11 13 22 12 36l-4 44c-1 9 1 15 5 22 6 11 8 21 7 34l-6 108c-1 15-13 26-28 26h-8c-15 0-27-11-28-26L24 182c-1-13 1-23 7-34 4-7 6-13 5-22l-4-44c-1-14 3-25 12-36 4-5 6-10 5-17l-2-16c0-3 2-5 5-5Z"
        />
        <path className="hero-motif-line" d="M40 96c14 6 26 6 40 0M36 150c16 7 32 7 48 0M34 214c17 8 35 8 52 0" />
      </svg>

      <svg className="hero-motif hero-motif--flakes" viewBox="0 0 300 300" data-parallax="22">
        <g className="hero-motif-line">
          <path d="M60 30v60M30 60h60M38 38l44 44M82 38 38 82" />
          <path d="M215 120v44M193 142h44M199 126l32 32M231 126l-32 32" />
          <path d="M120 215v40M100 235h40M106 221l28 28M134 221l-28 28" />
        </g>
      </svg>
    </div>
  );
}
