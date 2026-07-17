import { ArrowDown } from 'lucide-react';

export function Hero() {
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
      <div className="mx-auto w-full max-w-5xl">
        <p className="text-accent-primary animate-fade-up mb-4 font-mono text-sm">
          {'// fig. 01 — portrait professionnel'}
        </p>

        <h1
          className="animate-fade-up font-mono text-4xl leading-tight font-semibold tracking-tight sm:text-6xl"
          style={{ animationDelay: '0.1s' }}
        >
          Idriss Enone construit des
          <br />
          <span className="text-accent-cta">interfaces précises</span>, comme des plans.
        </h1>

        <p
          className="text-text-secondary animate-fade-up mt-6 max-w-xl text-lg"
          style={{ animationDelay: '0.2s' }}
        >
          Développeur full-stack spécialisé en React et TypeScript. Je conçois des
          produits web rigoureux, accessibles et rapides — de la maquette au déploiement.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-wrap gap-4"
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
