'use client'

import { useTranslation } from '@payloadcms/ui'
import type { DefaultCellComponentProps, SelectFieldClient } from 'payload'

import { adminLocale } from '@/lib/order-status'

import { StatusBadge } from './StatusBadge'

export function StatusCell({ cellData }: DefaultCellComponentProps<SelectFieldClient>) {
  const { i18n } = useTranslation()
  return <StatusBadge status={String(cellData)} locale={adminLocale(i18n.language)} />
}
