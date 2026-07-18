import { Section } from '@/components/ui/Section';
import { aboutText, stats } from '@/lib/data';

export function About() {
  return (
    <Section id="about" index="02" title="À propos">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        {/* Avatar — même esprit visuel que le badge central du Hero */}
        <div>
          <div className="corner-bracket border-border bg-surface mx-auto flex aspect-square w-48 flex-col items-center justify-center rounded-lg border md:w-full">
            <span className="font-mono text-4xl font-semibold">IE</span>
            <span className="text-text-secondary mt-2 font-mono text-xs tracking-widest">
              DEV
            </span>
          </div>
        </div>
        {/* Texte + statistiques */}
        <div>
          <div className="text-text-secondary space-y-4 text-base leading-relaxed">
            {aboutText.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border-border bg-surface rounded-lg border px-4 py-3 text-center"
              >
                <dt className="text-text-secondary font-mono text-xs">{stat.label}</dt>
                <dd className="text-accent-primary mt-1 font-mono text-xl font-semibold">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
