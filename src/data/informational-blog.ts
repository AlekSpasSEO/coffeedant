import type { MarkdownInstance } from 'astro';
import media from './journal-existing-media.json';
import blogPhotos from './informational-blog-photos.json';

type BlogFrontmatter = {
  title: string;
  description: string;
  category: string;
  published: string;
  photo: string;
  caption: string;
  order: number;
};

const articles = import.meta.glob<MarkdownInstance<BlogFrontmatter>>('./informational-blog/*.md', { eager: true });
type Photo = typeof blogPhotos[number];
const photos: Photo[] = [...blogPhotos, ...Object.values(media).flatMap(entry => entry.images as Photo[])];

export const blogArticles = Object.entries(articles).map(([file, article]) => {
  const slug = file.split('/').pop()!.replace(/\.md$/, '');
  const photo = photos.find(image => image.src === article.frontmatter.photo);
  if (!photo) throw new Error(`Missing Blog image credit for ${slug}`);
  return { ...article.frontmatter, Content: article.Content, slug, path: `/blog/${slug}/`, photo };
}).sort((a, b) => a.order - b.order);
