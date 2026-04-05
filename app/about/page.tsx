import type { Metadata } from 'next'
import Image from 'next/image'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Container from '@/components/Container'
import CTASection from '@/components/CTA'
import { CTAButton } from '@/components/CTA'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Cary Carpentry & Building — a small, experienced team of carpenters and builders based in Castle Cary, Somerset.',
}

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="Who we are"
        title="A craft-led building company"
        image="https://images.pexels.com/photos/11238596/pexels-photo-11238596.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
        imageAlt="Cotswold manor house"
      />

      {/* Story */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-8">
                Our story
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-primary leading-tight text-balance">
                Started with a workbench. Built on trust.
              </h2>

              <div className="mt-8 space-y-5 font-sans text-sm lg:text-base text-text-muted leading-relaxed">
                <p>
                  Cary Carpentry & Building was founded by Richard Cary in 2006
                  after fifteen years working on high-end residential projects
                  across Somerset and Dorset. The intention was always to build a
                  small practice with a strong reputation — not to chase volume.
                </p>
                <p>
                  Today, the team consists of five experienced craftsmen: two
                  joiners, two general builders, and a site manager. We cover
                  everything from bespoke furniture to full extensions and whole-home
                  renovations, but we work on a relatively small number of projects
                  at any one time.
                </p>
                <p>
                  Our clients tend to be homeowners who care deeply about the
                  quality of their homes and want a building team they can actually
                  trust. Many of our commissions come through word of mouth, and we
                  are proud of the long-term relationships we maintain.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/14337012/pexels-photo-14337012.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80"
                  alt="Cotswold stone manor house"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/10 -z-10" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section stone>
        <Container>
          <div className="max-w-2xl mb-16">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
              How we work
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-primary leading-tight text-balance">
              Values that guide every decision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: 'Honesty above all',
                body: 'We give honest advice, honest quotes, and honest timelines. If something is not feasible or cost-effective, we say so — even if it means losing the job.',
              },
              {
                title: 'Craft, not speed',
                body: 'We build at the pace that good work requires. We would rather take an extra day on a detail than rush a finish that will be visible for the next thirty years.',
              },
              {
                title: 'Communication',
                body: 'Our clients always know where they stand. We send weekly updates, flag issues as soon as they arise, and return calls and messages promptly.',
              },
              {
                title: 'Respect for homes',
                body: 'We treat clients\' homes with care. Sites are kept tidy, dust is managed, and the team always works considerate hours.',
              },
              {
                title: 'Long-term thinking',
                body: 'We recommend materials and methods that will perform well over time — not just on the day of handover. Good buildings are built to outlast their owners.',
              },
              {
                title: 'Local sourcing',
                body: 'Where possible, we source materials locally — Somerset oak, local stone, and tradesmens\' supplies from regional merchants who we have worked with for years.',
              },
            ].map((value) => (
              <div key={value.title} className="border-t border-stone-300 pt-8">
                <h3 className="font-serif text-xl font-medium text-primary mb-4">
                  {value.title}
                </h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Portfolio link */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/31990436/pexels-photo-31990436.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80"
                alt="Cotswold village"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
                Our work
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-primary leading-tight text-balance">
                See what we have built
              </h2>
              <p className="mt-6 font-sans text-sm lg:text-base text-text-muted leading-relaxed max-w-md">
                Browse our portfolio of completed projects — extensions, renovations, bespoke joinery, and new builds across Somerset and South West England.
              </p>
              <div className="mt-10">
                <CTAButton href="/portfolio" label="View Portfolio" variant="primary" />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Accreditations */}
      <Section stone tight>
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-text-muted">
              Accreditations & affiliations
            </p>
            <div className="flex flex-wrap gap-12 items-center">
              {['CSCS Certified', 'FMB Member', 'Fully Insured', 'NHBC Registered'].map((item) => (
                <div key={item} className="text-center">
                  <div className="w-16 h-16 border border-stone-300 flex items-center justify-center mb-2 mx-auto">
                    <span className="font-sans text-[10px] tracking-widest uppercase text-text-muted text-center leading-tight px-1">
                      {item.split(' ')[0]}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-text-muted">{item}</p>
                </div>
              ))}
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
