import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { skills } from '@/lib/data';

export function Skills() {
  return (
    <Section id="skills" index="04" title="Compétences">
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="text-accent-primary mb-3 font-mono text-sm tracking-wide uppercase">
              {group.category}
            </h3>
            <ul
              className="flex flex-wrap gap-2"
              aria-label={`Compétences en ${group.category}`}
            >
              {group.items.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
