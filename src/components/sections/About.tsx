import { Section } from '@/components/ui/Section';
import { aboutText, stats } from '@/lib/data';

export function About() {
  return (
    <Section id="about" index="02" title="À propos">
      <div>
        {/* Photo flottante : le texte qui suit s'enroule autour d'elle */}
        <div
          className="relative mx-auto mb-6 w-48 sm:float-left sm:mr-8 sm:w-78"
          style={{ shapeOutside: 'inset(0 round 0.5rem)' }}
        >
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
        {/* Texte */}

        <div className="text-text-secondary space-y-4 text-base leading-relaxed">
          {aboutText.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </div>

        {/* statistiques */}

        <dl className="clear-both mt-8 grid grid-cols-3 gap-4 pt-2">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="border-border bg-surface rounded-lg border px-4 py-3 text-center"
            >
              <dt className="text-text-secondary font-mono text-xs">{stat.label}</dt>
              <dd
                className="text-accent-primary mt-1 font-mono text-xl font-semibold"
                style={{ color: i === 0 ? 'var(--accent-cta)' : 'var(--accent-primary)' }}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
