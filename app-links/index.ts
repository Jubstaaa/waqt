import { SITE_URL } from '../lib/site'

export default {
    fetch() {
        return Response.redirect(`${SITE_URL}/`, 307)
    },
} satisfies ExportedHandler
