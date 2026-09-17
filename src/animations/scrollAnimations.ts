type ScrollAnimationRefs = {
  root: HTMLElement;
  hero: HTMLElement;
  bottle: HTMLElement;
  experience: HTMLElement;
  flavors: HTMLElement;
  recipes: HTMLElement;
  cta: HTMLElement;
};

type BottlePose = {
  x: number;
  y: number;
  scale: number;
  rotation: number;
};

type ScrollTarget = {
  element: HTMLElement;
  from: number;
  to: number;
  start: number;
  end: number;
  unit?: 'px' | '%';
  property?: 'translateY' | 'rotate' | 'scale';
};

const sectionVariableNames = [
  '--section-progress',
  '--section-drift',
  '--section-wipe',
  '--section-glow',
] as const;

function queryAll(target: HTMLElement, selector: string) {
  return Array.from(target.querySelectorAll<HTMLElement>(selector));
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

function lerp(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

function easeInOut(progress: number) {
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

function mixPose(from: BottlePose, to: BottlePose, progress: number): BottlePose {
  const eased = easeInOut(clamp(progress));

  return {
    x: lerp(from.x, to.x, eased),
    y: lerp(from.y, to.y, eased),
    scale: lerp(from.scale, to.scale, eased),
    rotation: lerp(from.rotation, to.rotation, eased),
  };
}

function sectionProgressFromRect(rect: DOMRect, startRatio = 1, endRatio = 0) {
  const start = window.innerHeight * startRatio;
  const end = window.innerHeight * endRatio;

  return clamp((start - rect.top) / (start - end));
}

function isRectNearViewport(rect: DOMRect) {
  return rect.bottom > -window.innerHeight * 0.35 && rect.top < window.innerHeight * 1.35;
}

function revealElements(root: HTMLElement, hero: HTMLElement) {
  const reveals = queryAll(root, '[data-reveal]').filter((element) => !hero.contains(element));
  const clips = queryAll(root, '[data-clip]');
  const cleanup: Array<() => void> = [];

  const getRevealTransform = (element: HTMLElement) => {
    const type = element.dataset.reveal;

    if (type === 'left') {
      return 'translate3d(-42px, 18px, 0) rotate(-1deg)';
    }

    if (type === 'right') {
      return 'translate3d(42px, 18px, 0) rotate(1deg)';
    }

    if (type === 'zoom') {
      return 'translate3d(0, 28px, 0) scale(0.94)';
    }

    if (type === 'pop') {
      return 'translate3d(0, 34px, 0) scale(0.88) rotate(-2deg)';
    }

    return 'translate3d(0, 54px, 0)';
  };

  reveals.forEach((element, index) => {
    const delay = Number.parseFloat(element.dataset.revealDelay ?? '');
    const fallbackDelay = index * 55;

    element.style.opacity = '0';
    element.style.filter = 'blur(6px)';
    element.style.transform = getRevealTransform(element);
    element.style.willChange = 'opacity, transform, filter';
    element.style.transition =
      'opacity 760ms cubic-bezier(0.22, 1, 0.36, 1), transform 820ms cubic-bezier(0.22, 1, 0.36, 1), filter 760ms cubic-bezier(0.22, 1, 0.36, 1)';
    element.style.transitionDelay = `${Number.isFinite(delay) ? delay : fallbackDelay}ms`;
  });

  clips.forEach((element) => {
    const direction = element.dataset.clip;
    const initialClip =
      direction === 'left'
        ? 'inset(0% 100% 0% 0% round 2rem)'
        : direction === 'right'
          ? 'inset(0% 0% 0% 100% round 2rem)'
          : 'inset(0% 0% 100% 0% round 2rem)';

    element.style.clipPath = initialClip;
    element.style.willChange = 'clip-path';
    element.style.transition = 'clip-path 820ms cubic-bezier(0.22, 1, 0.36, 1)';
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const target = entry.target as HTMLElement;
        target.style.opacity = '1';
        target.style.filter = 'blur(0px)';
        target.style.transform = 'translate3d(0, 0, 0)';
        target.style.willChange = 'auto';
        revealObserver.unobserve(target);
      });
    },
    { rootMargin: '0px 0px -18% 0px', threshold: 0.01 },
  );

  const clipObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const target = entry.target as HTMLElement;
        target.style.clipPath = 'inset(0% 0% 0% 0% round 2rem)';
        target.style.willChange = 'auto';
        clipObserver.unobserve(target);
      });
    },
    { rootMargin: '0px 0px -20% 0px', threshold: 0.01 },
  );

  reveals.forEach((element) => revealObserver.observe(element));
  clips.forEach((element) => clipObserver.observe(element));

  cleanup.push(() => revealObserver.disconnect());
  cleanup.push(() => clipObserver.disconnect());

  return () => cleanup.forEach((run) => run());
}

