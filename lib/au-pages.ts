// Australian section of the site (/au/*). Server-rendered English (en-AU) copy
// for Australian endoscopy units and day hospitals. Australian evidence only;
// no US rates or terms. Each page names its US counterpart (if any) so both
// sides can emit reciprocal hreflang links and the proxy can send Australian
// visitors from the US page to the Australian one.

export type AuSection = {
  id: string
  eyebrow: string
  title: string
  paras?: string[]
  steps?: Array<[string, string]>
  bullets?: string[]
}

export type AuPage = {
  slug: string // '' for /au
  navLabel?: string
  metaTitle: string
  description: string
  eyebrow: string
  title: string
  lede: string
  note?: string
  sections: AuSection[]
  faqs?: Array<{ q: string; a: string }>
  related: Array<{ href: string; label: string }>
  usTwin?: string
  medical?: boolean
}

export const AU_ONE_LINER =
  'Aescia Health builds patient-pathway software on one engine. Aescia for Clinics prepares endoscopy patients before the procedure: bowel-prep instructions, medication handling, readiness checks and refilling freed list slots. Aescia for Hospitals runs post-discharge check-ins and nurse alerts on each hospital\'s own rules.'

const NO_CUSTOMERS =
  'Aescia for Clinics has no customers yet. Australian units start with a free pilot, measured against their own baseline.'

const STEPS: Array<[string, string]> = [
  [
    'Your prep instructions, timed to the procedure',
    'Each patient receives your unit\'s bowel-prep protocol, in their own language, timed to their procedure date and list time, including the same-day dose where your protocol splits it.',
  ],
  [
    'Medication questions settled before the day',
    'GLP-1 receptor agonists, blood thinners, antiplatelets and diabetes medicines are flagged at intake, and your unit\'s hold or adjust rule reaches the patient when it applies, not in a leaflet handed over at booking.',
  ],
  [
    'Reminders and prep coaching on a schedule',
    'Reminders and coaching arrive when the pathway says, on the channels the patient uses, with consent to contact captured at the start.',
  ],
  [
    'A readiness check the night before',
    'On prep night the patient confirms readiness, including a structured photo check, so your nurses know who is ready before the list starts and who needs a call.',
  ],
  [
    'Freed slots go to prepared patients',
    'When a slot opens, Aescia offers it only to patients already confirmed ready, so the replacement can attend.',
  ],
]

const AU_COMPANY_PARAS = [
  'Aescia Pty Ltd (ABN 96 687 840 517) contracts with Australian sites and is a registered NSW Government supplier. Aescia operates from Sydney, Australia and Montréal, Canada.',
  'Australian patient data is stored in Australia. Aescia for Hospitals, the company\'s post-discharge product, has been live at Royal Prince Alfred Hospital in Sydney since June 2026 for the SAFE-Discharge trial, with trial data held in the Amazon Web Services Sydney region through Supabase, under the Australian Privacy Principles.',
]

const CORE_LINKS = [
  { href: '/au/endoscopy-late-cancellations', label: 'Reducing late cancellations on an endoscopy list' },
  { href: '/au/colonoscopy-did-not-attend', label: 'Reducing colonoscopy did-not-attend rates' },
  { href: '/au/bowel-prep-failure', label: 'Reducing inadequate bowel preparation' },
  { href: '/au/pre-admission', label: 'Pre-admission checks before the day' },
]

