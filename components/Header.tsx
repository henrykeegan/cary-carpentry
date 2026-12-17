'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-stone-200">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 group">
            <Image
              src="/logo.jpg"
              alt="Cary Carpentry and Building"
              width={52}
              height={52}
              className="rounded-full flex-shrink-0"
              priority
            />
            <span className="hidden sm:block font-sans text-[11px] tracking-[0.18em] uppercase text-primary group-hover:text-accent transition-colors duration-200 leading-tight">
              Cary Carpentry<br />and Building
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'font-sans text-sm tracking-[0.08em] uppercase transition-colors duration-200',
                  pathname === link.href
                    ? 'text-accent'
                    : 'text-primary hover:text-accent'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col justify-center gap-[5px] w-10 h-10 rounded-sm border border-stone-300 items-center"
            aria-label="Toggle menu"
          >
            <span
              className={clsx(
                'block w-5 h-0.5 bg-primary transition-all duration-300 origin-center',
                menuOpen && 'rotate-45 translate-y-[7px]'
              )}
            />
            <span
              className={clsx(
                'block w-5 h-0.5 bg-primary transition-all duration-300',
                menuOpen && 'opacity-0'
              )}
            />
            <span
              className={clsx(
                'block w-5 h-0.5 bg-primary transition-all duration-300 origin-center',
                menuOpen && '-rotate-45 -translate-y-[7px]'
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={clsx(
          'lg:hidden overflow-hidden transition-all duration-300 bg-background border-b border-stone-200',
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <nav className="px-6 py-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={clsx(
                'font-sans text-sm tracking-[0.08em] uppercase transition-colors duration-200',
                pathname === link.href ? 'text-accent' : 'text-primary'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
