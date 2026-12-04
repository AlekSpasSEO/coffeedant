import { stories } from './journal';
import { dispatches, readingMinutes } from './journal-dispatches';
import { upgradedBlogArticles } from './blog-articles';
import { journalPath, storyPath } from '../lib/journal-routes';

export const editorialStories = stories.filter(story => storyPath(story.id).startsWith('/journal/'));

const archiveEntries = editorialStories.map((story, index) => ({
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

export const journalEntries = [
  ...dispatches.map((story, index) => ({
    id: story.id, path: storyPath(story.id), title: story.title, dek: story.dek,
    category: story.category, label: story.category, kind: 'feature', image: story.photo.src,
    imageAlt: story.photo.alt, imageWidth: story.photo.width, imageHeight: story.photo.height,
    minutes: readingMinutes(story), number: String(archiveEntries.length + index + 1).padStart(2, '0'),
  })),
  ...archiveEntries,
];

export const openingEntry = journalEntries.find(entry => entry.id === 'istanbul-coffeehouses')!;

export const migratedGuideEntries = [
  ...stories.map(story => ({ id: story.id, path: storyPath(story.id), title: story.title, dek: story.dek })),
  ...upgradedBlogArticles.map(article => ({ id: article.slug, path: journalPath(article.path), title: article.title, dek: article.description })),
].filter(entry => entry.path.startsWith('/guide/'));
