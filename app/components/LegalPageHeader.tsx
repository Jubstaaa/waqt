'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { FaArrowLeft } from 'react-icons/fa'

import { Link } from '@/i18n/navigation'
import { CDN_BASE_URL } from '@/lib/utils'

interface LegalPageHeaderProps {
    namespace: 'privacy' | 'support' | 'terms'
    title: string
}

export default function LegalPageHeader({
    namespace,
    title,
}: LegalPageHeaderProps) {
    const t = useTranslations(namespace)
    const searchParams = useSearchParams()

    const isEmbedded = searchParams.has('embedded')

    return (
        <div className="bg-background py-8 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto">
                    {!isEmbedded && (
                        <Link
                            className="inline-flex items-center gap-2 text-foreground-secondary hover:text-waqt-primary transition-colors mb-6 md:mb-8 group"
                            href="/">
                            <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span>{t('backToHome')}</span>
                        </Link>
                    )}
                    <div className="flex items-center gap-3 md:gap-4 mb-4">
                        <div className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-surface rounded-2xl md:rounded-3xl flex items-center justify-center p-2 md:p-3 shadow-xl">
                            <Image
                                alt="WAQT Logo"
                                className="w-full h-full object-contain"
                                height={64}
                                src={`${CDN_BASE_URL}/logo.png`}
                                width={64}
                            />
                        </div>
                        <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-foreground">
                            {title}
                        </h1>
                    </div>
                </div>
            </div>
        </div>
    )
}
