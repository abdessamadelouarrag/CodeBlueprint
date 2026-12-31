# CodeBlueprint

CodeBlueprint est un site en français pour apprendre les **design patterns en TypeScript**. Chaque cours part d’un problème de conception, présente une solution avec du code et explique ses avantages, ses limites et ses cas d’utilisation.

[Découvrir le site](https://codeblueprint.dockhosting.cloud) · [Parcourir le catalogue](https://codeblueprint.dockhosting.cloud/catalogue)

## Quel pattern choisir ?

| Famille | Problème à résoudre | Cours |
| --- | --- | --- |
| Création | Partager une seule instance dans l’application | [Singleton](https://codeblueprint.dockhosting.cloud/cours/singleton) |
| Création | Laisser une sous-classe choisir le type d’objet à créer | [Factory Method](https://codeblueprint.dockhosting.cloud/cours/factory-method) |
| Structure | Faire communiquer deux interfaces incompatibles | [Adapter](https://codeblueprint.dockhosting.cloud/cours/adapter) |
| Structure | Simplifier l’accès à plusieurs services | [Facade](https://codeblueprint.dockhosting.cloud/cours/facade) |
| Comportement | Changer d’algorithme en cours d’exécution | [Strategy](https://codeblueprint.dockhosting.cloud/cours/strategy) |
| Comportement | Prévenir plusieurs abonnés lorsqu’un état change | [Observer](https://codeblueprint.dockhosting.cloud/cours/observer) |

## Lancer le projet en local

Installez Node.js 20.9 ou une version ultérieure, npm et Git.

```sh
git clone https://github.com/abdessamadelouarrag/CodeBlueprint.git
cd CodeBlueprint
npm ci
npm run dev
```

Ouvrez [localhost:3000](http://localhost:3000). Les cours sont stockés dans des fichiers TypeScript. Aucune base de données ni variable d’environnement n’est nécessaire en local.

## Architecture

Le projet utilise **Next.js 16** avec l’App Router, **React 19**, **TypeScript** et **CSS Modules**.

Le contenu est identique pour tous les visiteurs et disponible dès la compilation. Next.js génère donc les pages à l’avance (SSG). Pour les routes `/categories/[slug]` et `/cours/[slug]`, `generateStaticParams()` fournit la liste des pages à générer.

Les pages sont des Server Components. Deux composants utilisent le navigateur pour gérer les interactions.

- [Navbar](src/components/Navbar.tsx) indique la page active.
- [FadeIn](src/components/animations/FadeIn.tsx) anime l’apparition des catégories avec Motion et respecte les préférences de réduction des animations.

## Ajouter un cours

1. Repérez l’identifiant de la famille dans [categories.ts](src/data/categories.ts).
2. Ajoutez une entrée dans [patterns.ts](src/data/patterns.ts) en suivant le [type Pattern](src/types/pattern.ts). Choisissez un `id` et un `slug` uniques, puis renseignez `categoryId`.
3. Vérifiez le cours sur `/cours/<slug>`, dans le catalogue et sur la page de sa catégorie.

Le catalogue, les pages de catégories et le sitemap utilisent les mêmes données. Pour publier le cours, relancez la compilation et déployez la nouvelle version.

## Déployer en production

Définissez `SITE_URL` dans l’environnement de compilation de l’hébergeur **avant** de lancer `npm run build`. Utilisez le domaine public avec le protocole, sans chemin ni barre oblique finale.

```dotenv
SITE_URL=https://codeblueprint.dockhosting.cloud
```

```sh
npm run build
npm start
```

Sans cette variable, [site.ts](src/lib/site.ts) utilise `http://localhost:3000` pour les URL canoniques, les métadonnées Open Graph, les données structurées JSON-LD des cours, le sitemap et le fichier robots.txt. Si vous changez de domaine, relancez la compilation et redéployez le site.

Après le déploiement, vérifiez que [sitemap.xml](https://codeblueprint.dockhosting.cloud/sitemap.xml) et [robots.txt](https://codeblueprint.dockhosting.cloud/robots.txt) indiquent bien le domaine public.
