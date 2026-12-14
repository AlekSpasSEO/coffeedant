# Coffeedant editorial standard

The Breville Barista Express BES870XL review is the canonical product-review reference. Its presentation, evidence discipline, decision usefulness, and approximate depth define the quality bar. The goal is not to copy its wording or force product-review modules onto pages with a different purpose.

## Coffeedant article writer

Use this name internally. Keep the article's credited author and research disclosure visible to readers.

For a new product review or a refresh, use the [review workflow and assignment prompt](../.agents/skills/coffeedant-product-review/SKILL.md). The [Elizabeth case notes](../.agents/skills/coffeedant-product-review/references/elizabeth.md) show how the competitive audit, research brief and final commission changed that article.

- **Voice.** Write like the coffee-obsessed friend who knows you have ten minutes before work. Give a clear recommendation, name the person it suits and explain the compromise. Let a little wit come from a recognizable detail. A cupboard that blocks the tank lid says more than a string of adjectives.
- **Evidence.** Confirm the model code, controls and market against the maker's documentation. Attribute a reviewer's measurement or observation to the person who made it. Name the test conditions when they change the meaning. Use owners' reports for the routines and annoyances a short test can miss. Say when accounts disagree. Describe Coffeedant’s work as desk research. Credit the source who handled the product, timed the shot or tasted the coffee. The public explanation lives at `/testing/`.
- **Original reporting through comparison.** Read the relevant firsthand reviews, trace repeated claims to their original source and ask what the evidence changes for a buyer. Explain one consequence in everyday terms. A steam recovery measurement can tell someone whether their second cappuccino will keep the first drinker waiting.
- **Questions and structure.** Use the page's Search Console queries, available Google Ads Keyword Planner data and reader questions to choose what deserves space. Record the market, period and source with the research. Search volume belongs to the planning notes. Give each buying question one main answer. Use the FAQ for practical questions still open after the body.
- **Model identity.** When listings reuse a version name, give the reader a visible control, model code or other reliable way to tell the machines apart. Keep the title, description, structured data and verdict specific to the reviewed machine. Link a related review once its page is live.

## Scope

The September 17, 2026 sitemap contains 194 URLs:

- 149 individual product reviews
- 8 buying guides
- 7 educational blog articles
- 30 brand, index, home, trust, utility, and legal pages

The 164 editorial URLs must meet a type-appropriate version of this standard. Brand, index, trust, utility, and legal pages retain their own information architecture.

## Product-review acceptance criteria

Use the following checklist for full, scored equipment reviews. The site also supports compact buying reviews, including the classic Elizabeth. For those pages, keep the byline, research disclosure, buyer verdict, sources and working historic anchors. Their registered layout omits scorecards and quick-answer panels and uses an Article with a Thing for the reviewed product. Verify optional FAQ content and structured data against the rendered page. The [review validator](../scripts/validate-review-batch.mjs) checks both layouts. Beans and research drafts retain their own formats.

- One canonical product identity, permanent product ID, exact model or generation, and regional scope
- One H1 and one production canonical URL
- Enough product-specific evidence to answer the buying decision, with no minimum or maximum word quota. Cut a paragraph if it would work unchanged in another review.
- The shared `MachineReview` layout and responsive visual system
- Product hero, named author, role, author note, publication date, and update date
- Overall editorial rating out of 5
- Six relevant category ratings out of 10, each with a linked evidence deep dive
- A compact buying verdict, six quick answers, key specifications, buy/skip guidance, pros, and trade-offs
- Product-specific setup, performance, workflow, design, maintenance, cost, comparison, ownership, and FAQ coverage
- One simple comparison table and one detailed linked comparison table
- Four relevant internal recommendation cards
- At least ten annotated evidence records, including official documentation, independent evaluation, and owner or community context
- A research disclosure that identifies the documents, independent reviewers and owner reports behind the verdict, with the main remaining uncertainty
- One independent video with matching `VideoObject` data and a source record
- At least six fully visible FAQ answers, with no FAQ dropdown controls
- Owner evidence summarized on the page without outbound links inside the evidence panel; original discussions remain in the source ledger
- Up to three editorial images: one hero and up to two credited inline images
- Responsive images with explicit dimensions, useful alternative text, source type, credit, usage record, and disclosure
- `Product`, `Article`, `VideoObject`, and `BreadcrumbList` JSON-LD matching the canonical page
- Affiliate links marked `nofollow sponsored noopener`; community source links marked `ugc noopener`

