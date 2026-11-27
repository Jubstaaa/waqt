'use client'

import type { IconType } from 'react-icons'

import { useTranslations } from 'next-intl'
import * as React from 'react'
import {
    FaBell,
    FaBook,
    FaCalendarAlt,
    FaChartBar,
    FaMapMarkerAlt,
    FaMoon,
} from 'react-icons/fa'

import IconBadge from './ui/IconBadge'
import SectionHeader from './ui/SectionHeader'

interface AdditionalFeature {
    color: string
    description: string
    icon: IconType
    title: string
}

export default function AdditionalFeatures() {
    const ref = React.useRef(null)
    const t = useTranslations('additionalFeatures')

    const additionalFeatures: AdditionalFeature[] = [
        {
            color: 'from-gradient-green-from to-gradient-green-to',
            description: t('items.quran.description'),
            icon: FaBook,
            title: t('items.quran.title'),
        },
        {
            color: 'from-gradient-yellow-from to-gradient-yellow-to',
            description: t('items.calendar.description'),
            icon: FaCalendarAlt,
            title: t('items.calendar.title'),
        },
        {
            color: 'from-gradient-teal-from to-gradient-teal-to',
            description: t('items.mosques.description'),
            icon: FaMapMarkerAlt,
            title: t('items.mosques.title'),
        },
        {
            color: 'from-gradient-orange-from to-gradient-orange-to',
            description: t('items.notifications.description'),
            icon: FaBell,
            title: t('items.notifications.title'),
        },
        {
            color: 'from-gradient-blue-from to-gradient-blue-to',
            description: t('items.tracker.description'),
            icon: FaChartBar,
            title: t('items.tracker.title'),
        },
        {
            color: 'from-gradient-purple-from to-gradient-purple-to',
            description: t('items.ramadan.description'),
            icon: FaMoon,
            title: t('items.ramadan.title'),
        },
    ]

    return (
        <section className="relative py-32 bg-background" ref={ref}>
            <div className="container mx-auto px-6">
                <SectionHeader
                    description={t('description')}
                    title={
                        <>
                            {t('titlePart1')}{' '}
                            <span className="text-waqt-primary">
                                {t('titleHighlight')}
                            </span>
                        </>
                    }
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {additionalFeatures.map((feature, index) => (
                        <div
                            className="relative bg-surface rounded-3xl p-8 border border-border overflow-hidden"
                            key={index}>
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0`}
                            />

                            <div
                                className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color}`}
                            />

                            <div className="relative z-10">
                                <IconBadge
                                    className="mb-6"
                                    gradientColor={feature.color}
                                    icon={feature.icon}
                                    size="medium"
                                />

                                <h3 className="text-2xl font-black text-foreground mb-3">
                                    {feature.title}
                                </h3>

                                <p className="text-foreground-secondary leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>

                            <div className="absolute inset-0 rounded-3xl shadow-none" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