export const AU_PAGES: AuPage[] = [
  {
    slug: '',
    navLabel: 'Overview',
    metaTitle: 'Aescia Health in Australia: pre-procedure software for endoscopy units and day hospitals',
    description:
      'Aescia for Clinics gets colonoscopy and gastroscopy patients prepared and confirmed before the day, so Australian endoscopy units and day hospitals lose fewer list slots to late cancellations, patients who do not attend and inadequate bowel preparation. Contracted through Aescia Pty Ltd; data stored in Australia.',
    eyebrow: 'Australia · Endoscopy units and day hospitals',
    title: 'Pre-procedure software for Australian endoscopy units and day hospitals.',
    lede:
      'Aescia for Clinics gets more colonoscopy and gastroscopy patients prepared and confirmed before the day, so fewer list slots are lost to late cancellations, patients who do not attend and inadequate bowel preparation. Your nurses see who is ready before the list, and a freed slot goes only to a patient who is already prepared.',
    note: NO_CUSTOMERS,
    usTwin: '/',
    sections: [
      {
        id: 'problem',
        eyebrow: 'The problem',
        title: 'Every slot lost on the day pushes someone further down the list.',
        paras: [
          'Australians have around one million colonoscopies a year in hospitals and day procedure services (Australian Commission on Safety and Quality in Health Care, 2025). In New South Wales alone about 350,000 endoscopies are done each year, and NSW Health estimated in October 2026 that about 20,000 may be overdue (preliminary figure).',
          'A slot lost to a patient who has not prepared, has not stopped a medicine, or is not coming cannot be refilled once the list has started. In a public unit that is a longer wait for the next patient; in a private day hospital it is an empty slot for the centre and the proceduralist.',
        ],
      },
      { id: 'how', eyebrow: 'What Aescia does', title: 'Five steps between booking and the list.', steps: STEPS },
      {
        id: 'who',
        eyebrow: 'Who it is for',
        title: 'Units where preparation decides whether the list runs full.',
        bullets: [
          'Private day hospitals and endoscopy centres.',
          'Endoscopy units in private hospitals.',
          'Public hospital endoscopy units in local health districts.',
        ],
      },
      { id: 'company', eyebrow: 'Working with Aescia', title: 'An Australian company, with Australian data.', paras: AU_COMPANY_PARAS },
    ],
    related: [
      { href: '/au/clinics', label: 'Aescia for Clinics in Australia' },
      { href: '/au/design-partner', label: 'How an Australian unit starts' },
      ...CORE_LINKS,
      { href: '/au/faq', label: 'Questions from Australian units' },
    ],
  },
  {
    slug: 'clinics',
    navLabel: 'Aescia for Clinics',
    metaTitle: 'Aescia for Clinics in Australia: bowel prep, medication and readiness before endoscopy',
    description:
      'Aescia for Clinics runs each patient\'s pathway from booking to the endoscopy list: the unit\'s own prep protocol, medication rules for GLP-1 receptor agonists, blood thinners and diabetes medicines, a readiness check the night before, refilling freed slots, and surveillance recall under the Australian guidelines.',
    eyebrow: 'Aescia for Clinics · Australia',
    title: 'What Aescia for Clinics does for an Australian endoscopy unit.',
    lede:
      'Aescia for Clinics runs each patient\'s pathway from booking to the list: your unit\'s prep protocol, your medication rules, a readiness check the night before, and freed slots offered only to patients who are ready. Your clinicians write the pathway; Aescia delivers it to the patient and shows your nurses who needs a call.',
    note: NO_CUSTOMERS,
    usTwin: '/clinics',
    medical: true,
    sections: [
      { id: 'how', eyebrow: 'The pathway', title: 'From booking to the list, step by step.', steps: STEPS },
      {
        id: 'after',
        eyebrow: 'After the procedure',
        title: 'Surveillance recall and records.',
        paras: [
          'Aescia schedules surveillance recall from the procedure findings, and the free Aescia surveillance calculator covers the Australian guidelines. Each patient\'s answers and confirmations export as a structured summary for your records.',
        ],
      },
      {
        id: 'scope',
        eyebrow: 'Scope',
        title: 'When Aescia is not the right tool.',
        bullets: [
          'If your missed appointments are general clinic visits rather than procedures that depend on preparation, a two-way SMS or booking tool will close most of the gap for less.',
          'If you need a vendor with reference customers today: Aescia for Clinics has no customers yet, and the free pilot exists to answer that on your own data.',
          'If you need live two-way integration with your booking system from day one: that is not live yet.',
        ],
      },
    ],
    related: [
      { href: '/au/design-partner', label: 'How an Australian unit starts' },
      { href: '/colonoscopy-surveillance/australia', label: 'Surveillance calculator, Australian guidelines' },
      ...CORE_LINKS,
    ],
  },
  {
    slug: 'design-partner',
    navLabel: 'Getting started',
    metaTitle: 'How an Australian endoscopy unit starts with Aescia: free pilot, then a flat yearly fee',
    description:
      'Australian units start with a free pilot, with the success measure and baseline agreed in writing first. After the pilot the fee is one flat yearly amount sized to the unit\'s procedure volume. Contracted through Aescia Pty Ltd; NSW Health agencies can engage a small business directly for services up to $250,000.',
    eyebrow: 'Getting started · Australia',
    title: 'How an Australian unit starts with Aescia.',
    lede:
      'Start with a free pilot. Before it begins, your unit and Aescia agree in writing what will be measured and the baseline it is measured against, using your own records. After the pilot the fee is one flat yearly amount, sized to your unit\'s procedure volume and fixed for the year. Every term is negotiable.',
    note: NO_CUSTOMERS,
    usTwin: '/design-partner',
    sections: [
      {
        id: 'steps',
        eyebrow: 'The pilot',
        title: 'Four steps.',
        steps: [
          ['Agree the measure', 'Pick the number that matters to your unit (late cancellations, patients who do not attend, inadequate preparation, or slots refilled) and the baseline period from your own records.'],
          ['Build your pathway', 'Your clinicians set the prep protocol, medication rules and readiness questions. Aescia builds them and your team checks every message before a patient sees it.'],
          ['Run it free', 'Aescia runs with your patients for the pilot at no cost.'],
          ['Decide on the result', 'If the pilot shows the gain, the yearly fee is set from it. If it does not, you stop, and your data comes back to you.'],
        ],
      },
      {
        id: 'public',
        eyebrow: 'Public units',
        title: 'Buying as a NSW public unit.',
        paras: [
          'Under the NSW Small and Medium Enterprise and Regional Procurement Policy, a NSW Health agency can engage a small business directly for goods and services up to $250,000. Aescia Pty Ltd is a registered NSW Government supplier.',
        ],
      },
      { id: 'company', eyebrow: 'Contracting', title: 'An Australian company, with Australian data.', paras: AU_COMPANY_PARAS },
    ],
    related: [{ href: '/au/clinics', label: 'Aescia for Clinics in Australia' }, { href: '/au/faq', label: 'Questions from Australian units' }],
  },
  {
    slug: 'faq',
    navLabel: 'FAQ',
    metaTitle: 'Aescia Health in Australia: frequently asked questions',
    description:
      'What Aescia Health is, who it works with in Australia, which company contracts, where data is stored, what it costs, and how it fits with booking and reporting systems.',
    eyebrow: 'Questions · Australia',
    title: 'Questions from Australian endoscopy units.',
    lede: AU_ONE_LINER,
    usTwin: '/faq',
    sections: [],
    faqs: [
      { q: 'What is Aescia Health?', a: AU_ONE_LINER + ' It is a privately held company operating from Sydney, Australia and Montréal, Canada.' },
      { q: 'Who does Aescia work with in Australia?', a: 'Private day hospitals and endoscopy centres, endoscopy units in private hospitals, and public hospital endoscopy units. Aescia for Hospitals is live at Royal Prince Alfred Hospital in Sydney for the SAFE-Discharge trial. Aescia for Clinics has no customers yet.' },
      { q: 'Which company would we contract with?', a: 'Aescia Pty Ltd, ABN 96 687 840 517, a registered NSW Government supplier.' },
      { q: 'Where is patient data stored?', a: 'In Australia. The SAFE-Discharge trial holds its data in the Amazon Web Services Sydney region through Supabase, under the Australian Privacy Principles.' },
      { q: 'What does it cost?', a: 'Units start with a free pilot measured against their own baseline. After that the fee is one flat yearly amount, sized to the unit\'s procedure volume and fixed for the year. Every term is negotiable.' },
      { q: 'Can a NSW public unit engage Aescia directly?', a: 'Under the NSW Small and Medium Enterprise and Regional Procurement Policy, a NSW Health agency can engage a small business directly for goods and services up to $250,000.' },
      { q: 'Does Aescia replace our booking or endoscopy reporting system?', a: 'No. Aescia runs alongside them and exports each patient\'s answers and confirmations as a structured summary for your records. Live two-way integration with booking systems is not live yet.' },
      { q: 'Does it reduce late cancellations?', a: 'Studies that measured late cancellation directly have not shown a reduction from reminders alone. What Aescia changes is when you find out: a patient who is not ready is known before the day, while the slot can still go to someone who is.' },
    ],
    related: [{ href: '/au', label: 'Aescia in Australia' }, { href: '/au/design-partner', label: 'How an Australian unit starts' }],
  },
  {
    slug: 'endoscopy-late-cancellations',
    metaTitle: 'How can an endoscopy unit reduce late cancellations?',
    description:
      'Most late cancellations on an endoscopy list trace back to something knowable before the day: preparation, a medicine that should have been stopped, or a patient who is not coming. Aescia finds out in the days before, while the slot can still be refilled with a patient who is ready.',
    eyebrow: 'Endoscopy units · Late cancellations',
    title: 'How can an endoscopy unit reduce late cancellations?',
    lede:
      'Most late cancellations on an endoscopy list trace back to something knowable before the day: a patient who has not prepared properly, a medicine that should have been stopped, or a patient who is not coming. Aescia asks about these in the days before the procedure, tells your unit who is not ready while the slot can still be filled, and offers freed slots only to patients who are prepared.',
    note: NO_CUSTOMERS,
    medical: true,
    sections: [
      {
        id: 'why',
        eyebrow: 'Why it matters',
        title: 'The loss is the slot, and it is decided by timing.',
        paras: [
          'A cancellation found out the week before is a slot you can refill. The same cancellation found out on the morning of the list is an empty slot. Studies that measured late cancellation directly have not shown that reminders alone reduce it.',
          'So the lever is when you find out. Aescia moves that moment earlier, then refills the slot from patients who have already confirmed they are ready.',
        ],
      },
      { id: 'how', eyebrow: 'How Aescia helps', title: 'What happens between booking and the list.', steps: STEPS },
      {
        id: 'scope',
        eyebrow: 'What it does not fix',
        title: 'Some cancellations stay.',
        bullets: [
          'Illness on the day.',
          'A list that runs over or an equipment fault.',
          'Clinical decisions to defer a procedure.',
        ],
      },
    ],
    related: [{ href: '/au/colonoscopy-did-not-attend', label: 'Reducing did-not-attend rates' }, { href: '/au/bowel-prep-failure', label: 'Reducing inadequate bowel preparation' }, { href: '/au/design-partner', label: 'How an Australian unit starts' }],
  },
  {
    slug: 'colonoscopy-did-not-attend',
    metaTitle: 'How do you reduce colonoscopy did-not-attend (DNA) rates?',
    description:
      'A patient who does not attend a colonoscopy is often a patient who was not prepared. Two-way messaging and phone contact reduced non-attendance by about a quarter in a meta-analysis of randomised trials (Li 2022). Aescia combines two-way contact with the unit\'s own prep and medication instructions.',
    eyebrow: 'Endoscopy units · Did not attend',
    title: 'How do you reduce colonoscopy did-not-attend rates?',
    lede:
      'A patient who does not attend a colonoscopy is often a patient who was not prepared: they did not start the bowel prep, were unsure about a medicine, or decided too late that they could not go ahead. Aescia gives each patient your unit\'s instructions on a schedule, asks them to confirm they are ready, and shows your nurses who has gone quiet while there is still time to call.',
    note: NO_CUSTOMERS,
    usTwin: '/colonoscopy-no-show-software',
    medical: true,
    sections: [
      {
        id: 'evidence',
        eyebrow: 'The evidence',
        title: 'Two-way contact moves attendance; one-way reminders mostly do not.',
        paras: [
          'A meta-analysis of four randomised trials found a risk ratio for non-attendance of 0.74 (95% confidence interval 0.56 to 0.99), about a quarter fewer missed procedures (Li 2022, International Journal of Colorectal Disease). The trials that moved attendance used two-way messaging or a phone call.',
        ],
      },
      { id: 'how', eyebrow: 'How Aescia helps', title: 'What happens between booking and the list.', steps: STEPS },
    ],
    related: [{ href: '/au/endoscopy-late-cancellations', label: 'Reducing late cancellations' }, { href: '/au/pre-admission', label: 'Pre-admission checks before the day' }, { href: '/au/design-partner', label: 'How an Australian unit starts' }],
  },
  {
    slug: 'bowel-prep-failure',
    metaTitle: 'How do you reduce inadequate bowel preparation before colonoscopy?',
    description:
      'Inadequate bowel preparation is driven by identifiable risk factors (Beran 2024). The Colonoscopy Clinical Care Standard expects part of the dose on the day, 3 to 6 hours before the procedure. Aescia times each patient\'s protocol to their list and checks readiness the night before.',
    eyebrow: 'Endoscopy units · Bowel preparation',
    title: 'How do you reduce inadequate bowel preparation before colonoscopy?',
    lede:
      'Inadequate bowel preparation means a repeated, shortened or abandoned procedure. Aescia sends each patient your unit\'s protocol timed to their own list, including the same-day dose, coaches them through it, and checks readiness the night before, so your nurses know who needs a call before the list starts.',
    note: NO_CUSTOMERS,
    usTwin: '/bowel-prep-software',
    medical: true,
    sections: [
      {
        id: 'evidence',
        eyebrow: 'The evidence',
        title: 'Timing and known risk factors drive preparation quality.',
        paras: [
          'Inadequate bowel preparation is driven by identifiable and addressable risk factors (Beran 2024, meta-analysis of 154 studies, n=358,257).',
          'The Colonoscopy Clinical Care Standard (Australian Commission on Safety and Quality in Health Care, 2025) expects some of the bowel preparation to be taken on the day of the procedure, 3 to 6 hours before the planned start. Instructions written once for every list time make that hard to follow for a patient on an afternoon list, and harder still for a morning one.',
        ],
      },
      { id: 'how', eyebrow: 'How Aescia helps', title: 'What happens between booking and the list.', steps: STEPS },
    ],
    related: [{ href: '/au/colonoscopy-did-not-attend', label: 'Reducing did-not-attend rates' }, { href: '/au/pre-admission', label: 'Pre-admission checks before the day' }, { href: '/au/design-partner', label: 'How an Australian unit starts' }],
  },
  {
    slug: 'pre-admission',
    metaTitle: 'Can pre-admission checks for endoscopy happen before the day?',
    description:
      'Aescia asks each patient the medication, preparation and consent questions before the day, applies the unit\'s rules for GLP-1 receptor agonists, blood thinners and diabetes medicines, and shows nurses which patients need a call.',
    eyebrow: 'Endoscopy units · Pre-admission',
    title: 'Can pre-admission checks for endoscopy happen before the day?',
    lede:
      'Yes. Aescia asks each patient the medication, preparation and consent questions in the days before the procedure, applies your unit\'s rules for GLP-1 receptor agonists, blood thinners and diabetes medicines, and shows your nurses which patients need a call. Patients who are ready need no call at all.',
    note: NO_CUSTOMERS,
    usTwin: '/endoscopy-pre-procedure-workflow',
    medical: true,
    sections: [
      { id: 'how', eyebrow: 'How Aescia helps', title: 'What happens between booking and the list.', steps: STEPS },
      {
        id: 'nurses',
        eyebrow: 'For your nurses',
        title: 'Calls go to the patients who need them.',
        paras: [
          'Your nurses see each patient\'s answers before the day. A patient on a medicine that needs a plan, or one who has not confirmed the prep, is flagged for a call; the rest arrive with their checks already done.',
        ],
      },
    ],
    related: [{ href: '/au/bowel-prep-failure', label: 'Reducing inadequate bowel preparation' }, { href: '/au/endoscopy-late-cancellations', label: 'Reducing late cancellations' }, { href: '/au/design-partner', label: 'How an Australian unit starts' }],
  },
]

export function auPath(slug: string) {
  return slug ? `/au/${slug}` : '/au'
}

export function getAuPage(slug: string) {
  return AU_PAGES.find((p) => p.slug === slug)
}

// US path -> Australian path, for hreflang on the US pages and the visitor redirect.
export const US_TO_AU: Record<string, string> = Object.fromEntries(
  AU_PAGES.filter((p) => p.usTwin).map((p) => [p.usTwin as string, auPath(p.slug)]),
)

export function auAlternates(slug: string) {
  const page = getAuPage(slug)
  const au = auPath(slug)
  const languages: Record<string, string> = { 'en-AU': au }
  if (page?.usTwin) {
    languages['en-US'] = page.usTwin
    languages['x-default'] = page.usTwin
  }
  return { canonical: au, languages }
}

// For a US page with an Australian twin.
export function usAlternates(usPath: string) {
  const au = US_TO_AU[usPath]
  return {
    canonical: usPath,
    languages: au ? { 'en-US': usPath, 'en-AU': au, 'x-default': usPath } : undefined,
  }
}
