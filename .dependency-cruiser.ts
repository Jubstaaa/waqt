import type { IConfiguration } from 'dependency-cruiser'

import base from '@jubstaa/config/dependency-cruiser'

const config: IConfiguration = {
    ...base,
    options: { ...base.options, exclude: { path: '^app-links/index[.]ts$' } },
}

export default config
