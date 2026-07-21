import { Mail } from 'lucide-react';
import { GithubIcon } from '@/components/ui/icons/GithubIcon';
import { contact } from '@/lib/data';

export function Footer() {
  return (
    <footer className="border-border border-t px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-text-secondary font-mono text-xs">
          © {new Date().getFullYear()} Idriss Enone. Tous droits réservés.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Profil GitHub"
            className="transition-opacity hover:opacity-70"
          >
            <GithubIcon className="h-5 w-5" />
          </a>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Profil LinkedIn"
            className="transition-opacity hover:opacity-70"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${contact.email}`}
            aria-label="Envoyer un email"
            className="transition-opacity hover:opacity-70"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
