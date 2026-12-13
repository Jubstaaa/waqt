import { routing } from './routing'

function nativeName(code: string) {
    const name = new Intl.DisplayNames([code], { type: 'language' }).of(code)

    if (!name) {
        return code
    }

    return name.charAt(0).toLocaleUpperCase(code) + name.slice(1)
}

export const languageNames: Record<string, string> = Object.fromEntries(
    routing.locales.map(code => [code, nativeName(code)])
)
