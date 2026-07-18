interface BadgeProps {
  children: string;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="border-border text-text-secondary inline-flex items-center rounded-full border px-4 py-1 font-mono text-xs">
      {children}
    </span>
  );
}
{
  /*px-3 py-1 font-mono text-xs text-text-secondary* */
}
