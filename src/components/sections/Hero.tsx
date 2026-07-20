import { ArrowDown } from 'lucide-react';
import { HeroIllustration } from './HeroIllustration';
import { useTypewriterLoop } from '@/hooks/useTypewriterLoop';

const roles = [
  'Développeur Full Stack',
  'Intégrateur Front-end',
  "Concepteur de sites web et d'applications",
  "Concepteur d'applications basée sur IA",
  'Web Disign(UI/UX)',
  'Automatisation et optimisation de performance',
];

export function Hero() {
  const role = useTypewriterLoop(roles);

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden px-6 py-24 sm:px-10"
      style={{
        backgroundImage:
          'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        {/* Colonne texte */}
        <div>
          <div className="border-border animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1">
            <span className="relative flex h-2 w-2">
              <span className="bg-accent-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
              <span className="bg-accent-primary relative inline-flex h-2 w-2 rounded-full" />
            </span>
            <span className="text-text-secondary font-mono text-xs">
              Disponible pour de nouvelles opportunités
            </span>
          </div>
          <h1
            className="animate-fade-up font-mono text-5xl font-semibold tracking-tight sm:text-7xl"
            style={{ animationDelay: '0.1s' }}
          >
            ENONE
            <span className="text-accent-cta"> Idriss</span>
          </h1>
          <h2
            className="text-accent-primary animate-fade-up relative mt-2 font-mono text-lg sm:text-2xl"
            style={{ animationDelay: '0.15s' }}
          >
            <span aria-hidden="true">
              {role}
              <span className="animate-pulse">|</span>
            </span>
            <span className="sr-only">
              Full Stack Développeur, spécialisé dans la conception d'applications
              propulsées par l'intelligence artificielle
            </span>
          </h2>
          <p
            className="text-text-secondary animate-fade-up mt-6 max-w-xl text-base"
            style={{ animationDelay: '0.2s' }}
          >
            Je conçois des produits web accessibles et des applications propulsées par
            l'intelligence artificielle — de la maquette au modèle en production.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap gap-4"
            style={{ animationDelay: '0.3s' }}
          >
            <a
              href="#projects"
              className="bg-accent-cta text-on-cta rounded-md px-6 py-3 font-mono text-sm font-medium transition-transform hover:scale-[1.02]"
            >
              Voir les projets
            </a>
            <a
              href="#contact"
              className="border-border rounded-md border px-6 py-3 font-mono text-sm font-medium transition-colors hover:opacity-80"
            >
              Me contacter
            </a>
          </div>
        </div>

        {/* Colonne illustration — masquée sur petit écran */}
        <div
          className="animate-fade-up hidden justify-self-center lg:flex"
          style={{ animationDelay: '0.3s' }}
        >
          <HeroIllustration />
        </div>
      </div>

      <div
        className="animate-fade-up absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ animationDelay: '0.5s' }}
        aria-hidden="true"
      >
        <ArrowDown className="text-text-secondary h-5 w-5 animate-bounce" />
      </div>
    </section>
  );
}
