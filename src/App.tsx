import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { SkipLink } from '@/components/layout/SkipLink';
import { Header } from '@/components/layout/Header';

export default function App() {
  return (
    <ThemeProvider>
      <SkipLink />
      <Header />
      <main id="main-content" className="bg-bg text-text min-h-screen p-8">
        <p className="text-accent-primary font-mono text-sm">Header en place ✓</p>
      </main>
    </ThemeProvider>
  );
}
