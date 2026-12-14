---
name: coffeedant-product-review
description: Research, write or refresh an individual Coffeedant machine, grinder or coffee bean review. Use for a review brief, a full article or a targeted update to an existing product page.
---

# Coffeedant product reviews

Start with the decision a reader came to make. A good brief names a buyer, a plausible second choice and the fact that could change their mind. The Elizabeth rewrite is a worked example of the method. Read [the case notes](references/elizabeth.md) when you want to understand the original prompts or explain the approach to another editor.

Use the active site's `docs/editorial-standard.md` for house style and the existing page type for layout. The prompts below can run as one assignment. Stop at the requested deliverable if the assignment is an audit, outline or draft.

## 1. Find the decision

**Refresh prompt.** “Read [URL], its source record and its research ledger. What useful answer does it already own? Where does a buyer have to look elsewhere, and what would you keep, correct, move up or cut?”

- Read the published page as a shopper, including the first screen and the destination of the buying link. Locate the record that actually supplies the rendered copy. Preserve verified material, existing search intent, canonical URL, permanent ID, original publication date and useful section links. Match the size of the edit to the problem. A stock correction can be one line.
- For a substantive refresh, check available Search Console queries for the exact URL. Separate the model name, review searches, variants, comparisons and practical questions. Record market and dates. Look for a lost or newly emerging question as well as clicks worth preserving. If disappearance is the issue, use URL Inspection to distinguish indexing status from position for a query.
- **New review prompt.** “For [product and market], which decision is missing from our coverage? Which existing review, variant or guide might already answer it?” Check the catalog, routes and adjacent reviews before choosing the page identity. With no page history, use related searches, competing reviews, owner questions and available Keyword Planner data. Identify inferred demand as such.
- Read the competing editorial reviews a buyer would actually encounter. For a full competitive audit, the Elizabeth assignment compared five. Record what each reviewer personally established and one unresolved question. Use community discussions to learn how owners live with the product. Keep retail listings for model, offer and package checks. Put search counts in the private working brief.

## 2. Build the evidence before choosing the angle

**Research prompt.** “Which sources handled this exact product? Where do they disagree, what explains the difference, and what should the buyer do with that information?”

For a change outline or chat draft, include the decisive sources in the response. For an implemented review, update the product's research ledger. Use **buyer question | source and date | exact version/market | observation and conditions | limitation | buying consequence** to record consequential claims. Trace reports back to the original test or manual. Two sites repeating the same measurement count as one observation.

Use the maker for identity, controls and specifications, named testers for measured behavior, and identifiable owner accounts for long-term routines and annoyances. When results differ, check generation, settings, load, starting state and what the clock or instrument measured. If the difference is unresolved, say what the evidence supports. Attribute every hands-on claim to whoever did the work. For beans, distinguish the roaster's tasting notes from an independent tasting. For a grinder, identify the adjustment, dose or coffee behind any workflow claim.

Use this working note before drafting. **[Reader] is deciding between [real options]. [Evidence] favors [choice] when [condition]. I would change that advice if [limitation].**

## 3. Make the headline and opening earn the click

**Title template**

`[Machine name] Review – [one strong sentence or clause that explains the buying decision]`

Use the product name for a grinder or coffee. Add the model code or generation when it helps the reader identify the product. A question works when the opening answers it. The punctuation is flexible.

Try an angle built around **a deciding constraint**, **an upgrade that changes a daily task**, or **a buyer who gains the most**. Choose the one supported by the strongest evidence. Read the hook with a sibling model's name in front of it. If it still fits just as well, find a sharper detail.

These two briefs lead to different titles.

- **9Barista Mk.2 Review – Will It Work on Your Induction Stove?** The deciding detail is the stove adapter.
- **Rancilio Silvia Pro X Review – You Can Steam While Brewing, but You Still Stop the Shot**. The controls explain both the advantage and the work left to the buyer.

Write a short opening that makes a recommendation, shows the specific reason in use and gives the strongest reason to choose something else. First person can express editorial judgment. Tell the reader who performed any test. Let the author sound like someone who understands the kitchen. One concrete inconvenience usually says more than a string of adjectives. The meta description should add a deciding detail the title leaves open.

## 4. Outline the questions this product deserves

**Writing prompt.** “Order the questions by what the buyer must settle first. Give each one a direct answer, the best evidence and a practical consequence. Where would another product be the better purchase?”

- Put a version check early if buying the wrong model is a real risk. Give the visible control or label a buyer can check in a listing. An unmistakable model can lead with a different question.
- A measurement becomes useful when it changes an action. For counter fit, distinguish published body depth from working depth with the handle fitted. If no one measured working depth, explain what to measure at home. Use a table when a reader needs to compare conditions side by side.
- Give a rival a specific reason to win. Use a repair account to suggest what to inspect on a used unit. If several sources describe the same benefit, answer it once and use the rest of the space for a different decision.
- Select visuals that settle a question, such as the control that distinguishes versions or a scale under the spouts. Credit the source and confirm usage rights. Add questions to the FAQ only if the answer still belongs there after the body is finished, following the page format. A buying link should identify the correct model, market and condition. Keep a check-price link when the price is unverified.

## 5. Edit and verify

**Editor prompt.** “Which paragraph could run unchanged in a sibling review? Which claim is stronger than its source? Can the opening help someone walk away? Does the headline promise something the article actually settles?” Revise the offending passage. Preserve useful sections during a narrow refresh.

For an implemented review, follow the registered page format and the project's validation commands. Trace the active route under `src/pages/`. Machine and grinder pages can take their copy from the modern registry (`src/data/review-registry.ts`, including its overrides) or the research drafts. Check compact layout registration in `src/data/review-buying-guides.ts` for modern reviews. Beans have their own review records and validator. For a new page, follow a current same-family example through its permanent ID, route, directory links and sitemap. For a refresh, verify historical fragment targets in the built page.

Check the rendered title, H1, description, author, disclosure, canonical, visible claims, schema and commercial links together. Read the opening and use the navigation at a phone width. Run the applicable build, review, originality and SEO checks from the site checkout. For a published update, verify the live URL. To evaluate search performance, compare the exact page and query family across comparable windows, recording impressions alongside positions. A handful of impressions is weak evidence for changing course.

## 6. Inspect the published URL and request indexing

After the new or updated review is visible on its production canonical URL, open the Coffeedant property in Google Search Console. Inspect that exact URL. Record the reported page indexing status, last crawl and Google-selected canonical when available. A new URL may have no crawl history yet. If inspection flags an issue, test the live URL and address any active indexing blocker before submitting.

Select **Request indexing** for the published review, including an already indexed URL whose article changed. Wait for Google's confirmation. Report the inspected URL, date, observed status and request outcome. If access, quota or an error prevents submission, report the actual message and leave the request pending. Google schedules the recrawl. A submission confirms only that the request was received.

## Reusable assignment

> Use the Coffeedant review workflow to [create / refresh] [product or URL] for [market]. Focus on [buyer decision, or discover it from the research]. Deliver [change outline / draft / implemented review]. Keep what already helps buyers. Find the best attributed evidence, choose a title that names the product and explains its appeal or trade-off, and show who should choose the closest alternative.
