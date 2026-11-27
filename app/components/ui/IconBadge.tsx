'use client'

import type { IconType } from 'react-icons'

import { cn } from '@/lib/utils'

interface IconBadgeProps {
    className?: string
    gradientColor: string
    icon: IconType
    size?: 'large' | 'medium' | 'small'
}

export default function IconBadge({
    className,
    gradientColor,
    icon: Icon,
    size = 'medium',
}: IconBadgeProps) {
    const sizes = {
        large: { container: 'w-20 h-20', icon: 'w-10 h-10' },
        medium: { container: 'w-16 h-16', icon: 'w-8 h-8' },
        small: { container: 'w-12 h-12', icon: 'w-6 h-6' },
    }

    return (
        <div
            className={cn(
                'inline-flex items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg',
                gradientColor,
                sizes[size].container,
                className
            )}>
            <Icon className={sizes[size].icon} />
        </div>
    )
}
