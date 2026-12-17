import type { Metadata } from 'next'
import Image from 'next/image'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Container from '@/components/Container'
import CTASection from '@/components/CTA'

export const metadata: Metadata = {
  title: 'How We Work',
  description:
    'Our straightforward process — from initial consultation through to handover. Honest building work in Wiltshire and Gloucestershire.',
}

const steps = [
  {
    number: '01',
    title: 'Initial consultation',
    subtitle: 'We come to you',
    image: 'https://images.pexels.com/photos/29854371/pexels-photo-29854371.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80',
    imageAlt: 'Cotswold stone building with blossom',
    body: [
      'Every project starts with a conversation. We visit your property — at no charge — to see the space, understand what you are trying to achieve, and give you our honest assessment of what is feasible.',
      'We ask a lot of questions at this stage. The more we understand about how you live and what you value, the better we can tailor our approach. We are also direct about constraints: budget, planning, structural limitations.',
      'At the end of the visit, we give you a clear sense of indicative costs and next steps — so you are never left wondering.',
    ],
  },
  {
    number: '02',
    title: 'Proposal & agreement',
    subtitle: 'Complete clarity upfront',
    image: 'https://images.pexels.com/photos/29854355/pexels-photo-29854355.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80',
    imageAlt: 'Cotswold stone building with arched entrance',
    body: [
      'Following the site visit, we produce a detailed, itemised quotation. This is not a rough estimate — it is a full breakdown of every element of the work, including materials, labour, and any specialist subcontractors.',
      'We do not use vague provisional sums or hidden contingency allowances. Where there is genuine uncertainty (for example, in the condition of existing fabric), we identify it clearly and explain how we propose to manage it.',
      'Once you are happy with the proposal, we agree a programme of works and ask for a formal instruction to proceed. We do not require a large upfront deposit.',
    ],
  },
  {
    number: '03',
    title: 'The build',
    subtitle: 'On site, on time',
    image: 'https://images.pexels.com/photos/29854360/pexels-photo-29854360.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80',
    imageAlt: 'Cotswold high street stone buildings',
    body: [
      'We start when we say we will start. Our team is on site every scheduled working day, and Richard is reachable throughout the project.',
      'We keep you updated on progress with weekly written updates and flag any issues as soon as they arise — not as a surprise on completion. Where a decision is needed, we explain the options clearly and promptly.',
      'Our sites are kept tidy and secured at the end of each day. We work considerate hours and always treat your home with respect.',
    ],
  },
  {
    number: '04',
    title: 'Completion & aftercare',
    subtitle: 'The final mile matters',
    image: 'https://images.pexels.com/photos/26821270/pexels-photo-26821270.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80',
    imageAlt: 'Completed Cotswold stone cottage with garden',
    body: [
      'Before we consider a project complete, we carry out a systematic snag check with you present. Any items on the list are addressed before final sign-off — not deferred.',
      'We provide all relevant documentation on completion: Building Regulations certificates, warranties, operation manuals for any installed equipment.',
      'We remain available after handover. Small queries, follow-up works, or advice on maintenance — we answer quickly and do not disappear once the final invoice is paid.',
    ],
  },
]

export default function HowWeWorkPage() {
  return (
    <>
      <Hero
        eyebrow="Our process"
        title="A process built on clarity"
        subtitle="We believe good building work starts long before any tools come out — with honest conversations, clear proposals, and shared expectations."
        image="https://images.pexels.com/photos/18381494/pexels-photo-18381494.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
        imageAlt="Castle Combe Cotswold village"
      />

      {/* Steps */}
      {steps.map((step, index) => (
        <section
          key={step.number}
          className={index % 2 === 0 ? 'bg-background' : 'bg-background-dark'}
        >
          <div
            className={`grid grid-cols-1 lg:grid-cols-2 min-h-[600px] ${
              index % 2 !== 0 ? 'lg:[direction:rtl]' : ''
            }`}
          >
            {/* Image */}
            <div className={`relative aspect-[4/3] lg:aspect-auto ${index % 2 !== 0 ? 'lg:[direction:ltr]' : ''}`}>
              <Image
                src={step.image}
                alt={step.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Text */}
            <div className={`flex items-center px-8 py-16 lg:px-16 lg:py-24 ${index % 2 !== 0 ? 'lg:[direction:ltr]' : ''}`}>
              <div className="max-w-lg">
                <p className="font-serif text-6xl font-light text-accent/40 mb-2">
                  {step.number}
                </p>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-4">
                  {step.subtitle}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-light text-primary leading-tight text-balance">
                  {step.title}
                </h2>
                <div className="mt-8 space-y-4">
                  {step.body.map((paragraph, i) => (
                    <p
                      key={i}
                      className="font-sans text-sm lg:text-base text-text-muted leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Commitment strip */}
      <Section dark>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold-400 mb-6">
                Our commitment
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-white leading-tight text-balance">
                What you can always expect from us
              </h2>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  'A named contact for the duration of your project',
                  'Weekly progress updates without having to ask',
                  'Transparent pricing with no surprise extras',
                  'An experienced, insured team on site',
                  'Materials sourced responsibly and to specification',
                  'A thorough snag process before final sign-off',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <span className="mt-1 w-4 h-px bg-accent flex-shrink-0" />
                    <p className="font-sans text-sm text-stone-300 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CTASection
        eyebrow="Get in touch"
        title="Ready to discuss your project?"
        subtitle="Get in touch to arrange a free site visit and no-obligation quotation."
        primaryHref="/contact"
        primaryLabel="Contact Us"
        secondaryHref="/portfolio"
        secondaryLabel="View Our Work"
      />
    </>
  )
}
