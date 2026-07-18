import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { SkipLink } from '@/components/layout/SkipLink';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';

export default function App() {
  return (
    <ThemeProvider>
      <SkipLink />
      <Header />
      <main id="main-content">
        <Hero />
        <About />
      </main>
    </ThemeProvider>
  );
}
