import type { Metadata } from 'next'
import Image from 'next/image'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Container from '@/components/Container'
import CTASection from '@/components/CTA'
import { CTAButton } from '@/components/CTA'
import { getServices } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Bespoke carpentry, extensions, renovations, new builds, and joinery across Somerset and South West England.',
}

export default function ServicesPage() {
  const services = getServices()

  return (
    <>
      <Hero
        eyebrow="What we offer"
        title="Every trade. One standard."
        subtitle="From a single bespoke cabinet to a full extension — the same level of care and craft applies to every commission."
        image="https://images.pexels.com/photos/26821270/pexels-photo-26821270.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
        imageAlt="Cotswold stone cottage with roses"
      />

      {/* Services */}
      {services.map((service, index) => (
        <section
          key={service.slug}
          className={`${index % 2 === 0 ? 'bg-background' : 'bg-background-dark'}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
            {/* Image */}
            <div
              className={`relative aspect-[4/3] lg:aspect-auto order-first ${
                index % 2 !== 0 ? 'lg:order-last' : ''
              }`}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Text */}
            <div className="flex items-center px-8 py-16 lg:px-16 lg:py-20">
              <div className="max-w-lg">
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-light text-primary leading-tight text-balance">
                  {service.title}
                </h2>
                <p className="mt-6 font-sans text-sm lg:text-base text-text-muted leading-relaxed">
                  {service.longDescription}
                </p>
                <ul className="mt-8 space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 font-sans text-sm text-text-muted"
                    >
                      <span className="w-4 h-px bg-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ strip */}
      <Section stone>
        <Container narrow>
          <div className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
              Common questions
            </p>
            <h2 className="font-serif text-4xl font-light text-primary leading-tight">
              What you may want to know
            </h2>
          </div>
          <div className="space-y-8">
            {[
              {
                q: 'Do you take on small projects?',
                a: 'Yes. We work on standalone joinery commissions as well as larger build projects. If you have a specific piece of furniture or a single room in mind, we are happy to quote.',
              },
              {
                q: 'Do you work across the whole South West?',
                a: 'Our main area is Somerset and the surrounding counties. We occasionally take on projects further afield for repeat clients or particularly interesting commissions.',
              },
              {
                q: 'Do you manage planning applications?',
                a: 'We can advise on planning matters and refer you to architects and planning consultants we work with regularly. For straightforward permitted development projects, we can often proceed without formal planning permission.',
              },
              {
                q: 'Are you fully insured?',
                a: 'Yes. We carry full public liability insurance and employer\'s liability insurance. Certificates are available on request.',
              },
            ].map((item) => (
              <div key={item.q} className="border-t border-stone-300 pt-8">
                <h3 className="font-serif text-xl font-medium text-primary mb-4">
                  {item.q}
                </h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  {item.a}
                </p>
              </div>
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
        secondaryHref="/portfolio"
        secondaryLabel="View Our Work"
      />
    </>
  )
}
