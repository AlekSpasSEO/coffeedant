import press from './french-press.mjs';
import cold from './cold-brew.mjs';
import iced from './iced-coffee.mjs';
import care from './clean-drip-maker.mjs';
import pour from './pour-over.mjs';
import photos from './photos.mjs';

export const brewingGuides = [press, cold, iced, care, pour].map(guide => ({
  ...guide,
  published: '2026-12-04',
  brewingMethod: true,
  image: photos[guide.photo]
}));
