import { StatusDot } from '@/components/ui/StatusDot';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { navLinks } from '@/lib/data';

export function Footer() {
  return (
    <footer className="border-border border-t px-6 py-14 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-10 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          {/* Identité */}
          <div className="flex items-center gap-3">
            <div className="bg-accent-cta/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
              <span className="text-accent-primary font-mono text-sm font-bold">IE</span>
            </div>
            <div>
              <p className="font-mono text-lg font-semibold">Idriss Enone</p>
              <p className="text-text-secondary text-xs">Développeur Full-Stack</p>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Liens du pied de page">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-accent-primary text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Réseaux sociaux */}
          <SocialLinks variant="boxed" />
        </div>

        {/* Séparateur contenu dans la largeur de la page, pas collé aux bords de l'écran */}
        <div className="border-border/60 mt-10 border-t" />

        <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-text-secondary text-center font-mono text-xs sm:text-left">
            © {new Date().getFullYear()} Idriss Enone. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2">
            <StatusDot />
            <span className="text-text-secondary font-mono text-xs">
              Disponible pour de nouveaux projets
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
