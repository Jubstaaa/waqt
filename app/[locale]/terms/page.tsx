import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'

import { routing } from '@/i18n/routing'
import {
    generateCanonicalUrl,
    generateHreflangAlternates,
} from '@/lib/hreflang'

import LegalPageHeader from '../../components/legal-page-header'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'terms.metadata' })

    const hreflangAlternates = generateHreflangAlternates('/terms')

    return {
        alternates: {
            canonical: generateCanonicalUrl(locale, '/terms'),
            languages: {
                ...hreflangAlternates,
                'x-default': generateCanonicalUrl(
                    routing.defaultLocale,
                    '/terms'
                ),
            },
        },
        description: t('description'),
        title: t('title'),
    }
}

export default async function TermsPage({
    params,
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params

    const t = await getTranslations({ locale, namespace: 'terms' })

    return (
        <div className="min-h-screen bg-background">
            <Suspense>
                <LegalPageHeader namespace="terms" title={t('title')} />
            </Suspense>

            <div className="container mx-auto px-4 md:px-6 py-8 md:py-16">
                <div className="max-w-4xl mx-auto">
                    <article className="prose prose-sm md:prose-lg prose-gray max-w-none">
                        <h1>
                            END USER LICENSE AGREEMENT (EULA) & TERMS OF USE
                        </h1>
                        <p>
                            <strong>Last Updated: January 14, 2026</strong>
                        </p>

                        <p>
                            This End User License Agreement
                            (&quot;Agreement&quot;) is a binding legal agreement
                            between you and Haccoo (represented by Hakan Berk
                            Balcılar). This Agreement governs your use of the
                            application &quot;Waqt&quot; or any other
                            applications (collectively, the
                            &quot;Application&quot;) made available through the
                            Apple App Store or Google Play Store.
                        </p>

                        <p>
                            By installing or using the Application, you agree to
                            be bound by this Agreement.
                        </p>

                        <h2>1. Acknowledgment & Parties</h2>
                        <p>
                            This Agreement is concluded between you and Haccoo
                            only, and not with Apple Inc. (&quot;Apple&quot;) or
                            Google LLC (&quot;Google&quot;). Haccoo, not Apple
                            or Google, is solely responsible for the Application
                            and the content thereof.
                        </p>

                        <h2>2. Scope of License</h2>
                        <p>
                            Haccoo grants you a limited, non-exclusive,
                            non-transferable, revocable license to use the
                            Application for personal, non-commercial purposes on
                            any mobile devices that you own or control.
                        </p>
                        <p>
                            <strong>For iOS Users:</strong> This license is
                            subject to the Usage Rules set forth in the Apple
                            Media Services Terms and Conditions. The Application
                            may be accessed and used by other accounts
                            associated with the purchaser via Family Sharing or
                            volume purchasing.
                        </p>
                        <p>
                            <strong>For Android Users:</strong> This license is
                            subject to the Google Play Terms of Service.
                        </p>

                        <h2>3. Subscriptions and Payments</h2>
                        <p>
                            Some features of the Application may be billed on a
                            subscription basis.
                        </p>
                        <ul>
                            <li>
                                <strong>Billing:</strong> Payment will be
                                charged to your Apple Account or Google Play
                                Account at confirmation of purchase.
                            </li>
                            <li>
                                <strong>Auto-Renewal:</strong> Your Subscription
                                will automatically renew unless auto-renew is
                                turned off at least 24-hours before the end of
                                the current period.
                            </li>
                            <li>
                                <strong>Management:</strong> You can manage your
                                Subscription and turn off auto-renewal by going
                                to your Account Settings on the respective App
                                Store after purchase.
                            </li>
                            <li>
                                <strong>Price Changes:</strong> We reserve the
                                right to adjust pricing for our Service at any
                                time.
                            </li>
                            <li>
                                <strong>
                                    Lifetime Access (One-Time Purchase):
                                </strong>{' '}
                                If you purchase a &quot;Lifetime&quot; plan, you
                                are granted a license to access the specific
                                Premium features available at the time of
                                purchase for as long as the Application is
                                available and supported by Haccoo (&quot;Service
                                Lifetime&quot;).
                                <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-700">
                                    <p className="font-semibold mb-2">
                                        Specific Terms for Lifetime Access:
                                    </p>
                                    <ol className="list-decimal pl-4 space-y-2">
                                        <li>
                                            <strong>
                                                Definition of Lifetime:
                                            </strong>{' '}
                                            &quot;Lifetime&quot; refers to the
                                            operational life of the Application,
                                            not the life of the user. It does
                                            not imply that the Service will
                                            exist indefinitely.
                                        </li>
                                        <li>
                                            <strong>
                                                Service Termination:
                                            </strong>{' '}
                                            Haccoo reserves the right to modify,
                                            suspend, or discontinue the
                                            Application or the Service at any
                                            time for business or technical
                                            reasons. In the event that the
                                            Application is discontinued, your
                                            &quot;Lifetime&quot; access will
                                            terminate, and you will not be
                                            entitled to a refund of the one-time
                                            fee.
                                        </li>
                                        <li>
                                            <strong>Future Features:</strong>{' '}
                                            Lifetime access covers current
                                            Premium features and future updates
                                            that Haccoo, in its sole discretion,
                                            decides to include in this plan. It
                                            does not guarantee access to future
                                            major features, cloud-based services
                                            with significant recurring costs, or
                                            separate add-on products.
                                        </li>
                                    </ol>
                                </div>
                            </li>
                        </ul>

                        <h2>4. Maintenance and Support</h2>
                        <p>
                            Haccoo is solely responsible for providing any
                            maintenance and support services for the
                            Application. You acknowledge that neither Apple nor
                            Google has any obligation whatsoever to furnish any
                            maintenance and support services with respect to the
                            Application.
                        </p>

                        <h2>5. Warranty</h2>
                        <p>
                            Haccoo is solely responsible for any product
                            warranties, whether express or implied by law.
                        </p>
                        <p>
                            <strong>For iOS Users:</strong> In the event of any
                            failure of the Application to conform to any
                            applicable warranty, you may notify Apple, and Apple
                            will refund the purchase price for the Application
                            to you. To the maximum extent permitted by
                            applicable law, Apple will have no other warranty
                            obligation whatsoever with respect to the
                            Application.
                        </p>

                        <h2>6. Product Claims</h2>
                        <p>
                            You and Haccoo acknowledge that Haccoo, not Apple or
                            Google, is responsible for addressing any claims
                            relating to the Application or your possession
                            and/or use of the Application, including: (i)
                            product liability claims; (ii) any claim that the
                            Application fails to conform to any applicable legal
                            or regulatory requirement; and (iii) claims arising
                            under consumer protection or privacy legislation.
                        </p>

                        <h2>7. Intellectual Property Rights</h2>
                        <p>
                            In the event of any third-party claim that the
                            Application infringes that third party&apos;s
                            intellectual property rights, Haccoo, not Apple or
                            Google, will be solely responsible for the
                            investigation, defense, settlement, and discharge of
                            any such claim.
                        </p>

                        <h2>8. Legal Compliance</h2>
                        <p>
                            You represent and warrant that (i) you are not
                            located in a country that is subject to a U.S.
                            Government embargo, or that has been designated by
                            the U.S. Government as a &quot;terrorist
                            supporting&quot; country; and (ii) you are not
                            listed on any U.S. Government list of prohibited or
                            restricted parties.
                        </p>

                        <h2>9. Third Party Terms of Agreement</h2>
                        <p>
                            You must comply with applicable third-party terms of
                            agreement when using the Application (e.g., you must
                            not be in violation of your wireless data service
                            agreement).
                        </p>

                        <h2>10. Third Party Beneficiary</h2>
                        <p>
                            <strong>For iOS Users:</strong> You acknowledge and
                            agree that Apple, and Apple&apos;s subsidiaries, are
                            third-party beneficiaries of this Agreement. Upon
                            your acceptance of this Agreement, Apple will have
                            the right (and will be deemed to have accepted the
                            right) to enforce this Agreement against you as a
                            third-party beneficiary thereof.
                        </p>

                        <h2>11. Contact Information</h2>
                        <p>
                            If you have any questions, complaints, or claims
                            with respect to the Application, please contact us
                            at:
                        </p>
                        <ul>
                            <li>Developer: Haccoo (Hakan Berk Balcılar)</li>
                            <li>Address: Istanbul, Turkey</li>
                            <li>
                                Email:{' '}
                                <a href="mailto:info@haccoo.dev">
                                    info@haccoo.dev
                                </a>
                            </li>
                            <li>
                                Web:{' '}
                                <a href="https://waqt.haccoo.dev">
                                    https://waqt.haccoo.dev
                                </a>
                            </li>
                        </ul>
                    </article>
                </div>
            </div>
        </div>
    )
}
