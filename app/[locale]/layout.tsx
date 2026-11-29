import type { Metadata } from 'next'

import { NextIntlClientProvider } from 'next-intl'
import { hasLocale } from 'next-intl'
import {
    getMessages,
    getTranslations,
    setRequestLocale,
} from 'next-intl/server'
import { Nunito } from 'next/font/google'
import { notFound } from 'next/navigation'
import * as React from 'react'

import { getDirection } from '@/i18n/direction'
import { languageNames } from '@/i18n/language-names'
import { routing } from '@/i18n/routing'
import { generateCanonicalUrl } from '@/lib/hreflang'
import { HACCOO_URL } from '@/lib/site'

import '../globals.css'
import Footer from '../components/footer'
import LanguageSwitcher from '../components/language-switcher'

const nunito = Nunito({
    display: 'swap',
    fallback: ['system-ui', 'arial'],
    preload: true,
    subsets: ['latin'],
    variable: '--font-nunito',
    weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
})

interface Props {
    children: React.ReactNode
    params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'metadata' })

    return {
        authors: [{ name: 'Haccoo', url: HACCOO_URL }],
        description: t('description'),
        keywords: t.raw('keywords') as string[],
        openGraph: {
            description: t('openGraph.description'),
            locale: t('openGraph.locale'),
            siteName: 'WAQT',
            title: t('openGraph.title'),
            type: t('openGraph.type') as 'website',
            url: generateCanonicalUrl(locale, '/'),
        },
        robots: {
            follow: true,
            googleBot: {
                'follow': true,
                'index': true,
                'max-image-preview': 'large',
                'max-snippet': -1,
                'max-video-preview': -1,
            },
            index: true,
        },
        title: t('title'),
        twitter: {
            card: t('twitter.card') as 'summary_large_image',
            description: t('twitter.description'),
            title: t('twitter.title'),
        },
    }
}

export function generateStaticParams() {
    return routing.locales.map(locale => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
    const { locale } = await params
    if (!hasLocale(routing.locales, locale)) {
        notFound()
    }

    // eslint-disable-next-line @typescript-eslint/no-deprecated -- next-intl points at next/root-params, which is a routing change and belongs in its own PR
    setRequestLocale(locale)

    const messages = await getMessages()

    const dir = getDirection(locale)

    return (
        <html dir={dir} lang={locale}>
            <body className={`${nunito.variable} antialiased`}>
                <NextIntlClientProvider messages={messages}>
                    <React.Suspense fallback={null}>
                        <LanguageSwitcher dir={dir} names={languageNames} />
                    </React.Suspense>
                    {children}
                    <React.Suspense fallback={null}>
                        <Footer />
                    </React.Suspense>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
