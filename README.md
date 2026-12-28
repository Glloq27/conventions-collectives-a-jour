# Conventions collectives et règles de calcul à jour

Les conventions collectives nationales en vigueur et les articles du Code du travail utiles à la paie et aux RH, relus sur Légifrance du lundi au samedi.

- `maj/1486.json` : une convention par fichier, au nom de son numéro IDCC. Salaires minima, extraits d'articles avec leur lien Légifrance, date du dernier changement.
- `maj/droit.json` : articles suivis du Code du travail, SMIC et plafond de la sécurité sociale.
- `maj/corrections.json` : règles de calcul corrigées à la main, quand une réforme ne peut pas être lue automatiquement. Vide en temps normal.
- `version.json` : version et date du lecteur de ces fichiers.
- `maj/etat.json` : date de la dernière lecture, conventions qui viennent de changer, lectures écartées parce qu'elles paraissaient anormales.
- `relire.mjs` : le programme de lecture. Il se lance seul.

**Ce dépôt ne contient que des données publiques.** Aucune donnée d'entreprise ou de salarié n'y est déposée, ni envoyée.

## Sources et licences

- Conventions collectives : base KALI, Direction de l'information légale et administrative (DILA), <https://echanges.dila.gouv.fr/OPENDATA/KALI/>. Code du travail : base LEGI de la DILA, republiée par les ministères sociaux. Données réutilisées sous Licence Ouverte 2.0, noms et dates des fichiers lus dans `maj/etat.json`. Ce dépôt n'a aucun caractère officiel.
- SMIC et plafond de la sécurité sociale : valeurs relevées dans OpenFisca France.
- `relire.mjs` contient la bibliothèque fflate, sous licence MIT (texte dans `LICENCES.txt`).

Les minima, durées et règles sont extraits automatiquement et peuvent comporter des erreurs : seul le texte publié sur Légifrance fait foi. Ce contenu n'est pas un conseil juridique.

## Si quelque chose change

- **Légifrance change le format de ses fichiers** : le programme réapprend où se trouvent les informations, à partir de fiches qu'il connaît déjà. S'il n'y arrive pas, il ne publie rien et garde les données de la veille.
- **Une convention est lue de façon anormale** (grille vide, salaires en baisse) : l'ancienne lecture est gardée.
- **Une réforme change une règle de calcul** : le nouveau chiffre est lu dans l'article. S'il est illisible, un message explique quelle ligne ajouter dans `maj/corrections.json`.

Dans tous les cas où une personne doit regarder, un message s'ouvre dans l'onglet **Issues**, et GitHub l'envoie par courriel. Il se ferme seul quand tout est rentré dans l'ordre.
