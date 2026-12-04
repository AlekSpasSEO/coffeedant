# Journal and Guide routes

Updated December 3, 2026.

The Journal contains seventeen editorial features on coffee history, culture, trade and changing practices. The Ottoman coffeehouse story stays at its established Journal URL. The guide library contains twenty-five educational articles. The three practical Brew Lab features and seven former blog tutorials retain their original article content and slugs at their new guide URLs.

The former Journal and blog article URLs redirect permanently to the corresponding guide in one hop. The blog index at `/blog/` collects twelve coffee explainers alongside brewing articles and bean buying guides. The guide library lives at `/guide/` and also opens from `/guides/`. The earlier Journal aliases for eight equipment buying guides continue to redirect to their existing equipment category URLs. Reviews and product comparison roundups keep their category canonicals.

The route map in `src/data/journal-route-migration.json` drives static redirect fallbacks, internal links and localization source exclusions. Cloudflare uses the matching rules in `public/_redirects`. The post sitemap lists the Blog explainers and Journal features. The page sitemap lists the practical articles at their guide URLs.

Run `npm run validate:journal` on the production build to check both libraries, article media, canonicals and redirect destinations.
