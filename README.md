# model.badetitou.fr

Vitrine en français de l'écosystème Model. Site statique HTML/CSS/JavaScript,
avec les composants [Web Awesome](https://webawesome.com/), sans framework,
sans police distante ni outil de suivi.

## Composants

Les boutons d'action, cartes de projets, badges et accordéons utilisent
respectivement `wa-button`, `wa-card`, `wa-badge` et `wa-details`.
`ui.js` enrichit le HTML natif après chargement de la bibliothèque : sans
JavaScript, liens, cartes et FAQ native restent disponibles.

Les composants et leur thème sont compilés et hébergés localement, sans CDN.
Seuls les composants utilisés et la traduction française sont importés.
Le sélecteur de thème et la matrice conservent leurs contrôles natifs.
Les variables CSS et les classes `wa-light` / `wa-dark` raccordent la
bibliothèque aux thèmes inspirés de badetitou.fr.

Après une modification de `ui.js` ou des dépendances :

```sh
npm ci
npm run build
```

Le build esbuild produit `assets/ui.js`, `assets/ui.css`, les notices de
licence et la licence Web Awesome. Ces fichiers générés sont versionnés :
GitHub Pages peut toujours servir directement la racine sans build distant.

## Prévisualiser

À la racine du dépôt :

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Ouvrir http://127.0.0.1:8080. Les chemins relatifs permettent aussi une
prévisualisation sous le chemin de projet GitHub Pages.

## Vérifier

```sh
node --check site.js
npm run build
git diff --check
```

Dans le navigateur, tester les deux modes de la matrice, la sélection au
clavier (Tab puis Entrée ou Espace), la désélection, les cellules sans
dépendance/appelant, les liens d'ancrage et les questions dépliables.
Vérifier l'absence de débordement horizontal à 320, 390, 768, 1024 et 1440 px.
Tester également les modes Système, Clair et Sombre, la conservation du choix
après rechargement et le suivi de la préférence système en mode Système.

## Identité visuelle et thèmes

La palette s'inspire de [badetitou.fr](https://badetitou.fr) : fonds neutres,
gris bleuté en sombre, cartes arrondies et accents menthe, bleu et violet.
La typographie reste une pile système pour ne pas charger de police distante.

Les couleurs des composants sont définies par des variables CSS utilisant
`light-dark()`. Sans JavaScript, `color-scheme` suit la préférence de l'appareil.
Le sélecteur propose Système (par défaut), Clair et Sombre. `theme.js` applique
le choix mémorisé avant le chargement des styles pour éviter un flash du mauvais
thème. Seule cette préférence est conservée dans `localStorage` (`model-theme`).
Si le stockage est bloqué, le changement fonctionne pour la page en cours et
un message signale que le choix ne peut pas être mémorisé.

Le PNG de partage est généré depuis son SVG source. Pour le régénérer avec
librsvg installé :

```sh
rsvg-convert -o assets/social.png assets/social.svg
```

## Déployer

GitHub Pages publie les fichiers de la racine. Le fichier `CNAME` déclare
`model.badetitou.fr` ; `.nojekyll` désactive le traitement Jekyll.

À effectuer par le propriétaire du domaine :

1. Créer le CNAME DNS `model` vers `badetitou.github.io` (pas vers un chemin
   de dépôt, ni vers une URL `https://`).
2. Publier ces changements sur la branche configurée dans Pages.
3. Vérifier le domaine personnalisé dans Settings → Pages, puis activer
   **Enforce HTTPS** une fois le certificat disponible.

Le fichier `CNAME` ne provisionne ni le DNS ni le certificat. Aucun changement
de DNS, de configuration distante, ni déploiement n'est effectué par les
fichiers locaux seuls.

## Contenu et sources

La page distingue le moteur des outils clients et précise les limites de
l'analyse statique et de l'analyse syntaxique sans SCIP.

- [Model : capacités, langages et chiffres](https://github.com/badetitou/Model)
- [Model : architecture et protocole des mesures](https://github.com/badetitou/Model/blob/main/docs/design.md)
- [Structure : matrice, impact, extension et limites](https://github.com/badetitou/Structure)
- [fluid-coding : atelier de compréhension et de review](https://github.com/badetitou/fluid-coding)
- [fluid : exploration GraphQL et analyse dans le navigateur](https://github.com/badetitou/fluid)

Lors de la vérification du 2 décembre 2026, le lien profond
`https://fluid.badetitou.fr/analyse/google/gson` renvoie un statut HTTP 404,
mais sert bien l'application : l'analyse WASM se termine et ouvre la source
`model-wasm://google/gson`. Le statut du fallback SPA relève du déploiement
de fluid, pas de cette vitrine.

Les chiffres affichés sont les mesures documentées de Model sur VS Code,
pas des benchmarks exécutés par ce site. Les 1–8 ms concernent des requêtes
sur un modèle déjà construit et chargé, pas l'indexation du dépôt.
Vérifier ces sources lors de mises à jour des projets ; ne pas présenter
une fonctionnalité planifiée comme disponible.

La matrice de la page est une illustration interactive avec un graphe fictif
défini dans `site.js`, pas une capture de Structure ni une analyse réelle.
Elle est utilisable au clavier et ses résultats sont annoncés aux lecteurs
d'écran. Sans JavaScript, le contenu de la vitrine et les liens restent
accessibles.
