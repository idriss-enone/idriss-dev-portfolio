import type { NavLink, Project, Stat, SkillGroup } from './types';

export const navLinks: NavLink[] = [
  { label: 'À propos', href: '#about' },
  { label: 'Projets', href: '#projects' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const aboutText: string[] = [
  "Je suis développeur full-stack, avec un intérêt particulier pour les applications propulsées par l'intelligence artificielle. J'aime transformer un besoin flou en produit clair, testé et accessible à toutes et tous.",
  "Mon approche : comprendre le problème avant d'écrire une ligne de code, documenter les décisions comme on annote un plan, et mesurer la performance plutôt que la supposer.",
];

export const stats: Stat[] = [
  { label: "Années d'expérience", value: '2+' },
  { label: 'Projets livrés', value: '10+' },
  { label: 'Technologies maîtrisées', value: '8+' },
];

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Nom du projet 1',
    description:
      'Description courte : le problème résolu, les choix techniques clés et le résultat concret obtenu.',
    stack: ['React', 'TypeScript', 'Node.js'],
    category: 'Applications web',
    href: 'https://votre-projet-1.com',
    repo: 'https://github.com/votre-utilisateur/projet-1',
  },
  {
    id: 'p2',
    title: 'Nom du projet 2',
    description:
      'Description courte : le problème résolu, les choix techniques clés et le résultat concret obtenu.',
    stack: ['Python', 'OpenAI API', 'FastAPI'],
    category: 'Applications IA',
    href: 'https://votre-projet-2.com',
    repo: 'https://github.com/votre-utilisateur/projet-2',
  },
  {
    id: 'p3',
    title: 'Nom du projet 3',
    description:
      'Description courte : le problème résolu, les choix techniques clés et le résultat concret obtenu.',
    stack: ['React Native', 'Firebase'],
    category: 'Mobile',
    href: 'https://votre-projet-3.com',
  },
];

export const skills: SkillGroup[] = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'REST'] },
  { category: 'Intelligence artificielle', items: ['Python', 'OpenAI API', 'LangChain'] },
  { category: 'Outils', items: ['Git', 'GitHub Actions', 'Figma'] },
];

export const contact = {
  email: 'ton.email@example.com',
  github: 'https://github.com/ton-utilisateur',
  linkedin: 'https://linkedin.com/in/ton-utilisateur',
};
