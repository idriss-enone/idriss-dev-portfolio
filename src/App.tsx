import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { SkipLink } from '@/components/layout/SkipLink';

export default function App() {
  return (
    <ThemeProvider>
      <SkipLink />
      <main id="main-content" className="bg-bg text-text min-h-screen p-8">
        <p className="text-accent-primary font-mono text-sm">Fondations posées ✓</p>
      </main>
    </ThemeProvider>
  );
}
