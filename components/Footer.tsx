import Link from 'next/link'

const links = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-stone-300">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <span className="font-serif text-2xl font-medium text-white tracking-wide">
                Cary Building & Carpentry
              </span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-stone-400 max-w-xs">
              Precision craftsmanship and honest building work across South West
              England. From bespoke joinery to full extensions — built to last.
            </p>
            <div className="mt-8">
              <p className="font-sans text-xs tracking-[0.15em] uppercase text-stone-500 mb-3">
                Get in touch
              </p>
              <a
                href="tel:+441234567890"
                className="font-serif text-xl text-white hover:text-accent transition-colors duration-200"
              >
                01234 567 890
              </a>
              <br />
              <a
                href="mailto:hello@carycarpentry.co.uk"
                className="font-sans text-sm text-stone-400 hover:text-accent transition-colors duration-200 mt-1 inline-block"
              >
                hello@carycarpentry.co.uk
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone-500 mb-6">
              Company
            </p>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-stone-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-sans text-xs text-stone-600">
            © {new Date().getFullYear()} Cary Carpentry & Building Ltd. All
            rights reserved.
          </p>
          <p className="font-sans text-xs text-stone-600">
            Registered in England & Wales · No. 12345678
          </p>
        </div>
      </div>
    </footer>
  )
}
