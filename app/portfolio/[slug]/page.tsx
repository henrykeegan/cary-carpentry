import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Section from '@/components/Section'
import Container from '@/components/Container'
import CTASection from '@/components/CTA'
import { CTAButton } from '@/components/CTA'
import { getPortfolioProject, getPortfolioProjects } from '@/lib/content'

const galleryLayouts = {
  full: {
    item: 'sm:col-span-6',
    frame: 'aspect-[4/3] sm:aspect-[16/9]',
    sizes: '(max-width: 1408px) 100vw, 1312px',
  },
  half: {
    item: 'sm:col-span-3',
    frame: 'aspect-[4/3]',
    sizes: '(max-width: 640px) 100vw, 50vw',
  },
  third: {
    item: 'sm:col-span-2',
    frame: 'aspect-[3/4]',
    sizes: '(max-width: 640px) 100vw, 33vw',
  },
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const projects = await getPortfolioProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getPortfolioProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.excerpt,
  }
}

export default async function PortfolioProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getPortfolioProject(slug)
  if (!project) notFound()

  const allProjects = await getPortfolioProjects()
  const related = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2)

  return (
    <>
      {/* Hero */}
      <div className="relative min-h-[60vh] lg:min-h-[75vh] flex items-end">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
        <div className="relative z-10 w-full max-w-8xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.15em] uppercase text-stone-300 hover:text-white transition-colors mb-8"
          >
            <span>←</span> All Projects
          </Link>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold-400 mb-4">
            {project.type}
          </p>
          <h1 className="font-serif text-5xl lg:text-7xl xl:text-8xl font-light text-white leading-none tracking-tight max-w-4xl">
            {project.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-6 font-sans text-sm text-stone-300">
            {[project.location, project.year].filter(Boolean).join(' · ')}
          </div>
        </div>
      </div>

      {/* Project info */}
      <Section stone>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-7">
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
                About this project
              </p>
              <p className="font-serif text-2xl lg:text-3xl font-light text-primary leading-relaxed text-balance">
                {project.description}
              </p>
            </div>
            <div className="lg:col-span-5 lg:pt-14">
              <div className="space-y-6">
                {[
                  { label: 'Location', value: project.location },
                  { label: 'Project type', value: project.type },
                  { label: 'Completed', value: project.year },
                ].filter((item) => item.value).map((item) => (
                  <div key={item.label} className="border-t border-stone-300 pt-6">
                    <p className="font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-2">
                      {item.label}
                    </p>
                    <p className="font-serif text-lg text-primary">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Image gallery */}
      {project.images.length > 0 && (
        <Section>
          <Container>
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-x-4 gap-y-8">
              {project.images.map((image) => {
                const layout = galleryLayouts[image.layout]
                return (
                  <figure key={image.src} className={layout.item}>
                    <div className={`relative overflow-hidden ${layout.frame}`}>
                      <Image
                        src={image.src}
                        alt={image.caption || project.title}
                        fill
                        className="object-cover"
                        sizes={layout.sizes}
                      />
                    </div>
                    {image.caption && (
                      <figcaption className="mt-3 font-sans text-sm text-text-muted leading-relaxed">
                        {image.caption}
                      </figcaption>
                    )}
                  </figure>
                )
              })}
            </div>
          </Container>
        </Section>
      )}

      {/* Extended description */}
      {project.contentHtml && (
        <Section stone>
          <Container narrow>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-8">
              Project notes
            </p>
            <div
              className="prose prose-lg max-w-none font-sans text-text-muted leading-relaxed space-y-5 [&>p]:text-base [&>p]:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: project.contentHtml }}
            />
          </Container>
        </Section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <Section>
          <Container>
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-serif text-3xl font-light text-primary">
                More projects
              </h2>
              <CTAButton href="/portfolio" label="View All" variant="ghost" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((project) => (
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
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-light text-primary group-hover:text-accent transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs text-text-muted">
                    {[project.location, project.type, project.year].filter(Boolean).join(' · ')}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}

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
