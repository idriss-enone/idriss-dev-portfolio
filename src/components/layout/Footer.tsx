import { SocialLinks } from '@/components/ui/SocialLinks';

export function Footer() {
  return (
    <footer className="border-border border-t px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-text-secondary font-mono text-xs">
          © {new Date().getFullYear()} Idriss Enone. Tous droits réservés.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
