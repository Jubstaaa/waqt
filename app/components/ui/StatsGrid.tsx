'use client'

import { cn } from '@/lib/utils'

interface Stat {
    label: string
    value: string
}

interface StatsGridProps {
    className?: string
    columns?: 2 | 3 | 4
    stats: Stat[]
    variant?: 'primary' | 'white'
}

export default function StatsGrid({
    className,
    columns = 3,
    stats,
    variant = 'primary',
}: StatsGridProps) {
    const gridCols = {
        2: 'grid-cols-2',
        3: 'grid-cols-3',
        4: 'grid-cols-2 md:grid-cols-4',
    }

    const textColor =
        variant === 'white'
            ? { label: 'text-white/80', value: 'text-white' }
            : { label: 'text-foreground-secondary', value: 'text-waqt-primary' }

    return (
        <div
            className={cn(
                'grid gap-6 md:gap-8',
                gridCols[columns],
                variant === 'white' && 'pt-12 border-t border-white/20',
                className
            )}>
            {stats.map((stat, idx) => (
                <div className="text-center" key={idx}>
                    <div
                        className={cn(
                            'text-3xl md:text-4xl font-black mb-2',
                            textColor.value
                        )}>
                        {stat.value}
                    </div>
                    <div className={cn('text-sm font-medium', textColor.label)}>
                        {stat.label}
                    </div>
                </div>
            ))}
        </div>
    )
}
