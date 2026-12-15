import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const references = [
  ['silvia-toms', 'Peter Wolinski’s V6 test for Tom’s Guide', 'https://www.tomsguide.com/home/coffee-makers/rancilio-silvia-v6-review', 'He kept dose, grinder setting and beans constant while working through the heating cycle.'],
  ['silvia-chronicler', 'Asser Christensen on espresso and steam on the V6 E', 'https://coffeechronicler.com/rancilio-silvia-review/', 'His warm-up and switch to steam describe a European machine.'],
  ['silvia-owner', 'V6 owner discussion of the orange light', 'https://www.reddit.com/r/ranciliosilvia/comments/1wpv8tt/temperature_surfing_on_the_new_silvia_e_v6_30_sec/', 'nicmaxii compares two clock readings. BABOON2828 describes a different routine. Neither measures temperature at the coffee.'],
  ['silvia-go', 'Profitec GO single boiler and PID controls', 'https://www.profitec-espresso.com/media/pages/produkte/go/45a5339242-1718192873/profitec_produktkarte_go_satiniert-en.pdf', 'A factory temperature setting on one boiler.'],
  ['silvia-prox', 'Rancilio Silvia Pro X brewing and steam controls', 'https://www.ranciliogroup.com/rancilio/silvia-pro-x/', 'Independent boilers allow the two jobs to overlap.'],
  ['silvia-bambino', 'Breville US Bambino Plus BES500', 'https://www.breville.com/en-us/product/bes500', 'Quick heating and automatic milk texturing.'],
].map(([id, label, href, note]) => ({ id, label, href, note }));

const sections = [
  ['espresso', 'What the orange light actually tells you', `
    <p>The <a href="#silvia-manual">US manual</a> calls it the boiler heating light. When it goes out, the heating element has switched off. The brass group and the heavy 58 mm portafilter take time to warm through. If you switch on a cold Silvia, see the first light go out and snap in a cold handle, you’ve changed the conditions for the next shot before you even touch the grinder.</p>
    <p><a href="#silvia-toms">Peter Wolinski at Tom’s Guide</a> kept the same coffee, the same setting on a Eureka Mignon Specialita and an 18 g dose. His V6 still produced noticeably different shots. Once he learned the heating cycle he liked the espresso enough to skip his usual milk. He allowed 30 to 45 minutes for a routine that included managing the temperature.</p>
    <p><a href="#silvia-chronicler">Asser Christensen</a> put warm-up at 15 minutes or more on his V6 E. Those clocks stop at different points. Warming the hardware is only part of Wolinski’s routine. I’d leave the empty portafilter in the group while I eat breakfast, then give myself time to weigh, grind and brew.</p>
    <h3>Should you wait 30 seconds or 50?</h3>
    <p>Both numbers can describe the same shot. In the <a href="#silvia-owner">routine V6 owner nicmaxii asked about</a>, the timer starts when the light goes out. A short flush begins at 30 seconds and brewing starts at 50. Another owner, BABOON2828, starts the shot within seconds of the light going out after a different flush. Neither gives you a measured temperature at the coffee.</p>
    <p>That’s temperature surfing. Pick one point in the cycle on a warmed machine and repeat it. Weigh the coffee in and the espresso out. If the next shot runs fast and tastes sharp, adjust the grind first. Changing the grind and the wait together makes it hard to tell which one helped.</p>`],
  ['milk', 'A strong steam wand with a wait before the first pitcher', `
    <p>Christensen found the V6 E wand more forceful than the one on his Breville Dual Boiler. He also waited about 90 seconds to reach steam temperature after brewing. That’s a useful distinction if a seller shows you a beautifully textured pitcher in a short clip. Ask to see the time between the pour and the first hiss.</p>
    <p>For two flat whites, pull the espressos together and steam once. Your first cup waits on the counter. After milk, wipe and purge the wand and follow <a href="#silvia-workflow">Rancilio’s refill sequence</a> before going back to espresso. The same small boiler has to cool again. I’d be quite happy doing this on Sunday. At 7 a.m. with two people taking turns at the machine, I’d want the second boiler.</p>`],
  ['setup', 'Check which Silvia is in the box', `
    <p>The US stainless listing here identifies the machine as the Silvia M V6. Look for the stock switches and confirm the voltage on the seller’s label. The European V6 E that Christensen reviewed shuts down after 30 minutes of inactivity. Check your version before planning a long warm-up. A dealer-installed PID adds a temperature display and changes the routine described here.</p>
    <p>Rancilio’s <a href="#silvia-spec">North American sheet</a> lists 8 g and 16 g baskets. I’d start with the dose marked on the basket in front of me. Wolinski kept 18 g constant to compare his own shots. That’s a good reason to be consistent with your dose, even if yours is smaller.</p>
    <p>The body measures 9.2 inches wide, 11.4 deep and 13.4 high. Let the handle stick out past your paper footprint, leave room to remove the tray and check whether you can reach the 2 L reservoir from above. Set the <a href="${base}/grinder/best-compact-electric-espresso-grinders/">grinder</a> beside that outline before claiming the last foot of counter.</p>`],
  ['ownership', 'What I’d check on a secondhand V6', `
    <p>Pull the tray out and look underneath for rust or signs of a leak. Ask what water went into the tank and how the owner cleaned the group. Rancilio’s <a href="#silvia-cleaning">weekly cleaning demonstration</a> shows what that job involves. Make sure the seller can show a cold start and a milk drink as well as an espresso.</p>
    <p>For a modified machine, get the installer’s name and the invoice. Check service coverage with <a href="#rancilio-support">Rancilio support</a> and use the model and serial number to match <a href="#rancilio-parts">parts</a>. An unknown installation would make me value that extra display very differently.</p>`],
  ['comparisons', 'What would you like to stop doing?', `
    <ul>
      <li><strong>Timing the light.</strong> The <a href="${base}/espresso-machine/profitec-go/">Profitec GO</a> has a <a href="#silvia-go">factory PID</a> to set brew temperature. It still has to switch to steam.</li>
      <li><strong>Waiting for steam.</strong> Choose the <a href="${base}/espresso-machine/rancilio-silvia-pro-x/">Silvia Pro X</a> for its <a href="#silvia-prox">separate steam boiler</a>. You can texture milk while the shot runs.</li>
      <li><strong>Getting the pitcher angle right.</strong> The <a href="${base}/espresso-machine/breville-bambino/">Breville Bambino Plus</a> offers <a href="#silvia-bambino">automatic texturing</a> and a much faster start.</li>
    </ul>
    <p>If the pleasure is getting a little more sweetness out of yesterday’s beans, I’d keep the stock Silvia and spend the difference on a grinder I can adjust in smaller steps.</p>`],
].map(([id, title, html]) => ({ id, title, html, eyebrow: '' }));

