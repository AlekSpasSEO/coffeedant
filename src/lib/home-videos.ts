import { beanReviews } from '../data/bean-reviews';
import { modernReviews } from '../data/review-registry';
import { bambinoReview } from '../data/reviews';
import { getProductVideos, getVideoWatchPath } from './product-videos';

export type ShelfVideo = {
  id: string;
  title: string;
  credit: string;
  time: string;
  path: string;
  topics: string;
  disclosure: string;
};

const products = [
  ...[bambinoReview, ...modernReviews].map(r => ({ slug: r.slug, name: r.brand + ' ' + r.model })),
  ...beanReviews.map(r => ({ slug: r.slug, name: r.roaster + ' ' + r.coffee })),
];
const videos = new Map<string, ShelfVideo>();
for (const product of products) {
  const topics = product.name + ' ' + product.slug.replace(/[-/]+/g, ' ').trim();
  for (const video of getProductVideos(product.slug)) {
    const previous = videos.get(video.id);
    if (previous) {
      previous.topics += ' ' + topics;
      continue;
    }
    const duration = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(video.duration);
    const seconds = duration ? Number(duration[1] || 0) * 3600 + Number(duration[2] || 0) * 60 + Number(duration[3] || 0) : 0;
    const parts = seconds >= 3600 ? [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60] : [Math.floor(seconds / 60), seconds % 60];
    videos.set(video.id, {
      id: video.id, title: video.title, topics, disclosure: video.disclosure ?? '',
      time: seconds ? parts.map((part, i) => String(part).padStart(i ? 2 : 1, '0')).join(':') : '',
      credit: video.creator + (video.sourceType === 'retailer' ? ' · Retailer' : ''),
      path: getVideoWatchPath(product.slug, video),
    });
  }
}

// Start with five different channels and workflows. If a selection leaves the
// reviewed library, fill its place with another playable catalog entry.
const featuredOrder = ['2aIJAY3SJuU', 'd5niedTxpY4', 'i4hZ5aXYilY', 'FvyJI00Kryw', 'lVuyLaypVAc'];
export const shelfVideos = [...videos.values()];
export const featuredVideos = [...new Set([...featuredOrder, ...videos.keys()])]
  .map(id => videos.get(id)).filter((v): v is ShelfVideo => Boolean(v)).slice(0, 5);
