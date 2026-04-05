import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center px-6">
        <p className="font-serif text-8xl font-light text-accent/30 mb-4">404</p>
        <h1 className="font-serif text-4xl font-light text-primary mb-4">
          Page not found
        </h1>
        <p className="font-sans text-sm text-text-muted mb-10">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-3 bg-primary text-white font-sans text-xs tracking-[0.2em] uppercase px-10 py-5 hover:bg-slate-700 transition-colors"
        >
          Return home
          <span className="text-base leading-none">→</span>
        </Link>
      </div>
    </div>
  )
}
