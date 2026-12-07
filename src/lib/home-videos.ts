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
function buildVideoShelf(reviews: typeof products, featuredIds: string[]) {
  const videos = new Map<string, ShelfVideo>();
  for (const product of reviews) {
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

  // Substitute another reviewed video if a featured selection leaves this collection.
  const featured = [...new Set([...featuredIds, ...videos.keys()])]
    .map(id => videos.get(id)).filter((v): v is ShelfVideo => Boolean(v)).slice(0, 5);
  return { library: [...videos.values()], featured };
}

export function getBrandVideoShelf(reviews: Array<{path: string; name: string}>) {
  const lineup = reviews.map(review => ({slug: review.path, name: review.name}));
  const firstClips = lineup.flatMap(product => getProductVideos(product.slug).slice(0, 1).map(video => video.id));
  return buildVideoShelf(lineup, firstClips);
}

export const coffeeVideoShelf = buildVideoShelf(products, [
  '2aIJAY3SJuU', 'd5niedTxpY4', 'i4hZ5aXYilY', 'FvyJI00Kryw', 'lVuyLaypVAc',
]);

export const grinderVideoShelf = buildVideoShelf(products.filter(product => product.slug.startsWith('/grinder/')), [
  'FvyJI00Kryw', 'S6exSDpF_Ek', '07Qb6utpNWs', 'dmOMxxuVi3Y', '7fCwdLlvXJ4',
]);

export const beanVideoShelf = buildVideoShelf(products.filter(product => product.slug.startsWith('/coffee-beans/')), [
  'lVuyLaypVAc', 'OO-RUs105iY', '2NcHzTODUZs', 'yIohdgeNRLE', 'pNi8yrco0cY',
]);
