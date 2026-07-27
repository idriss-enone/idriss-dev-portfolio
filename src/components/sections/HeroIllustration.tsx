interface OrbitBadge {
  label: string;
  xPercent: number;
  yPercent: number;
}

// Positions en pourcentage du conteneur (calculées sur un pentagone régulier
// de rayon 130px dans un espace de référence de 320×320px). En pourcentage
// plutôt qu'en pixels fixes, ces positions restent justes quelle que soit
// la taille réelle du conteneur.
const orbitBadges: OrbitBadge[] = [
  { label: 'React', xPercent: 50, yPercent: 9.4 },
  { label: 'TypeScript', xPercent: 88.75, yPercent: 37.5 },
  { label: 'Node.js', xPercent: 73.75, yPercent: 82.8 },
  { label: 'Python', xPercent: 26.25, yPercent: 82.8 },
  { label: 'OpenAI API', xPercent: 11.25, yPercent: 37.5 },
];

export function HeroIllustration() {
  return (
    <div className="relative h-96 w-96" aria-hidden="true">
      {/* Le SVG remplit tout le conteneur ; son viewBox interne (320×320)
          se met automatiquement à l'échelle, quelle que soit la taille CSS
          réelle du conteneur — pas besoin de recalculer quoi que ce soit ici */}
      <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full" fill="none">
        <circle
          cx="160"
          cy="160"
          r="130"
          stroke="var(--border-color)"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="animate-spin-slow"
          style={{ transformOrigin: '160px 160px' }}
        />
        {orbitBadges.map((badge) => (
          <line
            key={badge.label}
            x1="160"
            y1="160"
            x2={(badge.xPercent / 100) * 320}
            y2={(badge.yPercent / 100) * 320}
            stroke="var(--border)"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Halo pulsant derrière le badge central — évoque un "cœur" actif */}
      <div
        className="bg-accent-primary/20 absolute h-48 w-48 animate-pulse rounded-full blur-2xl"
        style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
      />

      {/* Badge central */}
      <div
        className="border-accent-primary bg-surface absolute flex h-36 w-36 flex-col items-center justify-center rounded-full border-2"
        style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
      >
        <span className="font-mono text-3xl font-semibold">IE</span>
        <span className="text-text-secondary mt-1 font-mono text-xs tracking-widest">
          DEV
        </span>
      </div>

      {/* Badges de stack en orbite */}
      {orbitBadges.map((badge) => (
        <span
          key={badge.label}
          className="border-border bg-bg text-text-secondary absolute rounded-full border px-3 py-1 font-mono text-xs transition-transform hover:scale-105"
          style={{
            left: `${badge.xPercent}%`,
            top: `${badge.yPercent}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          {badge.label}
        </span>
      ))}
    </div>
  );
}
