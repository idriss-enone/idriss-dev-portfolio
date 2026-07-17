import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/data';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-border bg-bg/85 sticky top-0 z-40 border-b backdrop-blur">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-10"
      >
        <a href="#hero" className="font-mono text-lg font-semibold tracking-tight">
          Idriss Enone
        </a>

        {/* Navigation desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-text-secondary font-mono text-sm transition-colors hover:opacity-80"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
        </div>

        {/* Bouton menu mobile */}
        <button
          type="button"
          className="border-border inline-flex h-10 w-10 items-center justify-center rounded-md border md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Menu mobile */}
      {isOpen && (
        <ul
          id="mobile-menu"
          className="border-border flex flex-col gap-1 border-t px-6 pb-4 md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 font-mono text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="py-2">
            <ThemeToggle />
          </li>
        </ul>
      )}
    </header>
  );
}
