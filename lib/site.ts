export const SITE_URL = 'https://waqt.haccoo.dev'
export const HACCOO_URL = 'https://haccoo.dev'
export const CONTACT_EMAIL = 'info@haccoo.dev'

export function jsonLdScript(data: unknown) {
    return JSON.stringify(data).replaceAll('<', '\\u003c')
}
