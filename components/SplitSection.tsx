import Image from 'next/image'
import clsx from 'clsx'

interface SplitSectionProps {
  image: string
  imageAlt: string
  eyebrow?: string
  title: string
  body: React.ReactNode
  reverse?: boolean
  children?: React.ReactNode
}

export default function SplitSection({
  image,
  imageAlt,
  eyebrow,
  title,
  body,
  reverse,
  children,
}: SplitSectionProps) {
  return (
    <div
      className={clsx(
        'grid grid-cols-1 lg:grid-cols-2 gap-0',
        reverse && 'lg:[direction:rtl]'
      )}
    >
      {/* Image */}
      <div
        className={clsx(
          'relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]',
          reverse && 'lg:[direction:ltr]'
        )}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {/* Text */}
      <div
        className={clsx(
          'flex items-center bg-background-dark lg:[direction:ltr]',
          reverse && 'lg:[direction:ltr]'
        )}
      >
        <div className="px-8 py-16 lg:px-16 lg:py-20 max-w-lg">
          {eyebrow && (
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-6">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-light text-primary leading-tight text-balance">
            {title}
          </h2>
          <div className="mt-6 font-sans text-sm lg:text-base text-text-muted leading-relaxed space-y-4">
            {body}
          </div>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </div>
  )
}
