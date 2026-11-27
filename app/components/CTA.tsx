'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import * as React from 'react'

import { CDN_BASE_URL } from '@/lib/utils'

import AnimatedBackground from './ui/AnimatedBackground'
import DownloadButtons from './ui/DownloadButtons'
import StatsGrid from './ui/StatsGrid'

export default function CTA() {
    const t = useTranslations('cta')

    const stats = [
        {
            label: t('stats.languages.label'),
            value: t('stats.languages.value'),
        },
        { label: t('stats.free.label'), value: t('stats.free.value') },
        { label: t('stats.offline.label'), value: t('stats.offline.value') },
    ]

    return (
        <section className="relative py-32 bg-gradient-to-br from-waqt-primary via-gradient-emerald-from to-gradient-teal-to overflow-hidden">
            <AnimatedBackground variant="white" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    <div className="inline-flex items-center justify-center w-32 h-32 bg-white rounded-3xl shadow-2xl mb-8 p-6">
                        <Image
                            alt="WAQT"
                            className="w-full h-full object-contain"
                            height={96}
                            src={`${CDN_BASE_URL}/logo.png`}
                            width={96}
                        />
                    </div>

                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                        {t('title')}
                    </h2>

                    <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
                        {t('description')}
                    </p>

                    <div>
                        <DownloadButtons
                            className="mb-12"
                            layout="detailed"
                            size="large"
                            variant="white"
                        />
                    </div>

                    <StatsGrid columns={3} stats={stats} variant="white" />
                </div>
            </div>
        </section>
    )
}
