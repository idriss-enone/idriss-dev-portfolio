# Contribuer à ce projet

## Environnement

- Node.js 20+
- `npm install`, puis `npm run dev`

## Avant de commit

Les hooks Husky vérifient automatiquement lint + format. Vérification manuelle :
\`\`\`bash
npm run lint
npm run format:check
npm run build
\`\`\`

## Convention de commits

[Conventional Commits](https://www.conventionalcommits.org/fr/), validée par Commitlint.

| Type     | Usage                                 |
| -------- | ------------------------------------- |
| feat     | Nouvelle fonctionnalité               |
| fix      | Correction de bug                     |
| docs     | Documentation uniquement              |
| style    | Formatage, sans changement de logique |
| refactor | Réorganisation sans fix ni feat       |
| chore    | Maintenance (dépendances, config...)  |

## Branches

- `main` — toujours déployable, jamais de push direct
- `feat/nom` — une branche par fonctionnalité
- `fix/nom` — une branche par correctif
- `chore/nom` — une branche par tâche d'outillage/maintenance
