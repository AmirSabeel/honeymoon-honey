import { DefaultTemplate } from '@payloadcms/next/templates'
import type { AdminViewServerProps } from 'payload'
import type { ReactNode } from 'react'

/** The frame of our own admin pages: Payload's menu and top bar around a title and text. */
export function AdminPage({
  view,
  title,
  text,
  children,
}: {
  view: AdminViewServerProps
  title: string
  text: string
  children: ReactNode
}) {
  const { initPageResult, params, searchParams } = view
  const { req, permissions, visibleEntities, locale } = initPageResult
  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={req.payload}
      permissions={permissions}
      searchParams={searchParams}
      user={req.user ?? undefined}
      visibleEntities={visibleEntities}
    >
      <div className="hm-page">
        <h1>{title}</h1>
        <p className="hm-page__text">{text}</p>
        {children}
      </div>
    </DefaultTemplate>
  )
}
