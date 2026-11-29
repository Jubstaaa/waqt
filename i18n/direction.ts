export function getDirection(locale: string): 'ltr' | 'rtl' {
    return new Intl.Locale(locale).getTextInfo().direction === 'rtl'
        ? 'rtl'
        : 'ltr'
}
