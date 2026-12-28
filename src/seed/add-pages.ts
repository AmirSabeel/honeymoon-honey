import config from '@payload-config'
import { getPayload } from 'payload'

import { addHelpPages } from './pages'

await addHelpPages(await getPayload({ config }))
process.exit(0)
