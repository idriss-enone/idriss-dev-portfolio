import { Section } from '@/components/ui/Section';
import { aboutText, stats } from '@/lib/data';

export function About() {
  return (
    <Section id="about" index="02" title="À propos">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="relative mx-auto w-48 md:w-full">
          {/* Halo dégradé en rotation lente, derrière la photo — écho du Hero */}
          <div
            className="animate-spin-slow absolute -inset-1 rounded-lg opacity-70 blur-sm"
            style={{
              backgroundImage:
                'conic-gradient(from 0deg, var(--accent-primary), var(--accent-cta), var(--accent-primary))',
            }}
            aria-hidden="true"
          />
          <img
            src="/idriss-enone.jpg"
            alt="Portrait d'Idriss Enone"
            loading="lazy"
            className="border-border relative aspect-square w-full rounded-lg border object-cover"
          />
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
