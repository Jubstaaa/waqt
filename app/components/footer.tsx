'use client'

import { SiInstagram, SiTiktok } from '@icons-pack/react-simple-icons'
import { Mail } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'

import logo from '@/app/assets/logo.webp'
import { Link } from '@/i18n/navigation'
import { CONTACT_EMAIL, HACCOO_URL } from '@/lib/site'

const SOCIAL_LINK_CLASS =
    'w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all'

const QUICK_LINK_CLASS =
    'text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current'

export default function Footer() {
    const searchParams = useSearchParams()
    const isEmbedded = searchParams.has('embedded')

    if (isEmbedded) {
        return null
    }

    return (
        <footer className="relative bg-neutral-900 border-t border-neutral-800">
            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    <FooterBrand />
                    <QuickLinks />
                </div>
                <FooterCopyright />
            </div>
        </footer>
    )
}

function FooterBrand() {
    const t = useTranslations('footer')

    return (
        <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-lg p-3">
                    <Image
                        alt="WAQT"
                        className="w-full h-full object-contain"
                        height={48}
                        src={logo}
                        width={48}
                    />
                </div>
                <div className="text-3xl font-black text-white">WAQT</div>
            </div>
            <p className="text-neutral-300 leading-relaxed mb-6 max-w-md">
                {t('description')}
            </p>

            <div className="flex gap-4">
                <a
                    aria-label="TikTok"
                    className={SOCIAL_LINK_CLASS}
                    href="https://www.tiktok.com/@haccoo.dev"
                    rel="noopener noreferrer"
                    target="_blank">
                    <SiTiktok className="w-5 h-5" />
                </a>
                <a
                    aria-label="Instagram"
                    className={SOCIAL_LINK_CLASS}
                    href="https://www.instagram.com/haccoo.dev"
                    rel="noopener noreferrer"
                    target="_blank">
                    <SiInstagram className="w-5 h-5" />
                </a>

                <a
                    aria-label="Email"
                    className={SOCIAL_LINK_CLASS}
                    href={`mailto:${CONTACT_EMAIL}`}>
                    <Mail className="w-5 h-5" />
                </a>
            </div>
        </div>
    )
}

function FooterCopyright() {
    const t = useTranslations('footer')
    const currentYear = new Date().getFullYear()

    return (
        <div className="pt-8 border-t border-neutral-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-neutral-300 text-sm">
                    {t('copyright', { year: currentYear })}{' '}
                    <Link
                        className="text-waqt-primary hover:text-waqt-green-accent underline"
                        href={HACCOO_URL}
                        rel="noopener noreferrer"
                        target="_blank">
                        Haccoo
                    </Link>
                </div>
            </div>
        </div>
    )
}

function QuickLinks() {
    const t = useTranslations('footer')
    const tGuides = useTranslations('guides')

    const links = [
        { href: '/guides', label: tGuides('nav') },
        { href: '/support', label: t('quickLinks.support') },
        { href: '/privacy', label: t('quickLinks.privacy') },
        { href: '/terms', label: t('quickLinks.terms') },
    ] as const

    return (
        <div>
            <h3 className="text-white font-bold text-lg mb-6">
                {t('quickLinks.title')}
            </h3>
            <ul className="space-y-3">
                {links.map(({ href, label }) => (
                    <li key={href}>
                        <Link className={QUICK_LINK_CLASS} href={href}>
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
