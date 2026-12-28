import config from '@payload-config'
import '@payloadcms/next/css'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import { Geist, IBM_Plex_Sans_Arabic } from 'next/font/google'
import type { ServerFunctionClient } from 'payload'
import type { ReactNode } from 'react'

import './admin.css'
import { importMap } from './admin/importMap.js'

// The shop's text fonts. Geist has no Arabic letters, so Plex covers those.
const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
  adjustFontFallback: false,
})
const plex = IBM_Plex_Sans_Arabic({
  weight: ['400', '500', '600'],
  subsets: ['arabic'],
  variable: '--font-plex',
  display: 'swap',
})

const serverFunction: ServerFunctionClient = async (args) => {
  'use server'
  return handleServerFunctions({ ...args, config, importMap })
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
      htmlProps={{ className: `${geist.variable} ${plex.variable}` }}
    >
      {children}
    </RootLayout>
  )
}