function buildScrollTargets({
  root,
  hero,
  experience,
  flavors,
  recipes,
  cta,
}: Pick<ScrollAnimationRefs, 'root' | 'hero' | 'experience' | 'flavors' | 'recipes' | 'cta'>) {
  const targets: ScrollTarget[] = [
    ...queryAll(hero, '.hero-word').map((element) => ({
      element,
      from: 0,
      to: -14,
      start: 0,
      end: 1,
      unit: '%' as const,
      property: 'translateY' as const,
    })),
    ...queryAll(hero, '.hero-line').map((element) => ({
      element,
      from: 0,
      to: -10,
      start: 0,
      end: 1,
      unit: '%' as const,
      property: 'translateY' as const,
    })),
  ];

  const heroStageRing = hero.querySelector<HTMLElement>('.hero-stage-ring');
  const experienceMedia = experience.querySelector<HTMLElement>('.experience-media-frame');
  const ctaSphere = cta.querySelector<HTMLElement>('.cta-sphere');
  const allowDecorativeParallax = window.matchMedia('(min-width: 760px)').matches;

  if (heroStageRing) {
    targets.push({
      element: heroStageRing,
      from: 0,
      to: 10,
      start: 0,
      end: 1,
      property: 'rotate',
    });
  }

  if (experienceMedia) {
    targets.push({
      element: experienceMedia,
      from: 10,
      to: -18,
      start: 1,
      end: 0,
      unit: '%' as const,
      property: 'translateY',
    });
  }

  queryAll(flavors, '.flavor-card').forEach((element, index) => {
    targets.push({
      element,
      from: 0,
      to: -14 - index * 2,
      start: 1,
      end: -0.05,
      unit: 'px',
      property: 'translateY',
    });
  });

  queryAll(recipes, '.recipe-card').forEach((element) => {
    targets.push({
      element,
      from: 36,
      to: -12,
      start: 0.9,
      end: 0.16,
      unit: 'px',
      property: 'translateY',
    });
  });

  if (ctaSphere) {
    targets.push({
      element: ctaSphere,
      from: 0.88,
      to: 1.22,
      start: 1,
      end: 0,
      property: 'scale',
    });
  }

  queryAll(root, '[data-parallax]').forEach((element) => {
    if (!allowDecorativeParallax) {
      return;
    }

    if (element === experienceMedia) {
      return;
    }

    const amount = Number.parseFloat(element.dataset.parallax ?? '12');

    if (!Number.isFinite(amount)) {
      return;
    }

    // o hero já nasce ocupando a tela: medido como as outras seções o
    // progresso sairia saturado em 1 e a camada nunca se moveria
    const insideHero = hero.contains(element);

    targets.push({
      element,
      from: insideHero ? 0 : amount,
      to: insideHero ? -amount : -amount,
      start: insideHero ? 0 : 1,
      end: insideHero ? -1 : 0,
      unit: 'px',
      property: 'translateY',
    });
  });

  return targets;
}

function applySectionVariables(section: HTMLElement, rect: DOMRect) {
  const progress = sectionProgressFromRect(rect, 1.05, -0.08);
  const focus = sectionProgressFromRect(rect, 0.86, 0.14);
  const drift = lerp(42, -42, focus);
  const wipe = lerp(0, 100, progress);
  const glow = lerp(0.22, 0.72, Math.sin(focus * Math.PI));

  section.style.setProperty('--section-progress', progress.toFixed(4));
  section.style.setProperty('--section-drift', `${drift.toFixed(2)}px`);
  section.style.setProperty('--section-wipe', `${wipe.toFixed(2)}%`);
  section.style.setProperty('--section-glow', glow.toFixed(4));
}

