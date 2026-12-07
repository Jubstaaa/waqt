'use client'

import { Globe } from 'lucide-react'
import { useLocale } from 'next-intl'
import { useSearchParams } from 'next/navigation'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
            <DropdownMenu dir={dir}>
                <DropdownMenuTrigger
                    aria-label={`Change language (Current: ${currentName})`}
                    className="absolute top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all">
                    <Globe aria-hidden="true" className="w-4 h-4" />
                    <span className="hidden sm:inline font-semibold">
                        {currentName}
                    </span>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    aria-label="Language selection"
                    className="w-auto min-w-[160px] max-h-[400px] rounded-xl border border-neutral-200 bg-white p-0 text-neutral-800 shadow-xl ring-0"
                    sideOffset={8}>
                    <DropdownMenuRadioGroup
                        onValueChange={newLocale => {
                            router.push(pathname, { locale: newLocale })
                        }}
                        value={locale}>
                        {Object.entries(names).map(([code, name]) => (
                            <DropdownMenuRadioItem
                                className="cursor-pointer gap-3 rounded-none py-3 ps-4 text-base text-neutral-800 transition-colors focus:text-neutral-800 focus:**:text-inherit data-[state=unchecked]:focus:bg-neutral-100 data-[state=checked]:bg-waqt-primary data-[state=checked]:text-white"
                                key={code}
                                value={code}>
                                <span className="font-semibold">{name}</span>
                            </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}
