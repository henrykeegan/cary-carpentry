import type { Metadata } from 'next'
import Section from '@/components/Section'
import Container from '@/components/Container'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Cary Carpentry and Building.',
}

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Page header */}
      <div className="bg-primary pt-16 pb-16 lg:pt-20 lg:pb-20">
        <Container narrow>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold-400 mb-6">
            Legal
          </p>
          <h1 className="font-serif text-5xl lg:text-6xl font-light text-white leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 font-sans text-sm text-stone-400">
            Last updated: December 2026
          </p>
        </Container>
      </div>

      <Section>
        <Container narrow>
          <div className="prose max-w-none space-y-10">
            {[
              {
                title: '1. Who we are',
                content:
                  'Cary Carpentry and Building Ltd ("we", "our", "us") is a building and carpentry company registered in England and Wales. Registered address: The Old Village Store, Corston, Malmesbury, SN16 0HJ. Company number: 16243049. We are the data controller for the personal data described in this policy.',
              },
              {
                title: '2. What data we collect',
                content:
                  'When you contact us via our website contact form, we collect your name, email address, phone number (if provided), project location, and the details of your enquiry. We do not collect any data automatically from visitors to this website, and we do not use cookies.',
              },
              {
                title: '3. How we use your data',
                content:
                  'We use your contact details solely to respond to your enquiry and to follow up as necessary in relation to potential or ongoing projects. We do not use your data for marketing purposes and we do not sell it or share it with third parties, except where required by law. Messages sent through our contact form are delivered to us by an email service provider, Resend, which processes them on our behalf and may do so outside the UK.',
              },
              {
                title: '4. How long we keep your data',
                content:
                  'We retain enquiry data for 12 months. If a project proceeds, relevant contact and project information may be retained for up to 7 years in accordance with our legal and insurance obligations. After this period, data is securely deleted.',
              },
              {
                title: '5. Your rights',
                content:
                  'You have the right to access the personal data we hold about you, to request its correction or deletion, and to object to or restrict its processing. To exercise any of these rights, please contact us at rich@carycarpentryandbuilding.co.uk.',
              },
              {
                title: '6. Security',
                content:
                  'We take reasonable technical and organisational measures to protect your personal data. Our website uses HTTPS encryption for all data in transit.',
              },
              {
                title: '7. Contact',
                content:
                  'If you have questions about this policy or wish to exercise your rights, please email rich@carycarpentryandbuilding.co.uk or write to us at our registered address. If you are not satisfied with our response, you have the right to complain to the Information Commissioner\'s Office (ICO) at ico.org.uk.',
              },
            ].map((section) => (
              <div key={section.title} className="border-t border-stone-200 pt-8">
                <h2 className="font-serif text-2xl font-medium text-primary mb-4">
                  {section.title}
                </h2>
                <p className="font-sans text-sm lg:text-base text-text-muted leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