function applyScrollTarget(target: ScrollTarget, sectionRects: Map<HTMLElement, DOMRect>) {
  const section = target.element.closest('section') as HTMLElement | null;
  const rect = section ? sectionRects.get(section) : undefined;

  if (rect && !isRectNearViewport(rect)) {
    return;
  }

  const progress = rect ? sectionProgressFromRect(rect, target.start, target.end) : 0;
  const value = lerp(target.from, target.to, progress);

  if (target.property === 'rotate') {
    target.element.style.setProperty('--scroll-rotate', `${value}deg`);
    target.element.style.setProperty('--scroll-rotate-invert', `${-value}deg`);
    return;
  }

  if (target.property === 'scale') {
    target.element.style.setProperty('--scroll-scale', String(value));
    return;
  }

  target.element.style.setProperty('--scroll-y', `${value}${target.unit ?? 'px'}`);
}

function createBottleController(
  root: HTMLElement,
  bottle: HTMLElement,
  flavors: HTMLElement,
  experience: HTMLElement,
) {
  const flavorSlot = flavors.querySelector<HTMLElement>('[data-flavor-slot]');
  const bottleImage = bottle.querySelector<HTMLImageElement>('.bottle-image');
  const bottleHalo = bottle.querySelector<HTMLElement>('.bottle-halo');
  const bottleShadow = bottle.querySelector<HTMLElement>('.bottle-floor-shadow');
  const desktopQuery = window.matchMedia('(min-width: 960px)');

  if (!flavorSlot) {
    return () => undefined;
  }

  let frame = 0;

  const getBaseCenter = () => {
    const top = Number.parseFloat(window.getComputedStyle(bottle).top) || window.innerHeight * 0.3;
    const height = bottle.offsetHeight || bottle.getBoundingClientRect().height || 360;

    return {
      x: window.innerWidth / 2,
      y: top + height / 2,
    };
  };

  const poseToTarget = (): BottlePose => {
    const slotRect = flavorSlot.getBoundingClientRect();
    const base = getBaseCenter();
    const bottleWidth = bottle.offsetWidth || 180;
    const bottleHeight = bottleImage?.offsetHeight || bottle.offsetHeight || 360;
    const widthScale = (slotRect.width * 1.18) / bottleWidth;
    const heightScale = (slotRect.height * 1.02) / bottleHeight;
    const targetScale = clamp(Math.min(widthScale, heightScale), 0.28, 0.86);

    return {
      x: slotRect.left + slotRect.width / 2 - base.x,
      y: slotRect.top + slotRect.height / 2 - base.y,
      scale: targetScale,
      rotation: 0,
    };
  };

  const viewportPose = (
    xRatio: number,
    yRatio: number,
    scale: number,
    rotation: number,
  ): BottlePose => {
    const base = getBaseCenter();

    return {
      x: window.innerWidth * xRatio - base.x,
      y: window.innerHeight * yRatio - base.y,
      scale,
      rotation,
    };
  };

  // a lata viajante só entra em cena quando a seção do cotidiano (que já tem a
  // sua própria lata) sai da tela — antes disso as duas se sobrepõem
  const getVisibility = () => {
    const rect = experience.getBoundingClientRect();
    const fadeStart = window.innerHeight * 0.4;
    const fadeEnd = window.innerHeight * 0.05;

    return clamp((fadeStart - rect.bottom) / (fadeStart - fadeEnd));
  };

  const getTravelProgress = () => {
    const slotRect = flavorSlot.getBoundingClientRect();
    const slotDocumentCenter = window.scrollY + slotRect.top + slotRect.height / 2;
    const lockPoint = desktopQuery.matches ? 0.58 : 0.62;
    const minimumDistance = window.innerHeight * (desktopQuery.matches ? 1.35 : 1.05);
    const end = Math.max(minimumDistance, slotDocumentCenter - window.innerHeight * lockPoint);

    return clamp(window.scrollY / end);
  };

  const calculatePose = () => {
    const isDesktop = desktopQuery.matches;
    const target = poseToTarget();
    const progress = getTravelProgress();

    const start: BottlePose = isDesktop
      ? viewportPose(0.87, 0.56, 0.66, 7)
      : viewportPose(0.95, 1.0, 0.42, 6);

    const rightGate = isDesktop
      ? viewportPose(0.82, 0.43, 0.78, 9)
      : viewportPose(0.56, 0.26, 0.76, -1);
    const dropGate = isDesktop
      ? viewportPose(0.82, 0.66, 0.66, 12)
      : viewportPose(0.52, 0.5, 0.66, 2);

    if (progress < 0.42) {
      return mixPose(start, rightGate, progress / 0.42);
    }

    if (progress < 0.72) {
      return mixPose(rightGate, dropGate, (progress - 0.42) / 0.3);
    }

    return mixPose(dropGate, target, (progress - 0.72) / 0.28);
  };

  const update = () => {
    frame = 0;

    const progress = getTravelProgress();
    const pose = calculatePose();

    bottle.style.opacity = getVisibility().toFixed(3);
    bottle.style.transformOrigin = '50% 50%';
    bottle.style.transform = [
      'translateX(-50%)',
      `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, 0)`,
      `scale(${pose.scale.toFixed(4)})`,
      `rotate(${pose.rotation.toFixed(2)}deg)`,
    ].join(' ');

    if (bottleHalo) {
      bottleHalo.style.opacity = String(lerp(0.9, 0.18, progress));
    }

    if (bottleShadow) {
      bottleShadow.style.opacity = String(lerp(1, 0.26, progress));
    }

    root.style.setProperty('--bottle-lock-progress', progress.toFixed(4));
  };

  const requestUpdate = () => {
    if (frame) {
      return;
    }

    frame = window.requestAnimationFrame(update);
  };

  const imageReady = () => requestUpdate();

  bottle.style.opacity = '0';
  bottle.style.willChange = 'transform, opacity';
  requestUpdate();

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  flavorSlot.addEventListener('transitionend', requestUpdate);
  bottleImage?.addEventListener('load', imageReady);

  return () => {
    if (frame) {
      window.cancelAnimationFrame(frame);
    }

    window.removeEventListener('scroll', requestUpdate);
    window.removeEventListener('resize', requestUpdate);
    flavorSlot.removeEventListener('transitionend', requestUpdate);
    bottleImage?.removeEventListener('load', imageReady);
    root.style.removeProperty('--bottle-lock-progress');
    bottle.style.removeProperty('will-change');
    bottle.style.removeProperty('transform');
    bottle.style.removeProperty('transform-origin');
    bottle.style.removeProperty('opacity');
  };
}

