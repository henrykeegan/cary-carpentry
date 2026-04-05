import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Container from '@/components/Container'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Cary Carpentry & Building to discuss your project. Based in Castle Cary, Somerset.',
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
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
                    href="tel:+441234567890"
                    className="font-serif text-2xl text-primary hover:text-accent transition-colors duration-200"
                  >
                    01234 567 890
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
                    href="mailto:hello@carycarpentry.co.uk"
                    className="font-serif text-lg text-primary hover:text-accent transition-colors duration-200"
                  >
                    hello@carycarpentry.co.uk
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
                    Castle Cary, Somerset
                  </p>
                  <p className="mt-2 font-sans text-xs text-text-muted leading-relaxed">
                    We work across Somerset, Dorset, Wiltshire, and the surrounding counties.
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

      {/* Map placeholder */}
      <div className="bg-stone-200 h-80 flex items-center justify-center">
        <div className="text-center">
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-text-muted mb-2">
            Castle Cary, Somerset BA7
          </p>
          <p className="font-sans text-sm text-text-muted">
            Serving Somerset and South West England
          </p>
        </div>
      </div>
    </>
  )
}
