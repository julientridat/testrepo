# CLAUDE.md — marketingjoy.fr (landing Astro)

Lis ce fichier en entier avant toute action.

## Le projet

Landing one-page de l'offre MarketingJoy : direction marketing externalisée en abonnement
(2 500 € HT/mois, une demande active à la fois, livraison 48–72 h, Starter Pack offert la
première semaine, sans engagement). Le site doit rester un **no-brainer** : une seule offre,
un seul CTA (réserver 30 minutes), zéro friction.

Contraintes : **site statique, zéro base de données, zéro coût récurrent, zéro JS expédié**
(pas d'îlot React tant qu'aucune interaction ne l'exige — la FAQ utilise `<details>`).

## Architecture

- `/` — one-page : Header, Hero, Constat, Méthode, Livrables, Offre, Cibles, À propos, FAQ,
  CTA final, Footer. Un composant Astro par section dans `src/components/`.
- Contenu piloté par `src/lib/site.ts` (offre, prix, contact, RDV) et `src/lib/faq.ts`
  (FAQ affichée ET JSON-LD FAQPage — une seule source).
- `public/` : `favicon.svg`, `robots.txt`, `sitemap.xml`, `llms.txt` (à maintenir si l'offre change).

## Charte (À RESPECTER FIDÈLEMENT)

Système hérité de julientridat.com, accent adapté à la marque :

- Fond noir `oklch(0.145 0 0)`, accent jaune `oklch(0.88 0.17 95)` (~#ffd43b).
- **Geist** (sans) + **Instrument Serif** (les `<em>` passent en serif italique jaune).
- Vocabulaire : `rounded-2xl`, bordures `white/12`, eyebrows uppercase `tracking-[0.22em]`,
  titres `font-light tracking-[-0.03em]`, boutons pilule.
- Tokens dans `src/styles/global.css` (Tailwind 4, config CSS-first, pas de tailwind.config).

## Règles éditoriales (NON NÉGOCIABLES)

1. **Aucun chiffre invérifiable** — ni inventé, ni « embelli ». Pas de faux témoignages,
   pas de logos clients sans accord. Ce qui n'est pas prouvé n'est pas publié.
2. Une seule offre, un seul prix, un seul CTA. Ne pas complexifier.
3. Ton : direct, dense, première personne, français soigné, pas d'anglicismes gratuits.

## Accessibilité (acquis à préserver)

Skip-link, landmarks, un seul `h1`, hiérarchie de titres stricte, `:focus-visible` visible,
contrastes AA (texte atténué ≥ `--ink-3`), FAQ au clavier via `<details>`,
`prefers-reduced-motion` respecté. Toute nouvelle section doit tenir ce niveau.

## SEO/AEO

- Canonical absolu partout, `lang="fr"`.
- JSON-LD : `ProfessionalService` (sitewide, `src/lib/site.ts`), `FAQPage` (home).
- Après chaque modif : `npm run build` (exit 0, zéro warning attendu).
