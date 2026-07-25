export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  category: string; // permet de regrouper/filtrer les projets par thématique
  href: string;
  repo?: string; // optionnel : certains projets n'ont pas de dépôt public
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ContactDetail {
  icon: 'phone' | 'mail' | 'map-pin';
  label: string;
  value: string;
  href?: string;
}
