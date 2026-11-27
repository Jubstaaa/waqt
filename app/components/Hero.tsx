'use client'

import { useLocale, useTranslations } from 'next-intl'
import * as React from 'react'
import { FaStar } from 'react-icons/fa'

import { getLocalizedImagePath } from '@/lib/utils'

import AnimatedBackground from './ui/AnimatedBackground'
import AppScreenshot from './ui/AppScreenshot'
import DownloadButtons from './ui/DownloadButtons'
import StatsGrid from './ui/StatsGrid'

export default function Hero() {
    const t = useTranslations('hero')
    const locale = useLocale()

    const stats = [
        {
            label: t('stats.languages.label'),
            value: t('stats.languages.value'),
        },
        { label: t('stats.methods.label'), value: t('stats.methods.value') },
        { label: t('stats.free.label'), value: t('stats.free.value') },
    ]
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
            <AnimatedBackground variant="primary" />

            <div className="container mx-auto px-6 py-20 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="text-center lg:text-left space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-waqt-primary/10 rounded-full text-waqt-primary font-semibold text-sm mb-4">
                                <FaStar className="w-4 h-4" />
                                <span>{t('badge')}</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-foreground leading-tight">
                                {t('title.part1')}{' '}
                                <span className="text-waqt-primary">
                                    {t('title.highlight')}
                                </span>
                                <br />
                                {t('title.part2')}
                            </h1>

                            <p className="text-xl md:text-2xl text-foreground-secondary leading-relaxed max-w-xl mx-auto lg:mx-0">
                                {t('description')}
                            </p>

                            <div>
                                <DownloadButtons
                                    className="pt-4 justify-center lg:justify-start"
                                    layout="simple"
                                    size="medium"
                                    variant="primary"
                                />
                            </div>

                            <StatsGrid
                                className="pt-8 max-w-md mx-auto lg:mx-0 text-center lg:text-left"
                                columns={3}
                                stats={stats}
                                variant="primary"
                            />
                        </div>

                        <div className="relative flex items-center justify-center">
                            <AppScreenshot
                                alt={t('imageAlt')}
                                glowColor="bg-waqt-primary/20"
                                priority
                                src={getLocalizedImagePath(
                                    locale,
                                    'in-app-image-1.webp'
                                )}
                            />

                            <div className="absolute -top-8 -right-8 w-20 h-20 bg-waqt-primary/20 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                                <FaStar className="w-10 h-10 text-waqt-primary" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
