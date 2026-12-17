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
    'Learn about Cary Carpentry and Building — a small, experienced team of carpenters and builders based in Corston, near Malmesbury, Wiltshire.',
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
                  Cary Carpentry and Building was founded by Richard Cary in 2020
                  after fifteen years working on high-end residential projects.
                  The intention was always to build a
                  small practice with a strong reputation — not to chase volume.
                </p>
                <p>
                  We cover everything from bespoke furniture to full extensions and whole-home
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
                  src="/images/portfolio/village-shop-conversion/04-fireplace.jpg"
                  alt="Fireplace in reclaimed brick with an oak beam"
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
                body: 'Where possible, we source materials locally — timber, local stone, and tradesmens\' supplies from regional merchants who we have worked with for years.',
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
                src="/images/portfolio/garden-studio-shed/hero.jpg"
                alt="Timber-clad garden studio with sliding doors"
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
                Browse photographs of our recent projects, from a listed shop front in Tetbury to garden studios and outdoor joinery.
              </p>
              <div className="mt-10">
                <CTAButton href="/portfolio" label="View Portfolio" variant="primary" />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Trade membership */}
      <Section stone tight>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center gap-8">
            <Image
              src="/images/fmb-logo.png"
              alt="Federation of Master Builders"
              width={231}
              height={139}
              className="w-40 h-auto"
            />
            <p className="font-serif text-2xl font-light text-primary leading-snug text-balance">
              We are a member of the Federation of Master Builders.
            </p>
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
