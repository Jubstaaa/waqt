'use client'

import { cn } from '@/lib/utils'

interface AnimatedBackgroundProps {
    className?: string
    variant?: 'primary' | 'white'
}

export default function AnimatedBackground({
    className,
    variant = 'primary',
}: AnimatedBackgroundProps) {
    const colors =
        variant === 'primary'
            ? {
                  blob1: 'bg-waqt-primary/10',
                  blob2: 'bg-qibla-primary/10',
              }
            : {
                  blob1: 'bg-white/10',
                  blob2: 'bg-white/10',
              }

    return (
        <div className={cn('absolute inset-0 overflow-hidden', className)}>
            <div
                className={cn(
                    'absolute rounded-full blur-3xl',
                    variant === 'primary'
                        ? 'top-0 right-0 w-[600px] h-[600px]'
                        : 'top-1/4 left-1/4 w-96 h-96',
                    colors.blob1
                )}
            />
            <div
                className={cn(
                    'absolute rounded-full blur-3xl',
                    variant === 'primary'
                        ? 'bottom-0 left-0 w-[500px] h-[500px]'
                        : 'bottom-1/4 right-1/4 w-96 h-96',
                    colors.blob2
                )}
            />
        </div>
    )
}
