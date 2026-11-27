export interface Guide extends GuideMeta {
    html: string
}

export interface GuideMeta {
    description: string
    locale: string
    readingMinutes: number
    slug: string
    title: string
}
