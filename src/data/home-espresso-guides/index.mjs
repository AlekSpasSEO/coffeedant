import worthIt from './worth-it.mjs';
import latte from './latte.mjs';
import budget from './budget.mjs';
import grinder from './grinder.mjs';
import types from './types.mjs';
import { brewingGuides } from '../brewing-guides/index.mjs';

export const guides = [worthIt, latte, budget, grinder, types, ...brewingGuides];
export const guideDate = '2026-12-03';

export const readerQuestions = {
  [worthIt.slug]: [
    ['What if a machine would replace only my weekend café drinks?', 'Use the number of drinks you would actually make at home each week. A Saturday coffee with a friend belongs on the café side of the calculation if you would still go.'],
    ['Should I upgrade the machine I already own?', 'Name the part of the last drink you would change. If the frustration was waiting to steam the second pitcher, compare brew-and-steam workflows. If it was a shot running too quickly, try adjusting the grind before replacing the machine.']
  ],
  [latte.slug]: [
    ['Can I make the stovetop version without latte art?', 'Yes. Aim for milk that pours smoothly and mixes with the coffee. A spoonful of stiff foam can sit above the drink while the coffee underneath stays thin. Stirring or swirling the warm milk before pouring helps you see its texture.'],
    ['How do I make a smaller latte without weakening the coffee?', 'Pull your usual espresso or brew the moka pot at its intended fill, then use a smaller cup and pour in less milk. Taste before adding more. You can use part of the brewed coffee for another serving.']
  ],
  [budget.slug]: [
    ['How should I compare a bundle with a machine-only offer?', 'List each item you would actually need to buy separately. Give accessories you already own a value of zero in that comparison, then compare delivered totals and the terms for the exact machine.'],
    ['What if the machine fits the budget but the grinder does not?', 'Check the basket included with the machine. If the maker supports pre-ground coffee in a pressurized basket, that gives you one way to start. For a traditional basket, put the grinder back into the total before deciding.']
  ],
  [grinder.slug]: [
    ['Can a café grind beans for my machine?', 'Bring the basket type and describe the brewer. Buy a small amount first. If the shot runs too fast with your usual dose, coffee that is already ground gives you fewer ways to correct the next shot.'],
    ['Does every machine with a built-in grinder make the drink automatically?', 'No. On some machines you still move the portafilter, tamp and steam the milk. Follow the grounds from hopper to cup in the manual to see which steps the machine handles.']
  ],
  [types.slug]: [
    ['Does an automatic shot button also steam my milk?', 'Check the milk system separately. A button can stop the espresso at a programmed volume while a steam wand still leaves the milk entirely up to you.'],
    ['Which machine type makes sense when one person drinks decaf?', 'Look for a workable way to switch beans. A separate single-dose grinder, a supported bypass for ground coffee, or individually selected capsules each changes the work between cups. Check the particular model before counting on any of these.']
  ]
};
