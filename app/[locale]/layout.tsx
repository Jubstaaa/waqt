import type { Metadata } from 'next'
import type * as React from 'react'

import { NextIntlClientProvider } from 'next-intl'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Nunito } from 'next/font/google'
import { notFound } from 'next/navigation'

import { getDirection } from '@/i18n/direction'
import { languageNames } from '@/i18n/language-names'
import { routing } from '@/i18n/routing'
import { localeUrl } from '@/lib/hreflang'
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
})

// Runs before the body is parsed, so pages the app embeds with ?embedded never
// paint the site chrome; the `embedded:` variant in globals.css hides it.
const EMBEDDED_SCRIPT =
    "if (new URLSearchParams(location.search).has('embedded')) document.documentElement.dataset.embedded = ''"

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
            type: 'website',
            url: localeUrl(locale, '/'),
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
            card: 'summary_large_image',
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

    const dir = getDirection(locale)

    return (
        <html className="dark" dir={dir} lang={locale} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: EMBEDDED_SCRIPT }} />
            </head>
            <body className={`${nunito.variable} antialiased`}>
                <NextIntlClientProvider messages={null}>
                    <LanguageSwitcher dir={dir} names={languageNames} />
                    {children}
                    <Footer />
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
