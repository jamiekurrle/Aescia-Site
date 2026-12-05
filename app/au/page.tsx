import type { Metadata } from 'next'
import { AuPageView } from '@/components/au-page'
import { auAlternates, getAuPage } from '@/lib/au-pages'

const page = getAuPage('')!

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.description,
  alternates: auAlternates(''),
  openGraph: { title: page.metaTitle, description: page.description, url: '/au', locale: 'en_AU' },
}

export default function AuHome() {
  return <AuPageView page={page} />
}
