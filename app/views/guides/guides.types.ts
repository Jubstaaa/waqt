import type { Guide } from '@/lib/guides/guides.types'

export interface GuideArticleProps {
    guide: Guide
}

export interface GuidesHeaderProps {
    current?: string
    description?: string
    title: string
}
