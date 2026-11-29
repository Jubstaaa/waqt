'use client'

import { useTranslations } from 'next-intl'
import * as React from 'react'
import { useState } from 'react'
import { FaChevronDown, FaChevronUp, FaEnvelope } from 'react-icons/fa'

import { CONTACT_EMAIL } from '@/lib/site'

interface FAQItem {
    answer: string
    question: string
}

export default function SupportContent() {
    const t = useTranslations('support')
    const [openFAQ, setOpenFAQ] = useState<null | number>(null)

    const faqs: FAQItem[] = [
        {
            answer: t('faq.items.0.answer'),
            question: t('faq.items.0.question'),
        },
        {
            answer: t('faq.items.1.answer'),
            question: t('faq.items.1.question'),
        },
        {
            answer: t('faq.items.2.answer'),
            question: t('faq.items.2.question'),
        },
        {
            answer: t('faq.items.3.answer'),
            question: t('faq.items.3.question'),
        },
        {
            answer: t('faq.items.4.answer'),
            question: t('faq.items.4.question'),
        },
        {
            answer: t('faq.items.5.answer'),
            question: t('faq.items.5.question'),
        },
        {
            answer: t('faq.items.6.answer'),
            question: t('faq.items.6.question'),
        },
    ]

    const toggleFAQ = React.useCallback(
        (index: number) => {
            setOpenFAQ(openFAQ === index ? null : index)
        },
        [openFAQ]
    )

    return (
        <div className="container mx-auto px-6 py-16">
            <div className="max-w-4xl mx-auto">
                <section className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
                        {t('faq.title')}
                    </h2>
                    <p className="text-foreground-secondary mb-12 text-lg">
                        {t('faq.description')}
                    </p>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                className="bg-surface rounded-2xl border border-border overflow-hidden transition-all hover:shadow-lg"
                                key={index}>
                                <button
                                    className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-surface-hover transition-colors"
                                    onClick={() => {
                                        toggleFAQ(index)
                                    }}>
                                    <span className="font-bold text-foreground text-lg flex-1">
                                        {faq.question}
                                    </span>
                                    {openFAQ === index ? (
                                        <FaChevronUp className="w-5 h-5 text-waqt-primary shrink-0" />
                                    ) : (
                                        <FaChevronDown className="w-5 h-5 text-foreground-secondary shrink-0" />
                                    )}
                                </button>
                                {openFAQ === index && (
                                    <div className="px-6 pb-5 pt-0">
                                        <p className="text-foreground-secondary leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
                        {t('contact.title')}
                    </h2>
                    <p className="text-foreground-secondary mb-8 text-lg">
                        {t('contact.description')}
                    </p>

                    <a
                        className="inline-flex items-center gap-4 bg-surface rounded-2xl border border-border p-6 md:p-8 hover:border-waqt-primary transition-colors"
                        href={`mailto:${CONTACT_EMAIL}`}>
                        <span className="w-12 h-12 shrink-0 bg-waqt-primary/15 rounded-xl flex items-center justify-center">
                            <FaEnvelope className="w-5 h-5 text-waqt-primary" />
                        </span>
                        <span className="text-lg font-bold text-foreground break-all">
                            {CONTACT_EMAIL}
                        </span>
                    </a>
                </section>
            </div>
        </div>
    )
}
