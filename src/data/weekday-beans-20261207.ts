import type { BeanReviewData } from './bean-reviews';

const checked = '2026-12-07';
const freshness = 'https://faq.peets.com/hc/en-us/articles/52968388230164-Freshness-Storage-Packaging';
const brewing = 'https://faq.peets.com/hc/en-us/articles/52968697314836-Brewing-Grinding-Coffee-Preparation';

type Source = BeanReviewData['sources'][number];
const source = (id: number, title: string, href: string, note: string, community = false): Source => ({
  id: `s${id}`, title, href, note, checked, ...(community ? { community: true } : {}),
});

const review = (item: Omit<BeanReviewData, 'published' | 'updated' | 'market' | 'priceChecked'>): BeanReviewData => ({
  ...item, published: checked, updated: checked, market: 'United States', priceChecked: 'December 7, 2026',
});

export const weekdayBeans20261207: BeanReviewData[] = [
  review({
    slug: '/coffee-beans/peets-luminosa/', productId: 'CD-BN-000061', roaster: "Peet's Coffee", coffee: 'Luminosa (US whole bean)',
    title: "Peet's Luminosa review: the bright bag in a dark-roast lineup",
    description: "Research-led review of Peet's Luminosa whole bean: Colombia and Ethiopia, its bright-roast brief, cold-brew and pour-over fit, and current bag dating.",
    image: 'https://www.peets.com/cdn/shop/files/25PCT_26DTC_Coffee_Bag_Bright_Luminosa_Drop_Shadow_FV_repload_1.png',
    imageAlt: "Current Peet's Luminosa yellow and black one-pound whole-bean bag on green",
    imageCredit: "Peet's Coffee official Luminosa product photograph, checked December 7, 2026; identification image, not Coffeedant tasting photography.",
    imageSource: 'https://www.peets.com/products/luminosa', officialUrl: 'https://www.peets.com/products/luminosa',
    price: 'Direct US display $19.95 per 16 oz; verify exact whole-bean cart and delivery total',
    verdict: "Luminosa is the Peet's bag to try when the usual dark-roast profile feels too heavy for a morning filter cup. Its current Colombia-and-Ethiopia washed blend has the roaster's passion-flower, stone-fruit and cacao brief, with a pronounced brightness score on Peet's own scale. Those are seller descriptions, not a Coffeedant tasting. A first 16 oz whole-bean bag makes sense for pour-over or a cold-brew experiment if you actually want a lighter direction; someone seeking chocolate weight in milk should choose a different blend. Check the delivered Freshest By date and exact cart total before repeating an order.",
    bestFor: ['Peet’s shopper who wants its brightest recurring whole-bean blend', 'Pour-over drinker seeking a fruit-and-floral roaster brief', 'Cold-brew experimenter willing to compare hot and cold cups'],
    skipIf: ['You want a dense, low-brightness espresso base', 'You need a single farm, variety or permanent component ratio', 'You assume the older Colombia Luminosa name proves today’s formulation'],
    authorNote: "I checked Peet's current US whole-bean listing and 2026 FAQs, an independent historical tasting video and individual owner comments. Coffeedant has not bought, brewed or tasted this Luminosa bag. The flavor terms and 25/81/38 scale belong to Peet's; an older bag cannot establish today's cup.",
    facts: [
      { label: 'Exact bag', value: 'Luminosa 16 oz whole bean; separate from Luminosa K-Cup pods' },
      { label: 'Roast and notes', value: 'Bright roast; passion flower, stone fruit and cacao are Peet’s descriptions' },
      { label: 'Blend', value: 'Colombian and Ethiopian coffees; washed process on current US listing' },
      { label: 'Peet’s scale', value: 'Roast 25/100, brightness 81/100, body 38/100; seller calibration, not our measurement' },
      { label: 'Brew suggestions', value: 'Peet’s lists cold brew and pour-over on this product page' },
      { label: 'Bag dating', value: 'Current September 2026 FAQ says Freshest By, not a roast date' },
    ],
    sections: [
      { id: 'identity', title: 'A bright blend, not a Colombian single origin', paragraphs: [
        "The older name Colombia Luminosa appears in video and owner discussions, but the current Peet's page describes Colombian sweetness with Ethiopian floral aromatics. It calls the coffee a signature blend and lists washed processing. We use that current identity for this review; the product page does not give a fixed farm, variety or percentage for either component. [1] [4]",
        "This is the yellow-and-black 16 oz whole-bean bag. The similar K-Cup listing is a different format and cannot answer how a fresh grind will behave in a V60 or grinder. The useful distinction within Peet's range is its 25/100 roast and 81/100 brightness labels, both house scales rather than an industry measurement. [1]",
      ] },
      { id: 'flavor', title: 'Choose the floral direction deliberately', paragraphs: [
        "Peet's names passion flower, stone fruit and cacao. That combination suggests a lighter filter choice than its toast-led Café Domingo or dark House Blend, but it is a roaster target. An older independent Coffeeology tasting video covers a Colombia Luminosa bag; it is historical context, not a controlled test of the present Colombia-Ethiopia formula. [1] [4]",
        "An older owner praised a fresh Luminosa supermarket bag, while another grocery-coffee discussion describes Peet's roast labels as darker than expected. Both are self-selected impressions from earlier packaging. If floral lift is the point, start with a hot black cup before adding milk; if the cup reads sharper than wanted, Café Domingo is the clearer medium-roast comparison. [5] [6]",
      ] },
      { id: 'brewing', title: 'Use cold brew and pour-over as two tests', paragraphs: [
        "Peet's marks cold brew as recommended and also lists pour-over. A 12-hour cold steep and a brief hot percolation will not express the same acidity or aroma, so success in one is not evidence for the other. Grind whole beans for each method, make a small batch first and record the recipe that produced the cup you prefer. [1]",
        "Its September 2026 brewing FAQ offers 10 g coffee to 180 ml water as a broad starting measure and explicitly recommends grinding whole beans just before use. Treat that ratio as a Peet's baseline, not a universal extraction target for cold brew. The product page does not supply a current espresso recipe for Luminosa; do not infer that its espresso grind option guarantees easy shots. [3]",
      ] },
      { id: 'freshness', title: 'Read the current bag date, not an old review', paragraphs: [
        "Peet's September 2026 FAQ says its bags now show a Freshest By date set 365 days after roasting, rather than a roast date. Older articles, independent catalogs and owners describe a roast date on earlier bags. Those statements belong to different packaging periods. On delivery, read the actual print, and ask the seller when you need a recent roast for a specific brew plan. [2] [5]",
        "The FAQ also describes a heat seal, one-way valve and nitrogen flush, then recommends an airtight container at room temperature after opening. For a single person alternating coffees, the one-pound size is a larger freshness commitment than a 12 oz bag; it is sensible only if the bright cup earns a place in the daily rotation. [2]",
      ] },
      { id: 'value', title: 'One pound buys a real preference test', paragraphs: [
        "The US listing displayed $19.95 for 16 oz whole bean at this check. Subscription offers, shipping and stock can change, and an indexed snapshot showed a sold-out notice while the live product form presented an add-to-bag button. We do not promise orderability or a discount. Check the exact whole-bean cart and delivered total before subscribing. [1]",
        "The relevant comparison is not the displayed cost per theoretical serving. It is whether the household finishes a pound while enjoying its fruit-led cup. If you mainly make milk drinks, an espresso-oriented dark blend may waste fewer dial-in shots; if you drink black filter every morning, Luminosa's lighter brief can justify a trial. [1] [7]",
      ] },
      { id: 'alternatives', title: 'Move toward or away from brightness', paragraphs: [
        "Café Domingo is Peet's medium, toffee-and-toast option and a more conservative shared pot. House Blend changes to a dark, spice-and-citrus profile. Neither is a Coffeedant side-by-side taste winner; each solves a different roast preference. [1] [7]",
        "Begin with the exact whole-bean Luminosa bag if the Peet's brightness scale and cold-brew/pour-over positioning match your actual method. Compare the delivered date and repeat one recipe before a subscription. If it is too delicate or too sharp for your cup, switch the roast direction instead of ordering a larger bag on the strength of old Colombia Luminosa reviews. [1] [2]",
      ] },
    ],
    alternatives: [
      { title: 'Peet’s Big Bang', reason: 'Published medium Peet’s review with a fruit-tart rather than floral brief', href: '/coffee-beans/peets-big-bang/', internal: true },
      { title: 'Peet’s Café Domingo', reason: 'A more toast-led medium Peet’s blend for a shared filter pot', href: '/coffee-beans/peets-cafe-domingo/', internal: true },
      { title: 'Counter Culture Apollo', reason: 'A different light filter direction with a published full review', href: '/coffee-beans/counter-culture-apollo/', internal: true },
    ],
    faqs: [
      { question: 'Is Luminosa a Colombian single-origin coffee?', answer: 'No. The current Peet’s listing describes a Colombian and Ethiopian washed signature blend.' },
      { question: 'Does a current Luminosa bag show a roast date?', answer: 'Peet’s September 2026 FAQ says bags display a Freshest By date instead. Check the delivered bag because older reviews describe earlier packaging.' },
      { question: 'Which brewer does Peet’s suggest?', answer: 'The current product page recommends cold brew and lists pour-over. Those methods need different grinds and brew times.' },
      { question: 'Is the Luminosa pod the same purchase?', answer: 'No. This review covers the 16 oz whole-bean selection, not the K-Cup pod format.' },
    ],
    sources: [
      source(1, 'Peet’s Luminosa US product', 'https://www.peets.com/products/luminosa', 'Current whole-bean identity, blend, process, house roast scale, flavor brief, methods and displayed price; stock and checkout can change.'),
      source(2, 'Peet’s freshness and packaging FAQ', freshness, 'Updated September 2026; Freshest By replaces roast date, with seal, valve and storage guidance.'),
      source(3, 'Peet’s brewing and grinding FAQ', brewing, 'Updated September 2026; broad 10 g/180 ml start and whole-bean/grind advice.'),
      source(4, 'Coffeeology Luminosa tasting video', 'https://www.youtube.com/watch?v=bQw9rC6ck8M', 'Independent 2023 tasting of an older Colombia Luminosa; not evidence of this bag’s present formula.'),
      source(5, 'r/Coffee grocery-bean owner', 'https://www.reddit.com/r/Coffee/comments/d1flk9', 'One older owner links Luminosa preference to freshness; packaging has since changed.', true),
      source(6, 'r/Coffee discussion of Peet’s roast style', 'https://www.reddit.com/r/Coffee/comments/of7q6t/opinions_on_peets_coffee_nowadays/', 'Self-selected and mixed older perceptions; not a current-lot measurement.', true),
      source(7, 'Coffeedant Peet’s Big Bang review', 'https://coffeedant.com/coffee-beans/peets-big-bang/', 'Published same-roaster medium alternative, without an asserted side-by-side tasting.'),
    ],
  }),
  review({
    slug: '/coffee-beans/peets-cafe-domingo/', productId: 'CD-BN-000062', roaster: "Peet's Coffee", coffee: 'Café Domingo (US whole bean)',
    title: "Peet's Café Domingo review: a medium pot built for company",
    description: "Research-led review of Peet's Café Domingo whole bean, its three-coffee Latin American blend, medium roast, French-press fit and current freshness label.",
    image: 'https://www.peets.com/cdn/shop/files/25PCT_26DTC_Coffee_Bag_Medium_Cafe_Domingo_Drop_Shadow_FV_1.png',
    imageAlt: "Current green and black Peet's Café Domingo one-pound whole-bean bag",
    imageCredit: "Peet's Coffee official Café Domingo product image, checked December 7, 2026; bag identification, not a Coffeedant brew photograph.",
    imageSource: 'https://www.peets.com/products/cafe-domingo', officialUrl: 'https://www.peets.com/products/cafe-domingo',
    price: 'Direct US display $19.95 per 16 oz; check current whole-bean checkout',
    verdict: "Café Domingo is the Peet's choice for a medium-roast shared pot when toffee, toast and nougat sound more useful than Luminosa's floral lift. The roaster says it blends three Latin American coffees, even though a gallery image is mislabeled single origin. Its recommended French press and listed pour-over methods suit a household that brews a pot rather than constantly dialing espresso. These are roaster facts and a research-led buying judgment, not a Coffeedant taste test. Confirm the one-pound whole-bean selection, delivered Freshest By date and total before making it a standing order.",
    bestFor: ['Household serving a medium-roast French-press pot', 'Peet’s buyer who wants a toast-and-toffee rather than floral brief', 'Someone seeking a broadly usable whole bean for filter methods'],
    skipIf: ['You need traceable single-origin lot details', 'You want an explicitly espresso-designed blend', 'A bright fruit-led black cup is the point of purchase'],
    authorNote: "I compared Peet's current blend description and 2026 FAQs with an older independent tasting video and owner brewing reports. Coffeedant has not bought, brewed or tasted Café Domingo. Flavor labels are Peet's words, and the gallery's single-origin alt text conflicts with the actual blend description.",
    facts: [
      { label: 'Exact format', value: 'Café Domingo 16 oz whole bean; not its K-Cup pods or earlier 12 oz retail pack' },
      { label: 'Blend', value: 'Peet’s says three Latin American coffees; current attributes list washed and natural processing' },
      { label: 'Roast and notes', value: 'Medium; toffee, toast and nougat named by Peet’s' },
      { label: 'Peet’s scale', value: 'Roast 38/100, brightness 38/100, body 50/100; seller scale' },
      { label: 'Methods', value: 'French press recommended; pour-over also listed on current product page' },
      { label: 'Date label', value: 'Current Peet’s FAQ describes Freshest By rather than roast date' },
    ],
    sections: [
      { id: 'identity', title: 'Trust the blend description over gallery alt text', paragraphs: [
        "Peet's calls Café Domingo a signature blend made from three Latin American coffees. The current listing's attributes say Americas and washed plus natural processing. A gallery image carries a single-origin label, but it contradicts the product copy; do not treat that image alt text as provenance. Peet's does not name the three farms, varieties or proportions here. [1]",
        "The 16 oz whole-bean choice matters because old retailer reviews often cover a 12 oz bag and the K-Cup is separately sold. Its medium roast sits between Luminosa and Peet's darker House Blend. That makes it a useful middle choice for a household with mixed coffee preferences, not a claim that everyone will taste the roaster's toffee words. [1] [6]",
      ] },
      { id: 'flavor', title: 'The comfort profile has a limit', paragraphs: [
        "Toffee, toast and nougat are Peet's stated flavor direction. An older independent video features two people tasting Café Domingo; the bag, age and preparation in that video cannot establish the current whole-bean lot. A Coffee Forums owner described cold-brewing Café Domingo as relatively fresh but not especially sparkling. That is one person's cold cup, useful as a caution against expecting Luminosa-like brightness. [1] [4] [5]",
        "Our choice is to try Domingo when the table wants a familiar medium cup and the buyer values a one-pound bag. If a pronounced floral or stone-fruit profile is the goal, Luminosa has the clearer roaster brief. If dark roast and spice are wanted, House Blend is the nearer comparison. No sensory ranking follows from these labels alone. [1] [6]",
      ] },
      { id: 'brewing', title: 'Start with the press Peet’s actually recommends', paragraphs: [
        "The current product page recommends a roughly five-minute French press and separately lists pour-over. A press keeps oils and fine particles in the cup, so its body can be part of Domingo's appeal. Use whole beans and a coarse press grind for the first pot; a pour-over deserves its own medium grind and recipe. [1] [3]",
        "Peet's general FAQ suggests 10 g grounds to 180 ml water, a broad 1:18 start. For a larger shared pot, scale the coffee and water together and then change one variable based on the actual result. The listing permits an espresso grind option but publishes no specific shot recipe for this blend, so a press recommendation should not be recast as espresso evidence. [3]",
      ] },
      { id: 'freshness', title: 'A shared pot helps finish the pound', paragraphs: [
        "A one-pound bag is easier to finish while pleasant when two or more people drink it daily. Peet's September 2026 FAQ states bags now use a Freshest By date set 365 days after roasting, rather than a roast date. Older reviews and third-party catalogs may describe earlier date printing. Read what the delivered bag actually says instead of promising a roast date. [2]",
        "The current FAQ describes a nitrogen-flushed, heat-sealed bag with a one-way valve; after opening, Peet's recommends an airtight container at room temperature away from heat and moisture. An occasional weekend press household may prefer a smaller competing bag even if Domingo's per-ounce display looks attractive. Fresh-use pace, not a theoretical servings number, determines value. [2]",
      ] },
      { id: 'value', title: 'Check a real whole-bean order', paragraphs: [
        "Peet's US page displayed $19.95 per 16 oz at the check. The live product form offered whole bean, while a crawled page snapshot also exposed a sold-out message. This is conflicting availability evidence, so the review makes no stock promise. Select whole bean and check the cart, shipping and any subscription terms before paying. [1]",
        "The medium roast is a sensible first bag for a household that regularly makes a pot. It is less compelling if you buy it for an occasional shot solely because an espresso grind is selectable. If the household drinks espresso with milk every day, Peet's purpose-built Espresso Forte is a more relevant comparison; if the office wants bright black filter, Luminosa is. [1] [7]",
      ] },
      { id: 'alternatives', title: 'Choose the next bag by the cup you serve', paragraphs: [
        "Luminosa is the brighter floral Peet's path; House Blend is dark, spice-and-toast-led. Peet's Big Bang is an existing published medium option with fruit-tart and milk-chocolate language. None has been tasted side by side by Coffeedant, so use the product briefs to choose the first experiment. [1] [6]",
        "For Café Domingo, make a small French-press pot, then test the same bag in the brewer you actually use most. Keep its delivery date and grind setting in the note. A repeat order is earned by a cup that works for the group, not by the comforting name or a static roaster scale. [1] [2]",
      ] },
    ],
    alternatives: [
      { title: 'Peet’s Luminosa', reason: 'Brighter Peet’s blend for floral black filter', href: '/coffee-beans/peets-luminosa/', internal: true },
      { title: 'Peet’s Big Bang', reason: 'Published medium Peet’s option with a fruit-tart brief', href: '/coffee-beans/peets-big-bang/', internal: true },
      { title: 'Peet’s House Blend', reason: 'Darker Peet’s blend when spice and toast are preferred', href: '/coffee-beans/peets-house-blend/', internal: true },
    ],
    faqs: [
      { question: 'Is Café Domingo single origin?', answer: 'No. The current Peet’s product copy says it blends three Latin American coffees; a gallery alt label is inconsistent.' },
      { question: 'Is Café Domingo the same as the K-Cup?', answer: 'No. This review covers the 16 oz whole-bean selection; Peet’s sells pods separately.' },
      { question: 'What brew method does Peet’s recommend?', answer: 'The current listing recommends French press and also lists pour-over.' },
      { question: 'Does the bag show a roast date?', answer: 'Peet’s September 2026 FAQ says current bags show a Freshest By date instead. Check the delivered label.' },
    ],
    sources: [
      source(1, 'Peet’s Café Domingo product', 'https://www.peets.com/products/cafe-domingo', 'Current three-coffee blend identity, washed/natural attributes, French-press guidance, whole-bean format and displayed price; gallery alt conflict noted.'),
      source(2, 'Peet’s freshness and packaging FAQ', freshness, 'September 2026 Freshest By policy and open-bag storage advice.'),
      source(3, 'Peet’s brewing and grinding FAQ', brewing, 'General coffee/water measure and method-specific grind choices, not a Domingo extraction test.'),
      source(4, 'Coffee Coffee Coffee & Books Café Domingo tasting', 'https://www.youtube.com/watch?v=PXpPWdVl7Go', 'Independent 2021 tasting of an older bag, used only as historical context.'),
      source(5, 'Coffee Forums Café Domingo cold brew owner', 'https://www.coffeeforums.com/threads/peets-cafe-domingo-cold-brewed.24398/', 'Self-selected older cold-brew cup; not a current whole-bean review or representative panel.', true),
      source(6, 'Coffeedant Peet’s Big Bang review', 'https://coffeedant.com/coffee-beans/peets-big-bang/', 'Published same-roaster medium alternative, no side-by-side claim.'),
      source(7, 'Peet’s Espresso Forte product', 'https://www.peets.com/products/espresso-forte-blend', 'Purpose-built espresso comparison within Peet’s current US range.'),
    ],
  }),
  review({
    slug: '/coffee-beans/peets-house-blend/', productId: 'CD-BN-000063', roaster: "Peet's Coffee", coffee: 'House Blend (US whole bean)',
    title: "Peet's House Blend review: dark roast with a citrus edge",
    description: "Research-led US review of Peet's House Blend whole bean, its washed Latin American base, dark-roast spice-and-citrus brief, press brewing and bag dating.",
    image: 'https://www.peets.com/cdn/shop/files/25PCT_26DTC_Coffee_Bag_Dark_House_Blend_Drop_Shadow_FV.png',
    imageAlt: "Current Peet's House Blend dark-roast one-pound whole-bean bag",
    imageCredit: "Peet's Coffee official House Blend bag image, checked December 7, 2026; shown for product identification, not as a Coffeedant tasting photograph.",
    imageSource: 'https://www.peets.com/products/house-blend', officialUrl: 'https://www.peets.com/products/house-blend',
    price: 'Direct US display $19.95 per 16 oz; confirm selected whole-bean checkout',
    verdict: "House Blend is a useful first Peet's dark roast for a drinker who wants spice and toast but does not want to assume every dark coffee is purely smoky. Peet's also names citrus, and its own brightness scale is higher than Garuda's despite the same roast score. This is a roaster description, not a Coffeedant flavor finding. The washed Latin American blend and recommended French press make a practical first pot; an espresso buyer seeking a stated espresso design should compare Espresso Forte. Read the delivered Freshest By label and try the one-pound whole-bean bag before treating it as a subscription staple.",
    bestFor: ['Dark-roast drinker who still welcomes a citrus accent', 'French-press household looking for a broad Peet’s introduction', 'Buyer comparing the darker half of Peet’s range'],
    skipIf: ['You want a low-brightness earthy Indo-Pacific profile', 'You need a named country, farm and variety for each component', 'You want a light floral filter cup'],
    authorNote: "I used the current Peet's US whole-bean page and 2026 FAQs, an independent brewed House Blend review and dated owner impressions. Coffeedant has not bought, brewed or tasted this bag. Peet's roast and flavor scales are internal descriptions, and older review bags do not establish the current lot.",
    facts: [
      { label: 'Exact product', value: 'Peet’s House Blend 16 oz whole bean, distinct from Decaf House Blend and pods' },
      { label: 'Roast and notes', value: 'Dark; spice, citrus and toast according to Peet’s' },
      { label: 'Blend and process', value: 'Latin American washed signature blend; component farms and varieties not stated' },
      { label: 'Peet’s scale', value: 'Roast 75/100, brightness 50/100, body 63/100; not independently measured' },
      { label: 'Method', value: 'French press recommended, pour-over separately listed' },
      { label: 'Bag date', value: 'Current Peet’s FAQ specifies Freshest By in place of roast date' },
    ],
    sections: [
      { id: 'identity', title: 'The standard dark House Blend', paragraphs: [
        "Peet's positions House Blend as a dark Latin American signature blend. Its current attributes say washed processing; they do not disclose a fixed set of farms or varieties. This review is for the regular one-pound whole-bean bag. Decaf House Blend and House Blend pods have different preparation and buying questions. [1]",
        "The same page rates roast 75/100, brightness 50/100 and body 63/100. Garuda shares that roast figure but its reported brightness is 25/100 and body 88/100. The comparison is useful inside Peet's own vocabulary; it does not demonstrate that two real bags would produce those measured differences under a common brewing protocol. [1] [7]",
      ] },
      { id: 'flavor', title: 'Dark need not mean no brightness', paragraphs: [
        "Spice, citrus and toast are the current roaster notes. The citrus word is the reason to choose House Blend over an expressly earthy Garuda if you want some lift in a dark cup. An independent Brew Adventures review says it ground whole beans and used 37 g coffee with 24 oz water for a four-minute French press. Its sensory account describes one bag and recipe, not Coffeedant tasting or a specification for every roast. [1] [4]",
        "An older Reddit owner recommended House Blend as a bold grocery-store whole bean and described a bag printed with a roast date. That owner paid a historical sale price and used older packaging; neither point should be imported into a 2026 value claim. If the idea of citrus in a dark cup sounds wrong, Peet's Espresso Forte has a chocolate-and-hazelnut brief and a clearer espresso purpose. [5] [6]",
      ] },
      { id: 'brewing', title: 'Try a press before calling it a shot bean', paragraphs: [
        "Peet's recommends a roughly five-minute French press for House Blend and lists pour-over separately. The independent four-minute press recipe is a second reference, not an instruction to force the same grind or water mass into your pot. Begin with Peet's general 10 g/180 ml measure if a starting point is needed, then adjust the grounds after tasting the actual coffee. [1] [3] [4]",
        "The product form also offers whole bean and an espresso grind. A selectable grind is a purchasing option, not evidence that House Blend is Peet's best espresso choice. If the household's main drink is a latte, compare the roast's spice/citrus direction against Espresso Forte's named shot brief, and dial each from whole bean in the actual basket. [1] [6]",
      ] },
      { id: 'freshness', title: 'A new label changes the shopping check', paragraphs: [
        "A 2016 owner could read a roast date on a House Blend bag. Peet's updated September 2026 FAQ now says bags display a Freshest By date, set 365 days after roasting. We do not promise a roast date on a 2026 order. Check the printed label on arrival and ask the merchant when roast recency is essential. [2] [5]",
        "The direct one-pound format suits a daily press pot better than a cupboard full of rotating dark bags. Peet's says to store opened coffee airtight at room temperature, away from light, heat and moisture. This reduces avoidable staling but does not make a partly used bag taste new for a year merely because its Freshest By date remains ahead. [2]",
      ] },
      { id: 'value', title: 'Separate a displayed price from an obtainable bag', paragraphs: [
        "The current US page displayed $19.95 for 16 oz whole bean. The live form presented a subscription button, yet an indexed snapshot exposed a sold-out notice. The exact availability, shipping and any offer must be confirmed at checkout; this review is not a stock alert. [1]",
        "For value, compare the cup you actually repeat. A four-minute press that a household finishes daily can make a pound sensible; a buyer chasing a one-off espresso experiment may spend more on dial-in and staling. The older owner's discount is not a current benchmark. A smaller bag of another roast can be the lower-waste purchase. [4] [5]",
      ] },
      { id: 'alternatives', title: 'Know which dark-roast compromise you want', paragraphs: [
        "Garuda trades House Blend's Latin American washed and citrus/spice brief for an Indo-Pacific washed/wet-hulled earth-and-tobacco direction. Espresso Forte is the purpose-built dark shot option; Café Domingo moves back to medium, toast and nougat. These are distinctions on current product pages, not Coffeedant side-by-side scores. [1] [6] [7]",
        "Choose House Blend when a dark shared press cup with possible citrus lift is a benefit. On the first bag, record the label date, brew recipe and whether the actual cup is welcome black and with milk. If the citrus accent is a mismatch, change the blend before committing to repeat delivery. [1] [2]",
      ] },
    ],
    alternatives: [
      { title: 'Peet’s Garuda Blend', reason: 'Earthier, heavier Peet’s dark-roast brief', href: '/coffee-beans/peets-garuda-blend/', internal: true },
      { title: 'Peet’s Espresso Forte', reason: 'Dark Peet’s blend explicitly designed for espresso', href: '/coffee-beans/peets-espresso-forte/', internal: true },
      { title: 'Peet’s Café Domingo', reason: 'Medium Peet’s pot when dark roast is too assertive', href: '/coffee-beans/peets-cafe-domingo/', internal: true },
    ],
    faqs: [
      { question: 'Is House Blend single origin?', answer: 'No. Peet’s describes it as a Latin American washed signature blend without a fixed farm list.' },
      { question: 'How is House Blend different from Garuda?', answer: 'On Peet’s current pages both are dark, but House Blend is Latin American washed with spice, citrus and toast; Garuda is Indo-Pacific with washed and wet-hulled coffees.' },
      { question: 'What is the recommended brew method?', answer: 'Peet’s recommends French press and also lists pour-over. The espresso grind selector alone does not make it an espresso-specific blend.' },
      { question: 'Should I expect a roast date?', answer: 'Peet’s September 2026 FAQ says current bags show a Freshest By date instead. Older reviews describe earlier labeling.' },
    ],
    sources: [
      source(1, 'Peet’s House Blend US product', 'https://www.peets.com/products/house-blend', 'Current whole-bean identity, Latin American washed blend, house roast scale, methods and displayed price.'),
      source(2, 'Peet’s freshness and packaging FAQ', freshness, 'Current Freshest By policy and storage; supersedes earlier bag-date descriptions.'),
      source(3, 'Peet’s brewing and grinding FAQ', brewing, 'General method/grind guidance and 10 g/180 ml start.'),
      source(4, 'The Brew Adventures House Blend review', 'https://www.thebrewadventures.com/coffee/house-blend-peets-coffee-review', 'Independent whole-bean French-press preparation and one-sample tasting; not today’s bag.'),
      source(5, 'r/Coffee House Blend owner account', 'https://www.reddit.com/r/Coffee/comments/57fp7n/beans_peets_house_blend_can_grocery_store_beans/', '2016 self-selected bag, price and date-label anecdote; historical only.', true),
      source(6, 'Peet’s Espresso Forte product', 'https://www.peets.com/products/espresso-forte-blend', 'Current espresso-specific comparison.'),
      source(7, 'Peet’s Garuda Blend product', 'https://www.peets.com/products/garuda-blend', 'Current dark-roast comparison on the same seller scales.'),
    ],
  }),
  review({
    slug: '/coffee-beans/peets-espresso-forte/', productId: 'CD-BN-000064', roaster: "Peet's Coffee", coffee: 'Espresso Forte (US whole bean)',
    title: "Peet's Espresso Forte review: make the café blend earn its bag",
    description: "Research-led US review of Peet's Espresso Forte whole bean, its Americas and Indo-Pacific dark blend, shot and milk fit, bag freshness and order checks.",
    image: 'https://www.peets.com/cdn/shop/files/25PCT_26DTC_Coffee_Bag_Dark_Espresso_Forte_Drop_Shadow_FV.png',
    imageAlt: "Current Peet's Espresso Forte dark-roast one-pound whole-bean bag",
    imageCredit: "Peet's Coffee official Espresso Forte product image, checked December 7, 2026; identifying the bag, not documenting a Coffeedant extraction.",
    imageSource: 'https://www.peets.com/products/espresso-forte-blend', officialUrl: 'https://www.peets.com/products/espresso-forte-blend',
    price: 'Direct US display $21.95 per 16 oz; check exact whole-bean cart and delivered total',
    verdict: "Espresso Forte is the clearest Peet's first bag for a drinker who wants its dark-roast weight in a straight shot or latte. The seller names chocolate truffle, hazelnut and lemon curd, and says the Americas/Indo-Pacific blend is developed for body and crema. Those are Peet's targets, not Coffeedant tasting or a crema measurement. The citrus note means it is not necessarily a flat chocolate profile; owner accounts also disagree on how intense or oily a bag feels. Buy the 16 oz whole bean only after confirming orderability and the current date label, and dial it in with your own basket before making any subscription judgment.",
    bestFor: ['Peet’s shopper whose daily drink is espresso or a small milk drink', 'Dark-roast buyer who welcomes a little citrus with chocolate and nuts', 'Household that will finish a one-pound bag while dialed in'],
    skipIf: ['Your superautomatic maker prohibits oily dark beans', 'You need a fixed component-country list', 'You prefer a bright, tea-like filter cup'],
    authorNote: "I checked Peet's current whole-bean and café-espresso descriptions, 2026 FAQs and individual espresso owners' reports. Coffeedant has not bought, brewed or tasted Espresso Forte. Peet's flavor and crema language is attributed, and owner photos are not oil-content measurements.",
    facts: [
      { label: 'Exact bag', value: 'Espresso Forte 16 oz whole bean; separate from a café shot, pods or concentrate' },
      { label: 'Roast and notes', value: 'Dark; chocolate truffle, lemon curd and hazelnut are Peet’s descriptors' },
      { label: 'Blend', value: 'Americas and Indo-Pacific; natural and washed processing on current listing' },
      { label: 'Peet’s scale', value: 'Roast 63/100, brightness 50/100, body 63/100; seller scale' },
      { label: 'Intended cup', value: 'Peet’s positions it specifically for espresso and uses it in its café drinks' },
      { label: 'Date label', value: 'Current September 2026 FAQ says Freshest By, not roast date' },
    ],
    sections: [
      { id: 'identity', title: 'An espresso blend, not a universal dark bag', paragraphs: [
        "Peet's current US page calls Espresso Forte a dark signature blend intended for stout body, rich flavor and crema. Its attributes identify Americas and Indo-Pacific components and both natural and washed processing, without a permanent country recipe or variety list. The 16 oz whole-bean bag is the review subject; an Espresso Forte café shot or Ultra concentrate uses the name in another product context. [1] [6]",
        "The roast scale is 63/100, below the 75/100 shown for House Blend and Garuda even though all three are labeled dark. This is a Peet's internal scale and does not certify a lighter tasting result in a specific grinder. It tells a Peet's shopper to compare the intended drink and flavor words instead of shopping only by the dark label. [1] [7]",
      ] },
      { id: 'flavor', title: 'Chocolate weight with a tangy intention', paragraphs: [
        "Chocolate truffle and hazelnut are familiar espresso cues; Peet's lemon-curd note warns that the target includes tang rather than only roast bitterness. Its café menu says the Forte shot opens with hazelnut and moves through caramel and citrus zest, a staff description of a prepared café drink. Coffeedant cannot assign those stages to a home bag it has not tasted. [1] [6]",
        "Owners add useful but bounded context. One r/superautomatic owner posted photos of Forte beans and described changing grinder settings to moderate bitterness; another espresso owner describes it as a reliable daily subscription bean. Neither report controls bag age, machine, yield or milk. If the dark profile works only when heavily masked by syrup, a different bag may be better value. [4] [5]",
      ] },
      { id: 'brewing', title: 'Whole bean lets the shot be adjusted', paragraphs: [
        "The product form offers an espresso grind, but a grinder setting chosen before shipping cannot match every home basket, roast age and target yield. Select whole bean if using a non-pressurized basket. Begin with the machine's usual dose, weigh the beverage, then adjust grind and output after tasting rather than pursuing an invented Peet's extraction time. [1] [3]",
        "For milk drinks, make the first assessment as the drink you repeat. A small cappuccino will reveal more of the lemon-citrus intention than a large sweet latte. Peet's café uses Forte for espresso drinks, but that establishes the brand's use, not equivalent results from a home machine. A superautomatic owner should also read the machine's bean-oil guidance before filling a hopper with any dark roast. [1] [6]",
      ] },
      { id: 'freshness', title: 'Keep the dial-in bag in one place', paragraphs: [
        "Peet's current FAQ says the package shows a Freshest By date set one year from roast, replacing the roast date described by older sources. Read the delivered print. For espresso, the same bag's age and storage can move flow enough that yesterday's setting is no guarantee; a stable, airtight room-temperature container after opening gives the first bag a fairer trial. [2]",
        "One pound can be practical for a household making multiple drinks daily, but a lone weekend espresso drinker may lose its best window before finishing. Peet's heat-sealed, nitrogen-flushed package protects unopened coffee; it does not remove the need to watch the open bag. Do not interpret the Freshest By date as a promise that a dialed shot remains identical for 365 days. [2]",
      ] },
      { id: 'value', title: 'The direct price is a dated reference', paragraphs: [
        "Peet's US page displayed $21.95 for the 16 oz selection on December 7. The live subscription control appeared active while a crawled snapshot contained a sold-out panel. We cannot establish final orderability without the exact cart, so check stock, whole-bean format, shipping and recurring terms at purchase. No coupon or discount is assumed. [1]",
        "A bag that becomes a dependable daily shot can be worth more than one that takes repeated abandoned dial-in attempts. That is the relevant arithmetic here; do not divide the sticker price by Peet's displayed 45 servings and treat it as actual espresso yield. If you make mostly press coffee, House Blend may be a more direct fit at a lower displayed bag price. [1] [7]",
      ] },
      { id: 'alternatives', title: 'Compare the drink, then the roast style', paragraphs: [
        "House Blend shares dark labeling but is a Latin American washed blend recommended for press; Garuda is earthier and Peet's explicitly mentions espresso in its story. Existing Peet's Arabian Mocha-Java offers another dark direction with a different blend brief. None of these is a measured Coffeedant taste comparison. [1] [7]",
        "Espresso Forte earns the first try when the daily routine is a straight shot or modest milk drink and a dark chocolate-nut base sounds right. Record the bag label, output and drink preference after a few shots. If the citrus accent or roast intensity is the wrong match, change coffee before adjusting the grinder indefinitely. [1] [2]",
      ] },
    ],
    alternatives: [
      { title: 'Peet’s House Blend', reason: 'Dark Peet’s press-oriented alternative with a citrus/spice brief', href: '/coffee-beans/peets-house-blend/', internal: true },
      { title: 'Peet’s Garuda Blend', reason: 'Earthier Indo-Pacific dark blend with espresso mentioned by Peet’s', href: '/coffee-beans/peets-garuda-blend/', internal: true },
      { title: 'Peet’s Arabian Mocha-Java', reason: 'Published same-roaster dark alternative with another blend identity', href: '/coffee-beans/peets-arabian-mocha-java/', internal: true },
    ],
    faqs: [
      { question: 'Is Espresso Forte only for espresso?', answer: 'Peet’s designs it for espresso but lists other grind options. This review evaluates its strongest stated use, not a restriction on brewing.' },
      { question: 'What components are in Espresso Forte?', answer: 'The current page names Americas and Indo-Pacific coffees processed naturally and washed, without a fixed country or variety formula.' },
      { question: 'Can a superautomatic use Espresso Forte?', answer: 'Check the exact machine’s bean-oil guidance first. An owner photo or the dark-roast label cannot guarantee hopper suitability.' },
      { question: 'Does Peet’s print a roast date?', answer: 'Its September 2026 FAQ says current bags display a Freshest By date rather than a roast date.' },
    ],
    sources: [
      source(1, 'Peet’s Espresso Forte product', 'https://www.peets.com/products/espresso-forte-blend', 'Current whole-bean identity, espresso purpose, regions/process, flavor terms, house scale and displayed price.'),
      source(2, 'Peet’s freshness and packaging FAQ', freshness, 'Current Freshest By dating, seal and storage guidance.'),
      source(3, 'Peet’s brewing and grinding FAQ', brewing, 'General grind distinction and advice to grind whole beans before brewing.'),
      source(4, 'r/superautomatic Forte bean photos and use', 'https://www.reddit.com/r/superautomatic/comments/17dbms4', 'One older owner shows beans and describes a grinder change; no objective oil or machine-compatibility test.', true),
      source(5, 'r/Coffee owner daily Forte use', 'https://www.reddit.com/r/Coffee/comments/1fqo1wm', 'Individual subscription routine, not a current-lot taste panel or fulfillment guarantee.', true),
      source(6, 'Peet’s café espresso description', 'https://www.peets.com/products/espresso', 'Brand café use and staff flavor description; not evidence of home-brew equivalence.'),
      source(7, 'Peet’s House Blend product', 'https://www.peets.com/products/house-blend', 'Current same-roaster dark press comparison and displayed price.'),
    ],
  }),
  review({
    slug: '/coffee-beans/peets-garuda-blend/', productId: 'CD-BN-000065', roaster: "Peet's Coffee", coffee: 'Garuda Blend (US whole bean)',
    title: "Peet's Garuda Blend review: who wants the earthy cup?",
    description: "Research-led review of Peet's Garuda Blend whole bean, current Indo-Pacific origins, washed and wet-hulled processing, press and espresso use, and freshness.",
    image: 'https://www.peets.com/cdn/shop/files/25PCT_26DTC_Coffee_Bag_Dark_Garuda_Blend_Drop_Shadow_FV.png',
    imageAlt: "Current Peet's Garuda Blend dark-roast one-pound whole-bean bag",
    imageCredit: "Peet's Coffee official Garuda Blend product photograph, checked December 7, 2026; identification image, not a Coffeedant brewed cup.",
    imageSource: 'https://www.peets.com/products/garuda-blend', officialUrl: 'https://www.peets.com/products/garuda-blend',
    price: 'Direct US display $23.95 per 16 oz; confirm current whole-bean order total',
    verdict: "Garuda Blend is the Peet's dark roast to trial if earthy weight is a feature rather than a flaw. Its current page names Papua New Guinea and Indonesia, washed and wet-hulled processing, and teak, tobacco and earth as seller flavor words. It recommends French press and says the blend can make espresso, but provides no home shot recipe. An older independent catalog still shows tropical-fruit and spiced-nut notes, so do not merge those historical words with the current bag's brief. Buy only if the household wants that low-brightness, full-body direction; verify exact whole-bean orderability and bag date before making a subscription decision.",
    bestFor: ['French-press drinker who likes an earthy, heavy dark cup', 'Peet’s customer exploring its Indo-Pacific rather than Latin American blends', 'Espresso experimenter comfortable dialing a dark bag without a published shot recipe'],
    skipIf: ['You want a bright floral or fruit-led cup', 'You need a fixed island-by-island blend proportion', 'Your machine excludes oily dark beans and you cannot inspect the delivered bag'],
    authorNote: "I compared Peet's current US page and 2026 FAQs with a historical independent review, a dated catalog and individual owner accounts. Coffeedant has not bought, brewed or tasted Garuda. The current teak/tobacco/earth words supersede older catalog flavor copy for this review, but the delivered lot remains the final check.",
    facts: [
      { label: 'Exact product', value: 'Peet’s Garuda Blend 16 oz whole bean; not pods or a single-origin island bag' },
      { label: 'Origins', value: 'Peet’s story names Papua New Guinea and Indonesia; no fixed estate or component ratio' },
      { label: 'Process', value: 'Washed and wet-hulled on current page' },
      { label: 'Roast and notes', value: 'Dark; teak, tobacco and earth are current Peet’s descriptors' },
      { label: 'Peet’s scale', value: 'Roast 75/100, brightness 25/100, body 88/100; house scale only' },
      { label: 'Brew use', value: 'French press recommended; Peet’s story also calls it an espresso candidate' },
      { label: 'Dating', value: 'Current FAQ says Freshest By instead of roast date' },
    ],
    sections: [
      { id: 'identity', title: 'An island blend with an old and new description', paragraphs: [
        "Peet's traces Garuda to Papua New Guinea and Indonesia and describes an Indo-Pacific signature blend. The current attributes identify washed and wet-hulled components. It does not publish a permanent list of islands, farms, varieties or blend percentages, so a story naming Java, Sumatra and Sulawesi is background rather than a bill of ingredients for a specific bag. [1]",
        "The current product page names teak, tobacco and earth. An independent Bean Registry catalog checked earlier in 2026 still displays tropical fruit, spiced nuts and earth. The words differ, perhaps because the catalog lags a copy change. We keep the date and attribution visible rather than claiming the two are a combined tasting profile. [1] [4]",
      ] },
      { id: 'flavor', title: 'Low brightness is the point of this bag', paragraphs: [
        "Peet's rates Garuda 75/100 for roast, 25/100 for brightness and 88/100 for body. Those numbers are the roaster's relative merchandising scale, not independent measurements. They separate Garuda from House Blend, which shares a 75 roast label but names citrus and has a 50 brightness score. A buyer who wants pronounced acidity should not choose Garuda because an old catalog mentions tropical fruit. [1] [7]",
        "A long-running subscriber mentioned Garuda in a 2025 AeroPress discussion, and another owner said the household was ready for Garuda to return to the grinder. Those remarks show continued use, not a flavor consensus. A 2013 personal review describes an older Garuda sample and may be interesting history; neither it nor the owner notes can predict today's roast. [5] [6]",
      ] },
      { id: 'brewing', title: 'A full press cup comes first', paragraphs: [
        "Peet's marks French press as the recommended method and gives a roughly five-minute preparation on this product page. Coarse-grind whole bean for the press and evaluate the heavy cup before investing in a larger order. A fine pour-over grind or a long immersion may shift the balance; the seller's body score is not a promise for every method. [1] [3]",
        "The product story also says Garuda makes an excellent espresso, but does not provide dose, yield or time for a home basket. Treat that as the brand's preference. A home espresso trial should start from a basket-appropriate dose and measured output. If a superautomatic forbids oily beans, inspect the actual bag and follow that machine's instructions rather than guessing from the dark label. [1]",
      ] },
      { id: 'freshness', title: 'Do not use old roast-date advice for a new bag', paragraphs: [
        "Peet's September 2026 FAQ says its current packages use a Freshest By date set 365 days after roasting, replacing a roast date. This matters especially when an old blog recommends choosing Garuda by a printed roast date. Read the delivered package and ask the seller about recency if it affects espresso dial-in. [2] [6]",
        "Peet's says unopened bags are nitrogen-flushed and heat sealed, then recommends airtight room-temperature storage after opening. Garuda's 16 oz size makes most sense for a household that will use dark coffee regularly. A lone drinker changing beans every few days may be better served by a smaller competing bag, regardless of the direct site's serving arithmetic. [2]",
      ] },
      { id: 'value', title: 'Pay for the earthy choice only if you want it', paragraphs: [
        "The Peet's US page displayed $23.95 for the 16 oz selection, more than the other four Peet's candidates in this batch. A live product form offered a subscription button while a crawled page view also showed sold-out text. We make no stock or discount claim; select whole bean, confirm the cart and check the delivered total. [1]",
        "The extra displayed cost is hard to justify if the household really wants a chocolate-led, low-earth espresso. Espresso Forte has that different stated brief at a lower displayed price. Garuda's value case is its specific heavy Indo-Pacific direction in a press or carefully dialed shot, not the number of islands in the historical story. [1] [7]",
      ] },
      { id: 'alternatives', title: 'Choose the kind of dark roast first', paragraphs: [
        "House Blend is Peet's washed Latin American dark alternative with spice and citrus; Espresso Forte is its chocolate-truffle and hazelnut espresso brief. Peet's Arabian Mocha-Java is another published dark blend with its own source and roast story. These are research-led comparisons of stated profiles, not measured Coffeedant cups. [1] [7]",
        "Garuda is worth a first bag when the earthy, woody brief is specifically appealing. Try a press cup, note the delivered date label, and attempt espresso only if the equipment and taste preference justify it. If the first cup is too heavy, a roast-scale adjustment on paper will not rescue the wrong bag; choose a different blend. [1] [2]",
      ] },
    ],
    alternatives: [
      { title: 'Peet’s House Blend', reason: 'Dark Peet’s Latin American cup with more citrus on its brief', href: '/coffee-beans/peets-house-blend/', internal: true },
      { title: 'Peet’s Espresso Forte', reason: 'Espresso-specific dark Peet’s option with chocolate and hazelnut language', href: '/coffee-beans/peets-espresso-forte/', internal: true },
      { title: 'Peet’s Arabian Mocha-Java', reason: 'Published Peet’s dark blend with a distinct origin story', href: '/coffee-beans/peets-arabian-mocha-java/', internal: true },
    ],
    faqs: [
      { question: 'Which countries are in Garuda Blend?', answer: 'Peet’s current story names Papua New Guinea and Indonesia, but does not list a permanent farm-level formula or proportions.' },
      { question: 'Why do older Garuda notes mention tropical fruit?', answer: 'An older independent catalog carries different flavor copy. This review uses the current Peet’s teak, tobacco and earth brief as a dated seller statement.' },
      { question: 'Can I brew Garuda as espresso?', answer: 'Peet’s says it is an espresso candidate, but supplies no home shot recipe. Dial the actual whole bean to your basket and machine.' },
      { question: 'Does the current bag show roast date?', answer: 'Peet’s September 2026 FAQ says current bags display Freshest By rather than roast date; check the delivered package.' },
    ],
    sources: [
      source(1, 'Peet’s Garuda Blend product', 'https://www.peets.com/products/garuda-blend', 'Current US whole-bean identity, Papua New Guinea/Indonesia story, process, notes, house scale, press/espresso positioning and displayed price.'),
      source(2, 'Peet’s freshness and packaging FAQ', freshness, 'September 2026 dating and storage policy, relevant to older roast-date advice.'),
      source(3, 'Peet’s brewing and grinding FAQ', brewing, 'General whole-bean, press grind and ratio guidance; not a Garuda extraction test.'),
      source(4, 'Bean Registry Garuda catalog', 'https://thebeanregistry.com/coffee/peets-coffee-garuda-blend/', 'Independent catalog with older conflicting flavor words; not used as current-lot authority.'),
      source(5, 'r/AeroPress Peet’s subscriber discussion', 'https://www.reddit.com/r/AeroPress/comments/1ngt75k/coffee_bean_subscriptions/', 'One self-selected Garuda subscription mention; no controlled tasting or satisfaction rate.', true),
      source(6, 'Personal Garuda review, 2013', 'https://onepartpaint2partscoffee.blogspot.com/2013/12/coffee-review-peets-coffee-garuda-blend.html', 'Historical independent sample, not proof of current blend composition or freshness.'),
      source(7, 'Peet’s House Blend product', 'https://www.peets.com/products/house-blend', 'Current same-roaster dark comparison on the seller’s roast/brightness scale.'),
    ],
  }),
];
