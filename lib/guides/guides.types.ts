export interface GuideMeta {
  slug: string;
  locale: string;
  title: string;
  description: string;
  readingMinutes: number;
}

export interface Guide extends GuideMeta {
  html: string;
}
