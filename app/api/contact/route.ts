import { NextResponse } from 'next/server'

// Sends contact form enquiries by email through Resend (https://resend.com).
// Environment variables:
//   RESEND_API_KEY  required
//   CONTACT_TO      where enquiries go (defaults to Richard)
//   CONTACT_FROM    sender; must be on a domain verified in Resend
const DEFAULT_TO = 'rich@carycarpentryandbuilding.co.uk'
const DEFAULT_FROM = 'Website enquiry <onboarding@resend.dev>'

const limits = {
  name: 100,
  email: 254,
  phone: 40,
  projectType: 60,
  location: 200,
  message: 5000,
} as const

type Field = keyof typeof limits

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    const parsed = await request.json()
    if (!parsed || typeof parsed !== 'object') throw new Error('Not an object')
    body = parsed
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  // Hidden field that only bots fill in: accept quietly, send nothing.
  if (body.website) return NextResponse.json({ ok: true })

  const fields = {} as Record<Field, string>
  for (const key of Object.keys(limits) as Field[]) {
    const value = typeof body[key] === 'string' ? (body[key] as string).trim() : ''
    if (value.length > limits[key]) {
      return NextResponse.json({ error: `${key} is too long` }, { status: 400 })
    }
    fields[key] = key === 'message' ? value : value.replace(/\s+/g, ' ')
  }

  if (!fields.name || !fields.message || !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(fields.email)) {
    return NextResponse.json({ error: 'Please check the required fields' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set, so the enquiry was not sent')
    return NextResponse.json({ error: 'Email is not configured' }, { status: 503 })
  }

  const text = [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || 'Not given'}`,
    `Type of project: ${fields.projectType || 'Not given'}`,
    `Property location: ${fields.location || 'Not given'}`,
    '',
    fields.message,
  ].join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: [process.env.CONTACT_TO || DEFAULT_TO],
        reply_to: fields.email,
        subject: `Website enquiry from ${fields.name}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) {
      console.error('Contact form: Resend returned', response.status, await response.text())
      return NextResponse.json({ error: 'Could not send' }, { status: 502 })
    }
  } catch (error) {
    console.error('Contact form: request to Resend failed', error)
    return NextResponse.json({ error: 'Could not send' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
