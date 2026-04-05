import clsx from 'clsx'

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  tight?: boolean
  dark?: boolean
  stone?: boolean
}

export default function Section({
  children,
  className,
  id,
  tight,
  dark,
  stone,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        tight ? 'py-16 lg:py-20' : 'py-24 lg:py-32',
        dark && 'bg-slate-800 text-white',
        stone && 'bg-background-dark',
        className
      )}
    >
      {children}
    </section>
  )
}
