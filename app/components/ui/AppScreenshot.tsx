'use client'

import Image from 'next/image'

import { cn } from '@/lib/utils'

interface AppScreenshotProps {
    alt: string
    className?: string
    glowColor?: string
    priority?: boolean
    src: string
}

const IMAGE_SIZES = '(max-width: 640px) 320px, (max-width: 768px) 384px, 448px'

export default function AppScreenshot({
    alt,
    className,
    glowColor = 'bg-waqt-primary/20',
    priority = false,
    src,
}: AppScreenshotProps) {
    return (
        <div
            className={cn(
                'relative w-full max-w-sm md:max-w-md mx-auto',
                className
            )}>
            <div
                className={cn(
                    'absolute inset-0 rounded-[40px] blur-3xl',
                    glowColor
                )}
            />

            <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
                <div className="relative aspect-[9/19.5]">
                    <Image
                        alt={alt}
                        className="object-cover"
                        fetchPriority={priority ? 'high' : 'auto'}
                        fill
                        priority={priority}
                        quality={80}
                        sizes={IMAGE_SIZES}
                        src={src}
                    />
                </div>
            </div>
        </div>
    )
}
