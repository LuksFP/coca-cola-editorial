import { useLayoutEffect, useRef } from 'react';
import { AmbientLayers } from './components/AmbientLayers';
import { CTA } from './components/CTA';
import { Experience } from './components/Experience';
import { History } from './components/History';
import { Hero } from './components/Hero';
import { Moments } from './components/Moments';
import { Navbar } from './components/Navbar';
import { Quiz } from './components/Quiz';
import { Recipes, type RecipeItem } from './components/Recipes';
import { ScrollProgress } from './components/ScrollProgress';
import { Serve } from './components/Serve';
import { type StatItem } from './components/StatsCard';
import { initScrollAnimations } from './animations/scrollAnimations';

const stats: StatItem[] = [
  {
    value: 'Global',
    label: 'presença',
    context: 'Um vermelho que chega antes do primeiro gole e fica depois dele.',
  },
  {
    value: 'Ice Cold',
    label: 'ritual',
    context: 'Gelo, copo e o estalo da lata. A pausa começa assim.',
  },
  {
    value: '1886',
    label: 'desde Atlanta',
    context: 'Mais de um século transformando pausas em memórias.',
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
  const experienceRef = useRef<HTMLElement>(null);
  const recipesRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (
      !mainRef.current ||
      !heroRef.current ||
      !recipesRef.current ||
      !ctaRef.current
    ) {
      return undefined;
    }

    return initScrollAnimations({
      root: mainRef.current,
      hero: heroRef.current,
      recipes: recipesRef.current,
      cta: ctaRef.current,
    });
  }, []);

  return (
    <div className="app-shell">
      <ScrollProgress />
      <AmbientLayers />
      <Navbar />

      <main id="main" className="app-main" ref={mainRef}>
        <Hero ref={heroRef} stats={stats} />
        <Experience ref={experienceRef} />
        <Moments />
        <Serve />
        <History />
        <Recipes ref={recipesRef} items={recipes} />
        <Quiz />
        <CTA ref={ctaRef} />
      </main>
    </div>
  );
}

export default App;
