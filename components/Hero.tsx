import Image from 'next/image'
import clsx from 'clsx'

interface HeroProps {
  title: string
  subtitle?: string
  eyebrow?: string
  image: string
  imageAlt: string
  tall?: boolean
  children?: React.ReactNode
  overlay?: boolean
}

export default function Hero({
  title,
  subtitle,
  eyebrow,
  image,
  imageAlt,
  tall,
  children,
  overlay = true,
}: HeroProps) {
  return (
    <div
      className={clsx(
        'relative flex items-end',
        tall
          ? 'min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)]'
          : 'min-h-[60vh] lg:min-h-[70vh]'
      )}
    >
      {/* Background image */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
      )}

      {/* Content */}
      <div className="relative z-10 w-full max-w-8xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        {eyebrow && (
          <p className="font-sans text-xs tracking-[0.25em] uppercase text-stone-300 mb-6">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-5xl lg:text-7xl xl:text-8xl font-light text-white leading-none tracking-tight max-w-4xl text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 font-sans text-base lg:text-lg text-stone-300 max-w-xl leading-relaxed">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
  )
}
