import config from '@payload-config'
import { getPayload } from 'payload'

import { addProductDetails } from './details'

await addProductDetails(await getPayload({ config }))
process.exit(0)
