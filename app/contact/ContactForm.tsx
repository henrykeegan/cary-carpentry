'use client'

import { useState, FormEvent } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    location: '',
    message: '',
  })

  const projectTypes = [
    'Extension',
    'Full renovation',
    'Bespoke carpentry / joinery',
    'New build',
    'Structural works',
    'Other',
  ]

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')

    const website = new FormData(e.currentTarget as HTMLFormElement).get('website')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website }),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="py-20 text-center border border-stone-200">
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-accent mb-4">
          Message received
        </p>
        <h3 className="font-serif text-3xl font-light text-primary mb-4">
          Thank you for getting in touch
        </h3>
        <p className="font-sans text-sm text-text-muted max-w-sm mx-auto leading-relaxed">
          We will review your enquiry and come back to you within one business day.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border-b border-stone-300 bg-transparent py-3 font-sans text-sm text-primary placeholder:text-stone-400 focus:outline-none focus:border-primary transition-colors"
            placeholder="Your name"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
            Email address <span className="text-accent">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border-b border-stone-300 bg-transparent py-3 font-sans text-sm text-primary placeholder:text-stone-400 focus:outline-none focus:border-primary transition-colors"
            placeholder="your@email.com"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
            Phone number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            className="w-full border-b border-stone-300 bg-transparent py-3 font-sans text-sm text-primary placeholder:text-stone-400 focus:outline-none focus:border-primary transition-colors"
            placeholder="01234 567 890"
          />
        </div>

        {/* Project type */}
        <div>
          <label htmlFor="projectType" className="block font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
            Type of project
          </label>
          <select
            id="projectType"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            className="w-full border-b border-stone-300 bg-transparent py-3 font-sans text-sm text-primary focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
          >
            <option value="">Select a category</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor="location" className="block font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
          Property location
        </label>
        <input
          type="text"
          id="location"
            name="location"
          value={form.location}
          onChange={handleChange}
          className="w-full border-b border-stone-300 bg-transparent py-3 font-sans text-sm text-primary placeholder:text-stone-400 focus:outline-none focus:border-primary transition-colors"
          placeholder="Town / village, county"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block font-sans text-xs tracking-[0.15em] uppercase text-text-muted mb-3">
          Tell us about your project <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
            name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={6}
          className="w-full border-b border-stone-300 bg-transparent py-3 font-sans text-sm text-primary placeholder:text-stone-400 focus:outline-none focus:border-primary transition-colors resize-none"
          placeholder="Please describe your project — what you're hoping to achieve, any timescales, and any other relevant details."
        />
      </div>

      {/* Hidden from people; bots tend to fill it in */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <p role="alert" className="border border-red-800 px-5 py-4 font-sans text-sm text-red-800 leading-relaxed">
          Sorry, your message could not be sent. Please try again, call{' '}
          <a href="tel:+447585443403" className="underline">07585 443403</a> or email{' '}
          <a href="mailto:rich@carycarpentryandbuilding.co.uk" className="underline">
            rich@carycarpentryandbuilding.co.uk
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center justify-between pt-4">
        <p className="font-sans text-xs text-text-muted">
          By submitting this form you agree to our{' '}
          <a href="/privacy-policy" className="underline hover:text-primary">
            privacy policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-3 bg-primary text-white font-sans text-xs tracking-[0.2em] uppercase px-10 py-5 hover:bg-slate-700 transition-colors duration-200 disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send Message'}
          {status !== 'sending' && <span className="text-base leading-none">→</span>}
        </button>
      </div>
    </form>
  )
}