## Buying-guide acceptance criteria

Buying guides use the same typography, author treatment, evidence styling, navigation, responsive tables, media rules, and trust disclosures. They do not receive an arbitrary product score or single-product price block.

Each guide must include:

- A clear decision framework before the product list
- Defined inclusion and exclusion criteria
- Linked recommendations with explicit best-fit and avoid-if guidance
- A quick comparison followed by a detailed comparison
- Category-specific buying factors, ownership costs, and maintenance consequences
- Methodology, sources, visible FAQs, internal links, and accurate structured data
- Approximately the same useful reading depth as the reference when the search intent supports it

## Educational-article acceptance criteria

Educational articles use a sibling editorial layout with the reference typography, author card, dates, sticky section navigation, evidence treatments, tables, images, methodology, sources, visible FAQs, and internal recommendations. They do not receive product ratings, retailer calls to action, or `Product` schema unless the page genuinely reviews a product.

## Content rules

- Write an original opening overview around the exact product's buying decision, supported design details and consequential limitations. Changing names in shared prose is not an editorial rewrite. Vary the argument and sentence structure according to the machine.
- `UpgradeReviewProfile.overview` holds the authored plain-text first paragraph. A complete `sectionOverrides.orientation` is the alternative for a custom review. The shared generator supplies layout and citations, with no generated prose fallback. Keep model/generation/regional exclusions in the separate scope paragraph.
- The headline hook must communicate a specific finding or buyer question. Avoid batch-wide price/workflow/limits lists and automatically swapping synonyms to lower a similarity score. Retain brand and exact model for identification.
- Run `npm run test:review-originality` and `npm run validate:review-originality` after building. Names and the word “Review” are removed before comparison. Exact hooks and hooks with at least 80% wording overlap (minimum four words), opening paragraphs with at least 85% overlap, and eight-word phrases shared by ten or more openings fail the check. Hooks at 50–79% receive editorial-review warnings. Full-body checks also fail shared paragraphs of at least 60 words, fourteen-word passages across five or more reviews, or at least 120 shared words covering 35% of an article. The report locates each passage by section. Shared UI, methodology, source metadata, media provenance and marked quotations are excluded, while authored owner advice, FAQs and conclusions are checked.

- Preserve the useful original research, but remove obsolete pricing, unsupported measurements, duplicate passages, and conflicting model claims.
- Lead each section with the decision or practical answer, then show the evidence and limitations.
- Do not inflate word count with repeated summaries, generic coffee advice, or paraphrased specifications.
- Apply originality to the whole article, not just the headline and opening. Shared components supply structure, links and citations; the product record supplies the argument. Do not append generic brewing lessons, first-week checklists, troubleshooting or repeated evidence caveats to every product. Put general technique in a linked guide and explain here only what this product changes.
- Make the distinction useful: explain which daily task improves, what compromise remains, who should buy something else, and which specific alternative solves that mismatch. Coffee reviews need an individual first-bag decision and a conclusion that adds to the opening rather than repeating it.
- Attribute third-party measurements and owner experiences. Anecdotes do not establish failure rates.
- Date prices and volatile product details. Do not present a dated price as a permanent market fact.
- Keep comparisons aligned to the same buyer decision, price class, and workflow.
- Use permanent internal URLs and link named comparison products to their Coffeedant review.
- Keep FAQs visible in the page. A details control is reserved for the expanded technical comparison, not FAQ answers.

## Required validation

Every completed batch must pass:

1. Production build
2. Modern review validator or the matching guide/article validator
3. Full-sitemap editorial audit
4. Internal-link, duplicate-ID, schema, canonical, image, and source checks
5. Mobile and desktop visual review
6. Live URL verification after GitHub Pages deploys

A page is not complete merely because a legacy wrapper capped its images or expanded its FAQ. It is complete only after the page itself meets the applicable acceptance criteria above.
