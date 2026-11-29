import { useTranslations } from 'next-intl'
import { FaChevronDown, FaChevronUp, FaEnvelope } from 'react-icons/fa'

import { CONTACT_EMAIL } from '@/lib/site'
import { FAQ_INDEXES } from '@/lib/support'

export default function SupportContent() {
    const t = useTranslations('support')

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
                        {FAQ_INDEXES.map(index => (
                            <details
                                className="group bg-surface rounded-2xl border border-border overflow-hidden transition-all hover:shadow-lg"
                                key={index}
                                name="faq">
                                <summary className="w-full px-6 py-5 flex cursor-pointer list-none items-center justify-between text-left gap-4 hover:bg-surface-hover transition-colors [&::-webkit-details-marker]:hidden">
                                    <span className="font-bold text-foreground text-lg flex-1">
                                        {t(`faq.items.${index}.question`)}
                                    </span>
                                    <FaChevronDown className="w-5 h-5 text-foreground-secondary shrink-0 group-open:hidden" />
                                    <FaChevronUp className="hidden w-5 h-5 text-waqt-primary shrink-0 group-open:block" />
                                </summary>
                                <div className="px-6 pb-5 pt-0">
                                    <p className="text-foreground-secondary leading-relaxed">
                                        {t(`faq.items.${index}.answer`)}
                                    </p>
                                </div>
                            </details>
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
