import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Container from '@/components/Container'
import CTASection from '@/components/CTA'
import { CTAButton } from '@/components/CTA'
import { getPortfolioProjects, getServices } from '@/lib/content'

export default async function HomePage() {
  const projects = await getPortfolioProjects()
  const services = getServices()
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3)
  const featuredServices = services.slice(0, 3)

  return (
    <>
      {/* Hero */}
      <Hero
        title="Built with care. Built to last."
        subtitle="Cary Carpentry & Building delivers premium craftsmanship across carpentry, extensions, and renovation projects."
        image="https://images.pexels.com/photos/31990436/pexels-photo-31990436.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
        imageAlt="Cotswold village panorama"
      >
        <CTAButton href="/portfolio" label="View Our Work" variant="primary" />
      </Hero>

      {/* Intro */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-8">
                About the company
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-light text-primary leading-tight text-balance">
                Rooted in the South West, committed to quality
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-20">
              <div className="space-y-5 font-sans text-base text-text-muted leading-relaxed max-w-xl">
                <p>
                  We are a small, experienced team of carpenters and builders based
                  in Castle Cary, Somerset. We work on a selective range of projects
                  each year — extensions, renovations, and bespoke joinery — giving
                  each one the time and attention it deserves.
                </p>
                <p>
                  Our approach is straightforward: honest pricing, clear
                  communication, and a standard of finish that we would be happy to
                  have in our own homes. We do not subcontract our core trades to
                  unknown parties, and we are always on site.
                </p>
              </div>
              <div className="mt-10">
                <CTAButton href="/about" label="Our Story" variant="outline" />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats bar */}
      <div className="bg-primary py-16">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-600">
            {[
              { value: '18+', label: 'Years experience' },
              { value: '200+', label: 'Projects completed' },
              { value: '100%', label: 'Client satisfaction' },
              { value: 'CSCS', label: 'Fully accredited' },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:px-8">
                <p className="font-serif text-4xl lg:text-5xl font-light text-accent">
                  {stat.value}
                </p>
                <p className="mt-2 font-sans text-xs tracking-[0.15em] uppercase text-stone-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Services */}
      <Section stone>
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
                What we do
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-primary leading-tight text-balance max-w-lg">
                Craftsmanship across every discipline
              </h2>
            </div>
            <CTAButton href="/services" label="All Services" variant="ghost" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div key={service.slug} className="group">
                <div className="relative aspect-[3/2] overflow-hidden mb-6">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="font-serif text-2xl font-light text-primary mb-3">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured projects */}
      <Section>
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
                Recent work
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-primary leading-tight text-balance max-w-lg">
                Selected projects
              </h2>
            </div>
            <CTAButton href="/portfolio" label="View All Projects" variant="ghost" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className={`group block ${index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`}
              >
                <div
                  className={`relative overflow-hidden ${
                    index === 0 ? 'aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]' : 'aspect-[4/3]'
                  }`}
                >
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes={index === 0 ? '(max-width: 1024px) 100vw, 66vw' : '33vw'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-light text-primary group-hover:text-accent transition-colors duration-200">
                      {project.title}
                    </h3>
                    <span className="font-sans text-xs text-text-muted">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-xs text-text-muted">
                    {project.location} · {project.type}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* How we work summary */}
      <Section stone>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
                Our process
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-primary leading-tight text-balance">
                How we approach every project
              </h2>
              <div className="mt-10">
                <CTAButton href="/how-we-work" label="Learn More" variant="outline" />
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  {
                    number: '01',
                    title: 'Initial consultation',
                    body: 'We visit your property to understand the project, listen carefully to what you need, and give you an honest assessment of what is feasible.',
                  },
                  {
                    number: '02',
                    title: 'Detailed proposal',
                    body: 'We produce a clear, itemised quotation — no hidden extras, no ambiguous allowances. You know exactly what you are getting.',
                  },
                  {
                    number: '03',
                    title: 'Careful execution',
                    body: 'We manage the programme and keep you informed. Our team is on site every day that work is scheduled.',
                  },
                  {
                    number: '04',
                    title: 'Handover & aftercare',
                    body: 'We carry out a thorough snag check before handover and remain available for any follow-up questions.',
                  },
                ].map((step) => (
                  <div key={step.number} className="border-t border-stone-300 pt-8">
                    <p className="font-serif text-4xl font-light text-accent mb-4">
                      {step.number}
                    </p>
                    <h3 className="font-serif text-xl font-medium text-primary mb-3">
                      {step.title}
                    </h3>
                    <p className="font-sans text-sm text-text-muted leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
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
