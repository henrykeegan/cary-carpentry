import type { Metadata } from 'next'
import Image from 'next/image'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Container from '@/components/Container'
import ContactForm from './ContactForm'

const directionsUrl =
  'https://www.google.com/maps/search/?api=1&query=The+Old+Village+Store%2C+Corston%2C+Malmesbury+SN16+0HJ'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Cary Carpentry and Building to discuss your project. Based in Corston, near Malmesbury, Wiltshire.',
}

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Get in touch"
        title="Start a conversation"
        image="https://images.pexels.com/photos/29854402/pexels-photo-29854402.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
        imageAlt="Cotswold village street"
      />

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 xl:gap-24">
            {/* Contact info */}
            <div className="lg:col-span-4">
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-8">
                How to reach us
              </p>
              <div className="space-y-10">
                <div>
                  <p className="font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
                    Phone
                  </p>
                  <a
                    href="tel:+447585443403"
                    className="font-serif text-2xl text-primary hover:text-accent transition-colors duration-200"
                  >
                    07585 443403
                  </a>
                  <p className="mt-2 font-sans text-xs text-text-muted">
                    Monday–Friday, 7:30am–5:30pm
                  </p>
                </div>

                <div>
                  <p className="font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
                    Email
                  </p>
                  <a
                    href="mailto:rich@carycarpentryandbuilding.co.uk"
                    className="font-serif text-lg text-primary hover:text-accent transition-colors duration-200"
                  >
                    rich@carycarpentryandbuilding.co.uk
                  </a>
                  <p className="mt-2 font-sans text-xs text-text-muted">
                    We aim to respond within one business day
                  </p>
                </div>

                <div>
                  <p className="font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
                    Based in
                  </p>
                  <p className="font-serif text-lg text-primary">
                    The Old Village Store, Corston,
                    <br />
                    Malmesbury, SN16 0HJ
                  </p>
                  <p className="mt-2 font-sans text-xs text-text-muted leading-relaxed">
                    We work across Wiltshire and Gloucestershire.
                  </p>
                </div>

                <div className="border-t border-stone-200 pt-8">
                  <p className="font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-4">
                    What to expect
                  </p>
                  <ul className="space-y-3">
                    {[
                      'We respond to all enquiries personally',
                      'Initial site visits are free of charge',
                      'Quotations are detailed and fixed-price where possible',
                      'We are honest about our availability',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2 w-3 h-px bg-accent flex-shrink-0" />
                        <p className="font-sans text-sm text-text-muted leading-relaxed">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-8">
                Send us a message
              </p>
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>

      {/* Map: the image is centred on the business, so the pin sits at its midpoint */}
      <section aria-label="Where to find us" className="relative h-[420px] lg:h-[480px] overflow-hidden bg-stone-200">
        <Image
          src="/images/map-corston.jpg"
          alt="Map showing The Old Village Store in Corston, south of Malmesbury"
          fill
          className="object-cover"
          sizes="(max-width: 932px) 932px, 100vw"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 32 42"
          className="absolute left-1/2 top-1/2 w-10 -translate-x-1/2 -translate-y-full drop-shadow-md"
        >
          <path
            d="M16 0C7.2 0 0 7.1 0 15.9 0 27.8 16 42 16 42s16-14.2 16-26.1C32 7.1 24.8 0 16 0Z"
            className="fill-primary"
          />
          <circle cx="16" cy="16" r="6" className="fill-accent" />
        </svg>
        <div className="absolute left-6 top-6 lg:left-12 lg:top-12 bg-background px-6 py-5 shadow-md">
          <p className="font-serif text-lg text-primary leading-snug">
            The Old Village Store, Corston
            <br />
            Malmesbury, SN16 0HJ
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-sans text-sm text-primary underline underline-offset-4 hover:text-accent transition-colors duration-200"
          >
            Open in Google Maps
          </a>
        </div>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-0 right-0 bg-background px-2 py-1 font-sans text-xs text-text-main hover:underline"
        >
          © OpenStreetMap contributors
        </a>
      </section>
    </>
  )
}
