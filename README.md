# marketingjoy.fr — landing MarketingJoy (Astro)

Site statique de l'offre MarketingJoy : direction marketing externalisée en abonnement
(stratégie senior + production IA, 2 500 € HT/mois, livraison 48–72 h).

Reprend l'approche technique de [julientridat.com](https://julientridat.com), dont il
remplace la version précédente générée avec Google AI Studio.

## Stack

- **Astro 5** (statique, 100 % HTML pré-rendu, zéro JavaScript expédié) + **Tailwind 4**
  (config CSS-first dans `src/styles/global.css`, pas de `tailwind.config`).
- **Aucune base de données, zéro coût récurrent.** Contenu versionné dans le code.
- Prise de RDV : lien Google Calendar (URL dans `src/lib/site.ts`).
- SEO/AEO : JSON-LD `ProfessionalService` + `FAQPage`, canonical, `sitemap.xml`, `llms.txt`.

## Charte

Même système que julientridat.com, accent adapté à la marque :

- Fond noir `oklch(0.145 0 0)`, accent **jaune** `oklch(0.88 0.17 95)` (~`#ffd43b`).
- **Geist** (sans) + **Instrument Serif** (les `<em>` passent en serif italique jaune).
- Vocabulaire : `rounded-2xl`, bordures `white/12`, eyebrows uppercase `tracking-[0.22em]`,
  titres `font-light tracking-[-0.03em]`, boutons pilule.
- Tokens dans `src/styles/global.css`.

## Commandes

```bash
npm install
npm run dev      # dev server http://localhost:4321
npm run build    # build statique → dist/
npm run preview  # sert dist/ en local
```

## Modifier le contenu

- **Offre, prix, contact, RDV** : `src/lib/site.ts`
- **FAQ** (affichage + JSON-LD synchronisés) : `src/lib/faq.ts`
- **Sections** : un composant par section dans `src/components/`

## Déploiement

1. Cloudflare Pages → *Create project* → connecter ce repo.
   Build command : `npm run build` · Output : `dist` · rien d'autre.
2. Tester sur l'URL `*.pages.dev`.
3. *Custom domains* → `marketingjoy.fr`, puis pointer le DNS (CNAME).