const citations: Record<ReviewDimensionId, string[]> = {
  espresso: ['silvia-manual', 'silvia-toms', 'silvia-owner'],
  milk: ['silvia-workflow', 'silvia-chronicler', 'silvia-manual'],
  workflow: ['silvia-owner', 'silvia-toms', 'silvia-spec'],
  build: ['silvia-official', 'rancilio-support', 'rancilio-parts'],
  features: ['silvia-spec', 'silvia-go', 'silvia-prox'],
  value: ['silvia-bambino', 'silvia-go', 'silvia-chronicler'],
};

export const applySilvia11 = (review: Review): Review => {
  if (review.slug !== '/espresso-machine/rancilio-silvia/') return review;
  return {
    ...review,
    title: 'Rancilio Silvia V6 Review – Is It Ready When the Orange Light Goes Out?',
    description: 'See why a cold Silvia needs more time, what 30 and 50 seconds mean to V6 owners and which model saves you the wait between espresso and steam.',
    updated: '2026-12-15',
    author: { ...review.author, note: 'I compared the US manual with two V6 tests and the timing routines owners use for a stock thermostat.' },
    verdictLabel: 'A good fit for a leisurely first espresso',
    verdict: 'I’d let the Silvia warm up past that first click. The orange light tells you what the boiler is doing. It can’t tell you how much heat a cold portafilter will take from your first espresso. I’d buy the stock V6 if I had time for breakfast while it warms. If you want to pick a temperature and get the same start tomorrow, I’d buy the Profitec GO.',
    assessment: 'The V6 rewards a repeatable morning routine. Espresso drinkers get more from it than two people alternating between milk and coffee.',
    price: { ...review.price, checked: 'December 15, 2026' },
    bestFor: ['Straight espresso after a patient warm-up', 'The occasional pair of flat whites'],
    avoidIf: ['You want a temperature display out of the box', 'Several people brew and steam in turn'],
    alternatives: review.alternatives.map(a => a.href === '/espresso-machine/breville-bambino/' ? { ...a, name: 'Breville Bambino Plus', reason: 'Automatic milk texture and faster start.' } : a),
    evaluation: { ...review.evaluation, dimensions: review.evaluation.dimensions.map(d => ({ ...d, sourceIds: citations[d.id] })) },
    article: {
      ...review.article, sections,
      sources: [...review.article.sources, ...references],
      methodology: '<p>Coffeedant did not bench-test the V6. We used Rancilio’s North American instructions and specifications for the US machine. We compared Peter Wolinski’s shots with Asser Christensen’s V6 E experience and checked how owners time their flushes. The two writers measured different parts of the morning routine. <a href="' + base + '/testing/">How we review coffee gear</a>.</p>',
      finalVerdict: ['For this routine, choose the unmodified Silvia M V6. Check the voltage, baskets and service terms with the seller. Ask who covers labor and return shipping if the machine needs attention.'],
    },
  };
};
