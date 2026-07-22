import { useEffect, useRef, useState } from 'react';

/**
 * Détecte quand un élément entre dans la zone visible de l'écran (viewport),
 * pour déclencher une apparition en douceur au scroll plutôt qu'un affichage
 * brutal. Une fois révélé, l'élément le reste (pas de disparition si on
 * remonte) — c'est le comportement attendu pour du contenu de page, pas
 * une animation répétée à chaque passage.
 */
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node); // révélé une fois pour toutes : plus besoin de surveiller
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
