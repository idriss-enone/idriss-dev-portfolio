function HeroBadge() {
  return (
    <div className="border-border animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1">
      <span className="relative flex h-2 w-2">
        <span className="bg-accent-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
        <span className="bg-accent-primary relative inline-flex h-2 w-2 rounded-full" />
      </span>
      <span className="text-text-secondary font-mono text-xs">
        Disponible pour de nouvelles opportunités
      </span>
    </div>
  );
}

export default HeroBadge;
