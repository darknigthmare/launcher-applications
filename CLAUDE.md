@AGENTS.md

<!-- BEGIN:shared-ai-tooling-claude -->
## Spec Kit, Superpowers et Claude Code Game Studios

Consulter [AGENTS.md](AGENTS.md) et le
[guide des outils IA](.ai-tools/README.md).
Utiliser Spec Kit pour le cadrage, Superpowers pour les pratiques de
développement pertinentes et Claude Code Game Studios pour l'expertise jeu
lorsqu'elle s'applique à la tâche.

Réutiliser une installation Claude existante avant d'en préparer une autre.
Conserver les réglages, hooks, instructions et documents du projet ; intégrer
seulement les outils nécessaires. Les plugins et commandes doivent être
disponibles dans la session avant d'être invoqués.
<!-- END:shared-ai-tooling-claude -->

<!-- BEGIN:3dviz-pro-max-claude -->
## 3Dviz Pro Max

Le point d'entrée projet est
[`.claude/skills/3dviz-pro-max/SKILL.md`](.claude/skills/3dviz-pro-max/SKILL.md).
Lire ensuite le [skill commun complet](.ai-tools/3dviz-pro-max/skill/SKILL.md)
et le [guide d'intégration](.ai-tools/3dviz-pro-max/README.md).
Utiliser `/3dviz-pro-max` après avoir vérifié sa découverte dans Claude Code.
Conserver les autres skills et les réglages existants ; les ressources 3D
complètent les outils du projet selon la tâche. Résoudre les références et
scripts du skill depuis `.ai-tools/3dviz-pro-max/skill/`.
<!-- END:3dviz-pro-max-claude -->

<!-- BEGIN:assistant-skills -->
## Compétences de projet

- Appliquer [Ponytail](.claude/skills/ponytail/SKILL.md) aux tâches de code et de revue. Chercher la solution complète la plus simple et la vérifier.
- Suivre [Caveman](.claude/skills/caveman/SKILL.md) pour des réponses de travail concises dans la langue demandée. Préserver la précision, les explications demandées et le style des livrables.
- Pour retrouver une décision antérieure, consulter [Claude-Mem](.claude/skills/claude-mem/SKILL.md) dans le projet courant si le service est disponible. Sinon, utiliser la documentation et l’historique Git.

Respecter les préférences explicites de la session et les consignes du projet. Voir les [sources et conditions d’activation locale](.ai-tools/assistant-skills/README.md).
<!-- END:assistant-skills -->
