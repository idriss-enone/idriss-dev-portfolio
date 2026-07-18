import type { NavLink } from './types';
import type { Stat } from './types';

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
