'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { FaEnvelope, FaInstagram, FaTiktok } from 'react-icons/fa'

import { Link } from '@/i18n/navigation'
import { CDN_BASE_URL } from '@/lib/cdn'
import { CONTACT_EMAIL, HACCOO_URL } from '@/lib/site'

export default function Footer() {
    const searchParams = useSearchParams()
    const isEmbedded = searchParams.has('embedded')

    const currentYear = new Date().getFullYear()
    const t = useTranslations('footer')
    const tGuides = useTranslations('guides')

    if (isEmbedded) {
        return null
    }

    return (
        <footer className="relative bg-neutral-900 border-t border-neutral-800">
            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-lg p-3">
                                <Image
                                    alt="WAQT"
                                    className="w-full h-full object-contain"
                                    height={48}
                                    src={`${CDN_BASE_URL}/logo.png`}
                                    width={48}
                                />
                            </div>
                            <div className="text-3xl font-black text-white">
                                WAQT
                            </div>
                        </div>
                        <p className="text-neutral-300 leading-relaxed mb-6 max-w-md">
                            {t('description')}
                        </p>

                        <div className="flex gap-4">
                            <a
                                aria-label="TikTok"
                                className="w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all"
                                href="https://www.tiktok.com/@haccoo.dev"
                                rel="noopener noreferrer"
                                target="_blank">
                                <FaTiktok className="w-5 h-5" />
                            </a>
                            <a
                                aria-label="Instagram"
                                className="w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all"
                                href="https://www.instagram.com/haccoo.dev"
                                rel="noopener noreferrer"
                                target="_blank">
                                <FaInstagram className="w-5 h-5" />
                            </a>

                            <a
                                aria-label="Email"
                                className="w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all"
                                href={`mailto:${CONTACT_EMAIL}`}>
                                <FaEnvelope className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">
                            {t('quickLinks.title')}
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                                    href="/guides">
                                    {tGuides('nav')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                                    href="/support">
                                    {t('quickLinks.support')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                                    href="/privacy">
                                    {t('quickLinks.privacy')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                                    href="/terms">
                                    {t('quickLinks.terms')}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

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
            </div>
        </footer>
    )
}
