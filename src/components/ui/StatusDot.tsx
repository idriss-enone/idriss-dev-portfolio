export function StatusDot() {
  return (
    <span className="relative flex h-2 w-2" aria-hidden="true">
      <span className="bg-accent-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
      <span className="bg-accent-primary relative inline-flex h-2 w-2 rounded-full" />
    </span>
  );
}