export function initScrollAnimations({
  root,
  hero,
  bottle,
  experience,
  flavors,
  recipes,
  cta,
}: ScrollAnimationRefs) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: Array<() => void> = [];
  const scrollTargets = buildScrollTargets({ root, hero, experience, flavors, recipes, cta });
  const sections = [hero, experience, flavors, recipes, cta];
  let frame = 0;

  if (prefersReducedMotion) {
    bottle.style.opacity = '0';
    return () => {
      bottle.style.removeProperty('opacity');
    };
  }

  cleanups.push(revealElements(root, hero));
  cleanups.push(createBottleController(root, bottle, flavors, experience));

  const updateScrollEffects = () => {
    frame = 0;
    const sectionRects = new Map<HTMLElement, DOMRect>(
      sections.map((section) => [section, section.getBoundingClientRect()]),
    );

    sections.forEach((section) => {
      const rect = sectionRects.get(section);

      if (rect && isRectNearViewport(rect)) {
        applySectionVariables(section, rect);
      }
    });

    scrollTargets.forEach((target) => applyScrollTarget(target, sectionRects));
  };

  const requestUpdate = () => {
    if (frame) {
      return;
    }

    frame = window.requestAnimationFrame(updateScrollEffects);
  };

  requestUpdate();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);

  return () => {
    cleanups.forEach((cleanup) => cleanup());

    if (frame) {
      window.cancelAnimationFrame(frame);
    }

    window.removeEventListener('scroll', requestUpdate);
    window.removeEventListener('resize', requestUpdate);

    scrollTargets.forEach((target) => {
      target.element.style.removeProperty('--scroll-y');
      target.element.style.removeProperty('--scroll-rotate');
      target.element.style.removeProperty('--scroll-rotate-invert');
      target.element.style.removeProperty('--scroll-scale');
    });

    sections.forEach((section) => {
      sectionVariableNames.forEach((property) => section.style.removeProperty(property));
    });
  };
}
