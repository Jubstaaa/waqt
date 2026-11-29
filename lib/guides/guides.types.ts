export interface Guide extends GuideMeta {
    html: string
}

export interface GuideArticleProps {
    guide: Guide
}

export interface GuideMeta {
    description: string
    locale: string
    readingMinutes: number
    slug: string
    title: string
}

export interface GuidesHeaderProps {
    current?: string
    description?: string
    title: string
}
