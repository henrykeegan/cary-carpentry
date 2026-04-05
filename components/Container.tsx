import clsx from 'clsx'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  narrow?: boolean
  wide?: boolean
}

export default function Container({
  children,
  className,
  narrow,
  wide,
}: ContainerProps) {
  return (
    <div
      className={clsx(
        'mx-auto px-6 lg:px-12',
        narrow ? 'max-w-3xl' : wide ? 'max-w-9xl' : 'max-w-8xl',
        className
      )}
    >
      {children}
    </div>
  )
}
