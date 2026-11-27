'use client'

import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface SectionHeaderProps {
    centered?: boolean
    className?: string
    description?: string
    title: ReactNode | string
}

export default function SectionHeader({
    centered = true,
    className,
    description,
    title,
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                'container mx-auto px-6 mb-16 md:mb-20',
                centered && 'text-center',
                className
            )}>
            <h2 className="text-5xl md:text-6xl font-black text-foreground mb-6">
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        'text-xl md:text-2xl text-foreground-secondary',
                        centered && 'max-w-3xl mx-auto'
                    )}>
                    {description}
                </p>
            )}
        </div>
    )
}
