import { useLayoutEffect, useRef } from 'react';
import { Bottle } from './components/Bottle';
import { AmbientLayers } from './components/AmbientLayers';
import { CTA } from './components/CTA';
import { Experience } from './components/Experience';
import { Flavors, type FlavorItem } from './components/Flavors';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Recipes, type RecipeItem } from './components/Recipes';
import { ScrollProgress } from './components/ScrollProgress';
import { type StatItem } from './components/StatsCard';
import { initScrollAnimations } from './animations/scrollAnimations';

const stats: StatItem[] = [
  {
    value: 'Global',
    label: 'presença',
    context: 'Coca-Cola aparece em qualquer lugar, com o mesmo vermelho reconhecível.',
  },
  {
    value: 'Ice Cold',
    label: 'ritual',
    context: 'A pausa gelada, o copo com gelo e o primeiro gole continuam sendo o centro.',
  },
  {
    value: '1886',
    label: 'desde Atlanta',
    context: 'Uma marca clássica, redesenhada aqui com linguagem de experiência digital.',
  },
];

const flavors: FlavorItem[] = [
  {
    id: 'classic',
    index: '01',
    name: 'Coca-Cola Original',
    note: 'O sabor clássico que define a marca e continua sendo o centro da história.',
    detail: 'Vermelho, gelo e reconhecimento imediato em cada detalhe.',
    image: '/assets/coke-original-can.webp',
    artX: '0rem',
    artY: '0rem',
    artRotate: '0deg',
    artScale: '1',
    artWidth: '0rem',
    accent: '#e41c23',
    glow: 'rgba(228, 28, 35, 0.32)',
    format: 'can',
  },
  {
    id: 'zero',
    index: '02',
    name: 'Coca-Cola Zero Açúcar',
    note: 'A mesma assinatura da Coca-Cola, com zero açúcar e presença limpa.',
    detail: 'Mais contraste, mesma identidade e o mesmo impacto visual de sempre.',
    image: '/assets/coke-zero-can.webp',
    artX: '-0.5rem',
    artY: '0.5rem',
    artRotate: '-6deg',
    artScale: '0.98',
    artWidth: '10.8rem',
    accent: '#111111',
    glow: 'rgba(17, 17, 17, 0.2)',
    format: 'can',
  },
  {
    id: 'diet',
    index: '03',
    name: 'Coca-Cola Diet',
    note: 'Leve no açúcar, seca no final e fiel à experiência Coca-Cola.',
    detail: 'Uma versão clássica para continuar gelada, icônica e fácil de reconhecer.',
    image: '/assets/coke-diet-can.webp',
    artX: '0.25rem',
    artY: '-0.1rem',
    artRotate: '-3deg',
    artScale: '1.02',
    artWidth: '8.6rem',
    accent: '#b30f17',
    glow: 'rgba(179, 15, 23, 0.22)',
    format: 'can',
  },
  {
    id: 'vanilla',
    index: '04',
    name: 'Coca-Cola Vanilla',
    note: 'Notas cremosas, final doce e aquele brilho de edição especial.',
    detail: 'Uma versão para servir diferente sem perder a assinatura da marca.',
    image: '/assets/coke-vanilla-can.webp',
    artX: '-0.15rem',
    artY: '-0.25rem',
    artRotate: '-2deg',
    artScale: '1.01',
    artWidth: '10.6rem',
    accent: '#9a4d2b',
    glow: 'rgba(154, 77, 43, 0.22)',
    format: 'can',
  },
  {
    id: 'coffee',
    index: '05',
    name: 'Coca-Cola Café',
    note: 'Coca-Cola com toque de café para uma pausa mais intensa e urbana.',
    detail: 'O vermelho clássico encontra notas tostadas em uma versão mais marcante.',
    image: '/assets/coke-coffee-can.webp',
    artX: '0.25rem',
    artY: '0rem',
    artRotate: '4deg',
    artScale: '0.98',
    artWidth: '9.2rem',
    accent: '#5a2a1e',
    glow: 'rgba(90, 42, 30, 0.24)',
    format: 'can',
  },
];

const recipes: RecipeItem[] = [
  {
    id: 'midnight-spark',
    eyebrow: 'Momento Coca-Cola',
    title: 'Coca-Cola Float',
    description:
      'Coca-Cola gelada com sorvete de baunilha, aquele clássico de lanchonete antiga.',
    detail: 'Cremoso, retrô e feito para servir bem gelado.',
    artwork: '/assets/coke-glass-real.webp',
    accent: '#f3d6a3',
  },
  {
    id: 'lexington-float',
    eyebrow: 'Momento Coca-Cola',
    title: 'Coca-Cola à Moda Antiga',
    description:
      'Inspirada no Lexington Candy Shop: xarope de Coca-Cola, soda e sorvete de baunilha no copo.',
    detail: 'Soda fountain, espuma cremosa e balcão de 1925.',
    artwork: '/assets/coke-float.webp',
    accent: '#f0c78f',
  },
  {
    id: 'cherry-afterglow',
    eyebrow: 'Momento Coca-Cola',
    title: 'Coca-Cola Servida',
    description:
      'Copo baixo, gelo, espuma e Coca-Cola recém-servida como nos anúncios clássicos.',
    detail: 'Borbujas, gelo e aquele brilho âmbar de refrigerante servido na hora.',
    artwork: '/assets/coke-served-glass.webp',
    accent: '#d46a22',
  },
];

function App() {
  const mainRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLElement>(null);
  const flavorsRef = useRef<HTMLElement>(null);
  const recipesRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (
      !mainRef.current ||
      !heroRef.current ||
      !bottleRef.current ||
      !experienceRef.current ||
      !flavorsRef.current ||
      !recipesRef.current ||
      !ctaRef.current
    ) {
      return undefined;
    }

    return initScrollAnimations({
      root: mainRef.current,
      hero: heroRef.current,
      bottle: bottleRef.current,
      experience: experienceRef.current,
      flavors: flavorsRef.current,
      recipes: recipesRef.current,
      cta: ctaRef.current,
    });
  }, []);

  return (
    <div className="app-shell">
      <ScrollProgress />
      <AmbientLayers />
      <Navbar />
      <Bottle ref={bottleRef} />

      <main id="main" className="app-main" ref={mainRef}>
        <Hero ref={heroRef} stats={stats} />
        <Experience ref={experienceRef} />
        <Flavors ref={flavorsRef} items={flavors} />
        <Recipes ref={recipesRef} items={recipes} />
        <CTA ref={ctaRef} />
      </main>
    </div>
  );
}

export default App;
