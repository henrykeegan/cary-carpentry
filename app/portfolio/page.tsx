import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Container from '@/components/Container'
import CTASection from '@/components/CTA'
import { getPortfolioProjects } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Selected projects from Cary Carpentry and Building: heritage restoration, renovations, extensions, and garden buildings.',
}

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects()

  return (
    <>
      <Hero
        eyebrow="Our work"
        title="Projects we are proud of"
        image="/images/portfolio/bespoke-garden-structures/hero.jpg"
        imageAlt="Timber trellis and garden gate above a stone wall"
      />

      <Section>
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
                Selected work
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-primary leading-tight text-balance max-w-lg">
                Our work, photographed on site
              </h2>
            </div>
            <p className="font-sans text-sm text-text-muted max-w-xs leading-relaxed">
              Restoration, renovations, extensions, and garden buildings
            </p>
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group block"
              >
                <div className="relative aspect-[3/2] overflow-hidden mb-5">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-300" />
                </div>
                <div className="border-t border-stone-200 pt-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-xl font-light text-primary group-hover:text-accent transition-colors duration-200">
                      {project.title}
                    </h3>
                    <span className="font-sans text-xs text-text-muted flex-shrink-0 pt-1">
                      {project.year}
                    </span>
                  </div>
                  {project.location && (
                    <p className="mt-1 font-sans text-xs text-text-muted">
                      {project.location}
                    </p>
                  )}
                  <p className="mt-3 font-sans text-xs tracking-[0.1em] uppercase text-accent">
                    {project.type}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        eyebrow="Get in touch"
        title="Ready to discuss your project?"
        subtitle="Get in touch to arrange a free site visit and no-obligation quotation."
        primaryHref="/contact"
        primaryLabel="Contact Us"
        secondaryHref="/about"
        secondaryLabel="About Us"
      />
    </>
  )
}
