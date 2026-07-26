import { Mail } from 'lucide-react';
import { GithubIcon } from '@/components/ui/icons/GithubIcon';
import { LinkedinIcon } from '@/components/ui/icons/LinkedinIcon';
import { contact } from '@/lib/data';

interface SocialLinksProps {
  className?: string;
  variant?: 'inline' | 'boxed';
}

export function SocialLinks({ className = '', variant = 'inline' }: SocialLinksProps) {
  const boxed = variant === 'boxed';
  const linkClass = boxed
    ? 'flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-bg/40 text-text-secondary transition-all duration-300 hover:border-accent-cta/30 hover:bg-accent-cta/10 hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg'
    : 'transition-opacity hover:opacity-70';

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <a
        href={contact.github}
        target="_blank"
        rel="noreferrer"
        aria-label="Profil GitHub"
        className={linkClass}
      >
        <GithubIcon className="h-5 w-5" />
      </a>
      <a
        href={contact.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="Profil LinkedIn"
        className={linkClass}
      >
        <LinkedinIcon className="h-5 w-5" />
      </a>
      <a
        href={`mailto:${contact.email}`}
        aria-label="Envoyer un email"
        className={linkClass}
      >
        <Mail className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
