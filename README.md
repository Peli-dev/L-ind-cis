# L'indécis

Site de comparatif de produits. On écrit deux à quatre produits (ou technologies) et L'indécis, avec Claude et la recherche web, renvoie côte à côte les caractéristiques, les notes d'experts, les avis clients, un score et un verdict franc.

## Structure

- `index.html` : accueil, champs « Que cherches-tu à comparer ? », résultats.
- `catalogues.html` : sélections rangées par catégorie (TV, casques, claviers ; d'autres à venir). Données d'exemple dans `assets/catalogue-data.js`.
- `assets/render.js`, `assets/style.css` : rendu et style partagés.
- `api/compare.js` : fonction Vercel qui interroge Claude (modèle `claude-opus-5-5`, outil de recherche web) et renvoie un JSON structuré.

## Configuration

Variable d'environnement à définir sur Vercel : `ANTHROPIC_API_KEY`. Sans elle, l'accueil affiche un message et les catalogues restent utilisables.
