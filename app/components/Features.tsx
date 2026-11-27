'use client'

import type { IconType } from 'react-icons'

import { useLocale, useTranslations } from 'next-intl'
import * as React from 'react'
import {
    FaBook,
    FaChartBar,
    FaCheckCircle,
    FaClock,
    FaCompass,
    FaShareAlt,
} from 'react-icons/fa'

import { getLocalizedImagePath } from '@/lib/utils'

import AppScreenshot from './ui/AppScreenshot'
import IconBadge from './ui/IconBadge'
import SectionHeader from './ui/SectionHeader'

interface Feature {
    color: string
    description: string
    highlights: string[]
    icon: IconType
    id: number
    image: string
    title: string
}

interface FeatureCardProps {
    feature: Feature
    index: number
}

export default function Features() {
    const ref = React.useRef(null)
    const t = useTranslations('features')
    const locale = useLocale()

    const features: Feature[] = [
        {
            color: 'from-gradient-emerald-from to-gradient-emerald-to',
            description: t('items.prayerTimes.description'),
            highlights: [
                t('items.prayerTimes.highlights.0'),
                t('items.prayerTimes.highlights.1'),
                t('items.prayerTimes.highlights.2'),
                t('items.prayerTimes.highlights.3'),
            ],
            icon: FaClock,
            id: 1,
            image: getLocalizedImagePath(locale, 'in-app-image-2.webp'),
            title: t('items.prayerTimes.title'),
        },
        {
            color: 'from-gradient-blue-from to-gradient-blue-to',
            description: t('items.qibla.description'),
            highlights: [
                t('items.qibla.highlights.0'),
                t('items.qibla.highlights.1'),
                t('items.qibla.highlights.2'),
                t('items.qibla.highlights.3'),
            ],
            icon: FaCompass,
            id: 2,
            image: getLocalizedImagePath(locale, 'in-app-image-3.webp'),
            title: t('items.qibla.title'),
        },
        {
            color: 'from-gradient-purple-from to-gradient-purple-to',
            description: t('items.quran.description'),
            highlights: [
                t('items.quran.highlights.0'),
                t('items.quran.highlights.1'),
                t('items.quran.highlights.2'),
                t('items.quran.highlights.3'),
            ],
            icon: FaBook,
            id: 3,
            image: getLocalizedImagePath(locale, 'in-app-image-4.webp'),
            title: t('items.quran.title'),
        },
        {
            color: 'from-gradient-orange-from to-gradient-orange-to',
            description: t('items.tracker.description'),
            highlights: [
                t('items.tracker.highlights.0'),
                t('items.tracker.highlights.1'),
                t('items.tracker.highlights.2'),
                t('items.tracker.highlights.3'),
            ],
            icon: FaChartBar,
            id: 4,
            image: getLocalizedImagePath(locale, 'in-app-image-5.webp'),
            title: t('items.tracker.title'),
        },
        {
            color: 'from-gradient-indigo-from to-gradient-indigo-to',
            description: t('items.share.description'),
            highlights: [
                t('items.share.highlights.0'),
                t('items.share.highlights.1'),
                t('items.share.highlights.2'),
                t('items.share.highlights.3'),
            ],
            icon: FaShareAlt,
            id: 5,
            image: getLocalizedImagePath(locale, 'in-app-image-6.webp'),
            title: t('items.share.title'),
        },
    ]

    return (
        <section className="relative py-32 bg-background" ref={ref}>
            <SectionHeader description={t('description')} title={t('title')} />

            <div className="container mx-auto px-6">
                {features.map((feature, index) => (
                    <FeatureCard
                        feature={feature}
                        index={index}
                        key={feature.id}
                    />
                ))}
            </div>
        </section>
    )
}

function FeatureCard({ feature, index }: FeatureCardProps) {
    const ref = React.useRef(null)
    const isEven = index % 2 === 1

    return (
        <div
            className={`grid lg:grid-cols-2 gap-12 items-center mb-32 ${
                isEven ? 'lg:flex-row-reverse' : ''
            }`}
            ref={ref}>
            <div className={`${isEven ? 'lg:order-2' : ''} space-y-6`}>
                <IconBadge
                    gradientColor={feature.color}
                    icon={feature.icon}
                    size="medium"
                />

                <h3 className="text-4xl md:text-5xl font-black text-foreground">
                    {feature.title}
                </h3>

                <p className="text-lg md:text-xl text-foreground-secondary leading-relaxed">
                    {feature.description}
                </p>

                <ul className="grid sm:grid-cols-2 gap-4">
                    {feature.highlights.map((highlight, idx) => (
                        <li
                            className="flex items-center gap-3 text-foreground"
                            key={idx}>
                            <FaCheckCircle className="w-6 h-6 text-waqt-primary shrink-0" />
                            <span className="font-semibold">{highlight}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className={isEven ? 'lg:order-1' : ''}>
                <AppScreenshot
                    alt={feature.title}
                    glowColor={`bg-gradient-to-br ${feature.color} opacity-20`}
                    src={feature.image}
                />
            </div>
        </div>
    )
}
