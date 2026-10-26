import type { Guide } from "@/lib/guides/guides.types";

export interface GuidesHeaderProps {
  title: string;
  description?: string;
  current?: string;
}

export interface GuideArticleProps {
  guide: Guide;
}
