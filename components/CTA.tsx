import Link from 'next/link'
import clsx from 'clsx'

interface CTAProps {
  href: string
  label: string
  variant?: 'primary' | 'outline' | 'ghost'
  className?: string
}

export function CTAButton({ href, label, variant = 'primary', className }: CTAProps) {
  return (
    <Link
      href={href}
      className={clsx(
        'inline-flex items-center gap-3 font-sans text-xs tracking-[0.2em] uppercase transition-all duration-200',
        variant === 'primary' &&
          'bg-accent text-white px-8 py-4 hover:bg-gold-500',
        variant === 'outline' &&
          'border border-primary text-primary px-8 py-4 hover:bg-primary hover:text-white',
        variant === 'ghost' &&
          'text-accent hover:text-gold-500 underline-offset-4 hover:underline',
        className
      )}
    >
      {label}
      <span className="text-base leading-none">→</span>
    </Link>
  )
}

interface CTASectionProps {
  eyebrow?: string
  title: string
  subtitle?: string
  primaryHref: string
  primaryLabel: string
  secondaryHref?: string
  secondaryLabel?: string
  dark?: boolean
}

export default function CTASection({
  eyebrow,
  title,
  subtitle,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  dark,
}: CTASectionProps) {
  return (
    <section
      className={clsx(
        'py-24 lg:py-32',
        dark ? 'bg-slate-800' : 'bg-primary'
      )}
    >
      <div className="max-w-8xl mx-auto px-6 lg:px-12 text-center">
        {eyebrow && (
          <p className="font-sans text-xs tracking-[0.25em] uppercase text-gold-400 mb-8">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-4xl lg:text-6xl font-light text-white leading-tight text-balance max-w-3xl mx-auto">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-6 font-sans text-base text-stone-300 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-3 bg-accent text-white font-sans text-xs tracking-[0.2em] uppercase px-10 py-5 hover:bg-gold-500 transition-colors duration-200"
          >
            {primaryLabel}
            <span className="text-base leading-none">→</span>
          </Link>
          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-3 border border-stone-500 text-stone-200 font-sans text-xs tracking-[0.2em] uppercase px-10 py-5 hover:border-white hover:text-white transition-colors duration-200"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
