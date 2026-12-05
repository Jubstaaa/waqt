'use client'

import type { ReactNode } from 'react'

import { useSearchParams } from 'next/navigation'

export default function HideWhenEmbedded({
    children,
}: {
    children: ReactNode
}): ReactNode {
    const searchParams = useSearchParams()
    return searchParams.has('embedded') ? null : children
}
