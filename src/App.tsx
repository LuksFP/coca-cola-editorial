import { useLayoutEffect, useRef } from 'react';
import { AmbientLayers } from './components/AmbientLayers';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Moments } from './components/Moments';
import { MomentPicker } from './components/MomentPicker';
import { Navbar } from './components/Navbar';
import { Pairings } from './components/Pairings';
import { PauseEnd } from './components/PauseEnd';
import { ScrollProgress } from './components/ScrollProgress';
import { ServeSequence } from './components/ServeSequence';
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

function App() {
  const mainRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const experienceRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!mainRef.current || !heroRef.current) {
      return undefined;
    }

    return initScrollAnimations({
      root: mainRef.current,
      hero: heroRef.current,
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
        <ServeSequence />
        <MomentPicker />
        <Pairings />
        <PauseEnd />
      </main>
    </div>
  );
}

export default App;
