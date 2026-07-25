import type { LucideIcon } from 'lucide-react';

interface ContactInfoCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

export function ContactInfoCard({
  icon: Icon,
  label,
  value,
  href,
}: ContactInfoCardProps) {
  const Wrapper = href ? 'a' : 'div';

  return (
    <Wrapper
      {...(href ? { href } : {})}
      className="group border-border bg-bg/40 hover:border-accent-cta/30 hover:bg-accent-cta/5 flex items-center gap-4 rounded-xl border p-3 transition-all duration-300"
    >
      <div className="bg-accent-cta/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-110">
        <Icon className="text-accent-primary h-5 w-5" aria-hidden="true" />
      </div>

      <div>
        <p className="text-text-secondary font-mono text-xs tracking-wider uppercase">
          {label}
        </p>
        <p className="group-hover:text-accent-primary text-sm font-medium transition-colors">
          {value}
        </p>
      </div>
    </Wrapper>
  );
}
