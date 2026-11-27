'use client'

import { useTranslations } from 'next-intl'
import * as React from 'react'
import { SiAppgallery, SiAppstore, SiGoogleplay } from 'react-icons/si'

import { cn } from '@/lib/utils'

interface DownloadButtonsProps {
    className?: string
    layout?: 'detailed' | 'simple'
    size?: 'large' | 'medium'
    variant?: 'primary' | 'white'
}

export default function DownloadButtons({
    className,
    layout = 'simple',
    size = 'large',
    variant = 'primary',
}: DownloadButtonsProps) {
    const t = useTranslations('downloadButtons')

    const baseStyles =
        'group relative inline-flex items-center justify-center gap-3 font-bold rounded-[30px] shadow-xl transition-all duration-300'

    const variantStyles = {
        primary:
            'bg-waqt-primary hover:bg-waqt-green-accent text-neutral-900 hover:shadow-2xl',
        white: 'bg-white hover:bg-neutral-50 text-neutral-900 shadow-2xl',
    }

    const sizeStyles = {
        large: 'px-10 py-5 text-xl',
        medium: 'px-6 py-4 text-lg',
    }

    const iconSize = size === 'large' ? 'w-7 h-7' : 'w-6 h-6'

    const handleClick = React.useCallback((url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer')
    }, [])

    const buttons = [
        {
            icon: SiAppstore,
            label: t('appStore.label'),
            subLabel: t('appStore.subLabel'),
            url: 'https://apps.apple.com/app/id6757314710?action=write-review',
        },
        {
            icon: SiGoogleplay,
            label: t('googlePlay.label'),
            subLabel: t('googlePlay.subLabel'),
            url: 'https://play.google.com/store/apps/details?id=com.haccoo.waqt',
        },
        {
            icon: SiAppgallery,
            label: t('huawei.label'),
            subLabel: t('huawei.subLabel'),
            url: 'https://appgallery.huawei.com/app/C116579151',
        },
    ]

    return (
        <div
            className={cn(
                'flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center',
                className
            )}>
            {buttons.map((button, index) => (
                <button
                    className={cn(
                        baseStyles,
                        variantStyles[variant],
                        sizeStyles[size]
                    )}
                    key={index}
                    onClick={() => {
                        handleClick(button.url)
                    }}>
                    <button.icon className={iconSize} />
                    {layout === 'detailed' ? (
                        <div className="text-left">
                            <div className="text-xs opacity-70">
                                {button.subLabel}
                            </div>
                            <div
                                className={cn(
                                    size === 'large' ? 'text-lg' : 'text-base',
                                    'font-black'
                                )}>
                                {button.label}
                            </div>
                        </div>
                    ) : (
                        <span>{button.label}</span>
                    )}
                </button>
            ))}
        </div>
    )
}
