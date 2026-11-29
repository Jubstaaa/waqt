'use client'

import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { useLocale } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { FaGlobe } from 'react-icons/fa'

import { usePathname, useRouter } from '@/i18n/navigation'

interface LanguageSwitcherProps {
    dir: 'ltr' | 'rtl'
    names: Record<string, string>
}

export default function LanguageSwitcher({
    dir,
    names,
}: LanguageSwitcherProps) {
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    if (searchParams.has('embedded')) {
        return null
    }

    const currentName = names[locale]

    return (
        <div className="relative">
            <DropdownMenu.Root dir={dir}>
                <DropdownMenu.Trigger
                    aria-label={`Change language (Current: ${currentName})`}
                    className="absolute top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all">
                    <FaGlobe aria-hidden="true" className="w-4 h-4" />
                    <span className="hidden sm:inline font-semibold">
                        {currentName}
                    </span>
                </DropdownMenu.Trigger>

                <DropdownMenu.Portal>
                    <DropdownMenu.Content
                        align="end"
                        aria-label="Language selection"
                        className="bg-white rounded-xl shadow-xl border border-neutral-200 z-50 min-w-[160px] max-h-[400px] overflow-y-auto"
                        sideOffset={8}>
                        <DropdownMenu.RadioGroup
                            onValueChange={newLocale => {
                                router.push(pathname, { locale: newLocale })
                            }}
                            value={locale}>
                            {Object.entries(names).map(([code, name]) => (
                                <DropdownMenu.RadioItem
                                    className="w-full px-4 py-3 flex items-center gap-3 outline-none cursor-pointer transition-colors text-start text-neutral-800 data-[state=unchecked]:data-[highlighted]:bg-neutral-100 data-[state=checked]:bg-waqt-primary data-[state=checked]:text-white"
                                    key={code}
                                    value={code}>
                                    <span className="font-semibold">
                                        {name}
                                    </span>
                                    <DropdownMenu.ItemIndicator
                                        aria-hidden="true"
                                        className="text-sm ms-auto">
                                        ✓
                                    </DropdownMenu.ItemIndicator>
                                </DropdownMenu.RadioItem>
                            ))}
                        </DropdownMenu.RadioGroup>
                    </DropdownMenu.Content>
                </DropdownMenu.Portal>
            </DropdownMenu.Root>
        </div>
    )
}
