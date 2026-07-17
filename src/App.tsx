import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { SkipLink } from '@/components/layout/SkipLink';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';

export default function App() {
  return (
    <ThemeProvider>
      <SkipLink />
      <Header />
      <main id="main-content">
        <Hero />
      </main>
    </ThemeProvider>
  );
}
