import { stories } from './journal';
import { upgradedBlogArticles } from './blog-articles';
import { journalPath, storyPath } from '../lib/journal-routes';

export const editorialStories = stories.filter(story => storyPath(story.id).startsWith('/journal/'));

export const journalEntries = editorialStories.map((story, index) => ({
  id: story.id,
  path: storyPath(story.id),
  title: story.title,
  dek: story.dek,
  category: story.category,
  label: story.category,
  kind: 'feature',
  image: `journal/${story.hero}.webp`,
  imageAlt: story.heroAlt,
  imageWidth: story.heroWidth,
  imageHeight: story.heroHeight,
  minutes: story.minutes,
  number: String(index + 1).padStart(2, '0'),
}));

export const openingEntry = journalEntries.find(entry => entry.id === 'istanbul-coffeehouses')!;

export const migratedGuideEntries = [
  ...stories.map(story => ({ id: story.id, path: storyPath(story.id), title: story.title, dek: story.dek })),
  ...upgradedBlogArticles.map(article => ({ id: article.slug, path: journalPath(article.path), title: article.title, dek: article.description })),
].filter(entry => entry.path.startsWith('/guide/'));
