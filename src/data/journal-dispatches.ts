export interface JournalDispatch {
  id: string;
  rank: number;
  date: string;
  title: string;
  dek: string;
  category: string;
  standfirst: string;
  photo: {
    src: string; alt: string; width: number; height: number;
    caption: string; credit: string; source: string; license: string; licenseUrl: string;
  };
  sections: { title: string; paragraphs: string[]; evidence: number[] }[];
  sources: { title: string; url: string; note: string }[];
  related: { title: string; path: string }[];
}

const files = import.meta.glob<JournalDispatch>('./journal-dispatches/*.json', { eager: true, import: 'default' });
export const dispatches = Object.values(files).sort((a, b) => b.date.localeCompare(a.date) || a.rank - b.rank);
export const readingMinutes = (story: JournalDispatch) => Math.ceil(
  [story.standfirst, ...story.sections.flatMap(section => section.paragraphs)].join(' ').split(/\s+/).length / 210,
);
