import Link from 'next/link'
import { SiteNav } from '@/components/site-nav'
import { Footer } from '@/components/footer'
import { breadcrumbSchema, webPageSchema } from '@/lib/schema'
import { AU_PAGES, auPath, type AuPage } from '@/lib/au-pages'

const SITE_URL = 'https://www.aesciahealth.com'

const NAV = AU_PAGES.filter((p) => p.navLabel)

export function AuPageView({ page }: { page: AuPage }) {
  const path = auPath(page.slug)
  const crumbs = breadcrumbSchema(
    page.slug
      ? [
          { name: 'Australia', url: '/au' },
          { name: page.navLabel ?? page.title, url: path },
        ]
      : [{ name: 'Australia', url: '/au' }],
  )
  const schema = webPageSchema({
    url: path,
    name: page.metaTitle,
    description: page.description,
    isMedicalPage: page.medical,
    inLanguage: 'en-AU',
    breadcrumb: crumbs,
  })
  const faqSchema = page.faqs
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${path}#faq`,
        inLanguage: 'en-AU',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null
  const usHref = `${page.usTwin ?? '/'}?region=us`

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <SiteNav />
      <main id="main" className="bg-background min-h-screen" lang="en-AU">
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-24 px-6 lg:px-10 border-b border-border">
          <div className="max-w-5xl mx-auto">
            <nav
              aria-label="Australian pages"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-10 text-[14px] text-foreground/70"
            >
              <span className="font-medium text-foreground">Australia</span>
              {NAV.map((p) => {
                const href = auPath(p.slug)
                const current = href === path
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={current ? 'page' : undefined}
                    className={current ? 'text-foreground underline underline-offset-4' : 'hover:text-foreground'}
                  >
                    {p.navLabel}
                  </Link>
                )
              })}
              <a href={usHref} className="ml-auto hover:text-foreground">
                United States site
              </a>
            </nav>
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-[13px] uppercase tracking-[0.22em] text-accent">{page.eyebrow}</span>
              <span className="h-px w-10 bg-accent/60" aria-hidden="true" />
            </div>
            <h1
              className="font-display text-[38px] sm:text-[50px] lg:text-[62px] leading-[1.06] tracking-[-0.03em] mb-8"
              style={{ fontVariationSettings: "'opsz' 144" }}
            >
              {page.title}
            </h1>
            <p className="text-[17px] lg:text-[20px] leading-[1.6] text-foreground font-display max-w-3xl border-l-2 border-accent pl-5">
              {page.lede}
            </p>
            {page.note && <p className="mt-6 text-[14px] leading-[1.7] text-foreground/70 max-w-3xl">{page.note}</p>}
          </div>
        </section>

        {page.sections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className={`py-20 lg:py-28 px-6 lg:px-10 ${i % 2 === 1 ? 'bg-muted/30 border-y border-border' : ''}`}
          >
            <div className="max-w-4xl mx-auto">
              <span className="font-mono text-[13px] uppercase tracking-[0.22em] text-brass">{s.eyebrow}</span>
              <h2
                className="font-display text-[28px] lg:text-[40px] leading-[1.1] tracking-[-0.025em] mt-6 mb-8"
                style={{ fontVariationSettings: "'opsz' 120" }}
              >
                {s.title}
              </h2>
              {s.paras && (
                <div className="space-y-5 text-[15px] lg:text-[16px] leading-[1.7] text-foreground/85 max-w-3xl">
                  {s.paras.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              )}
              {s.steps && (
                <ol className="space-y-8 max-w-3xl">
                  {s.steps.map(([t, d], n) => (
                    <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-4">
                      <span className="font-mono text-[14px] text-accent pt-1">{String(n + 1).padStart(2, '0')}</span>
                      <div>
                        <h3 className="font-display text-[20px] lg:text-[22px] leading-[1.25] mb-2">{t}</h3>
                        <p className="text-[15px] lg:text-[16px] leading-[1.7] text-foreground/85">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              {s.bullets && (
                <ul className="space-y-3 max-w-3xl list-disc pl-5 text-[15px] lg:text-[16px] leading-[1.7] text-foreground/85">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {page.faqs && (
          <section id="questions" className="py-20 lg:py-28 px-6 lg:px-10">
            <div className="max-w-4xl mx-auto">
              <dl className="divide-y divide-border border-y border-border">
                {page.faqs.map((f) => (
                  <div key={f.q} className="py-8">
                    <dt className="font-display text-[20px] lg:text-[24px] leading-[1.25] mb-3">{f.q}</dt>
                    <dd className="text-[15px] lg:text-[16px] leading-[1.7] text-foreground/85 max-w-3xl">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        <section className="py-20 lg:py-24 px-6 lg:px-10 border-t border-border">
          <div className="max-w-4xl mx-auto grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-[24px] lg:text-[30px] leading-[1.15] mb-6">Related</h2>
              <ul className="space-y-3 text-[15px]">
                {page.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground">
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[24px] lg:text-[30px] leading-[1.15] mb-6">Talk to Aescia</h2>
              <p className="text-[15px] leading-[1.7] text-foreground/85 mb-6">
                If preparation decides whether your list runs full, start with a free pilot measured against your own
                records.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-foreground text-background px-6 py-3 text-[15px] hover:opacity-90"
              >
                Contact Aescia
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
