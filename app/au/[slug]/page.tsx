import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AuPageView } from '@/components/au-page'
import { AU_PAGES, auAlternates, auPath, getAuPage } from '@/lib/au-pages'

export const dynamicParams = false

export function generateStaticParams() {
  return AU_PAGES.filter((p) => p.slug).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = getAuPage(slug)
  if (!page) return {}
  return {
    title: page.metaTitle,
    description: page.description,
    alternates: auAlternates(slug),
    openGraph: { title: page.metaTitle, description: page.description, url: auPath(slug), locale: 'en_AU' },
  }
}

export default async function AuSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = getAuPage(slug)
  if (!page) notFound()
  return <AuPageView page={page} />
}
