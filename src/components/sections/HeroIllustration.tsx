export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 320 320"
      className="h-full w-full max-w-sm"
      aria-hidden="true"
      fill="none"
    >
      {/* Cercle de référence, façon schéma technique */}
      <circle
        cx="160"
        cy="160"
        r="120"
        stroke="var(--border)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      {/* Silhouette stylisée en lignes géométriques */}
      <circle cx="160" cy="120" r="42" stroke="var(--accent-primary)" strokeWidth="2" />
      <path
        d="M90 250c0-50 31-80 70-80s70 30 70 80"
        stroke="var(--accent-primary)"
        strokeWidth="2"
      />

      {/* Nœuds techniques, façon points de circuit */}
      <circle cx="160" cy="40" r="4" fill="var(--accent-cta)" />
      <circle cx="280" cy="160" r="4" fill="var(--accent-cta)" />
      <circle cx="160" cy="280" r="4" fill="var(--accent-cta)" />
      <circle cx="40" cy="160" r="4" fill="var(--accent-cta)" />

      {/* Lignes de connexion, comme des cotes de mesure */}
      <line x1="160" y1="40" x2="160" y2="78" stroke="var(--border)" strokeWidth="1" />
      <line x1="280" y1="160" x2="242" y2="160" stroke="var(--border)" strokeWidth="1" />
      <line x1="160" y1="280" x2="160" y2="242" stroke="var(--border)" strokeWidth="1" />
      <line x1="40" y1="160" x2="78" y2="160" stroke="var(--border)" strokeWidth="1" />
    </svg>
  );
}
