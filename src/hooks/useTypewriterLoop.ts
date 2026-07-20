import { useEffect, useMemo, useState } from 'react';

interface Options {
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
}

export function useTypewriterLoop(phrases: string[], options: Options = {}): string {
  const { typingSpeed = 60, deletingSpeed = 30, pauseTime = 1800 } = options;

  const prefersReducedMotion = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  const [display, setDisplay] = useState<string>(() =>
    prefersReducedMotion ? phrases[0] : '',
  );
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const current = phrases[phraseIndex % phrases.length];
    const phraseComplete = !isDeleting && display === current;
    const phraseEmpty = isDeleting && display === '';

    // Le délai varie selon la situation, mais dans tous les cas, un seul
    // setTimeout gère la transition — aucun setState ne s'exécute en dehors
    // de son callback, donc jamais de façon synchrone dans l'effet.
    const delay = phraseComplete ? pauseTime : isDeleting ? deletingSpeed : typingSpeed;

    const timeout = setTimeout(() => {
      if (phraseComplete) {
        setIsDeleting(true);
      } else if (phraseEmpty) {
        setIsDeleting(false);
        setPhraseIndex((i) => i + 1);
      } else {
        setDisplay(
          isDeleting
            ? current.slice(0, display.length - 1)
            : current.slice(0, display.length + 1),
        );
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [
    display,
    isDeleting,
    phraseIndex,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseTime,
    prefersReducedMotion,
  ]);

  return display;
}
