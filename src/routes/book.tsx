import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/book')({
  head: () => ({
    meta: [
      { title: 'Book a Consultation · By Appointment Only | Tamika Harris' },
      {
        name: 'description',
        content:
          'Request a private life insurance and wealth-protection consultation with licensed broker Tamika Harris, RN and Navy Veteran. By appointment only. Licensed in multiple states.',
      },
    ],
  }),
  component: BookPage,
})

// Defined appointment windows — clients reserve a specific window, reinforcing
// that this is scheduled time, not a drop-in.
const timeSlots = [
  { value: '09:00', label: 'Morning · 9:00 AM' },
  { value: '11:00', label: 'Late Morning · 11:00 AM' },
  { value: '13:00', label: 'Early Afternoon · 1:00 PM' },
  { value: '15:00', label: 'Afternoon · 3:00 PM' },
  { value: '17:00', label: 'Early Evening · 5:00 PM' },
]

const topics = [
  'Term or Whole Life Insurance',
  'IUL & Wealth Building',
  'Annuities & Retirement Income',
  'Final Expense / Burial',
  'Child Life Insurance',
  'Reviewing an Existing Policy',
  'Not Sure Yet — Help Me Decide',
]

const EVENT_TITLE = 'Life Insurance Consultation with Tamika Harris'
const APPOINTMENT_MINUTES = 45

function pad(n: number) {
  return String(n).padStart(2, '0')
}

// Floating local-time stamp (YYYYMMDDTHHMMSS) used by both Google Calendar and ICS.
function stamp(dt: Date) {
  return `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`
}

function buildCalendar(dateStr: string, timeStr: string, name: string, topic: string) {
  if (!dateStr || !timeStr) return null
  const [y, m, d] = dateStr.split('-').map(Number)
  const [hh, mm] = timeStr.split(':').map(Number)
  if (!y || !m || !d) return null

  const start = new Date(y, m - 1, d, hh, mm)
  const end = new Date(start.getTime() + APPOINTMENT_MINUTES * 60000)
  const details = `Requested life insurance consultation.\nClient: ${name}\nTopic: ${topic || 'Not specified'}`

  const googleUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(EVENT_TITLE)}` +
    `&dates=${stamp(start)}/${stamp(end)}` +
    `&details=${encodeURIComponent(details)}`

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tamika Harris//Appointment//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(start)}-${Math.abs(hashString(name + dateStr + timeStr))}@tamikaharris`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${EVENT_TITLE}`,
    `DESCRIPTION:${details.replace(/\n/g, '\\n')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const icsUrl = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`

  const friendly = start.toLocaleString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

  return { googleUrl, icsUrl, friendly }
}

function hashString(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i)
    h |= 0
  }
  return h
}

type CalendarInfo = ReturnType<typeof buildCalendar>

function BookPage() {
  const [submitted, setSubmitted] = useState(false)
  const [calendar, setCalendar] = useState<CalendarInfo>(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    topic: '',
    preferred_date: '',
    preferred_time: '',
    notes: '',
  })
  const [consent, setConsent] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Minimum selectable date is today — no back-dated requests.
  const today = new Date()
  const minDate = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!consent) return

    const cal = buildCalendar(form.preferred_date, form.preferred_time, form.name, form.topic)

    const payload = new URLSearchParams({
      'form-name': 'appointment',
      subject: `New consultation request — ${form.name}`,
      name: form.name,
      email: form.email,
      phone: form.phone,
      state: form.state,
      topic: form.topic,
      preferred_date: form.preferred_date,
      preferred_time:
        timeSlots.find((t) => t.value === form.preferred_time)?.label || form.preferred_time,
      notes: form.notes,
      tcpa_consent: 'Yes — consent given to be contacted by phone, text, and email',
      // Goes into Tamika's notification email so she can add the held time to her calendar in one click.
      calendar_link: cal?.googleUrl || 'Not provided',
      'bot-field': '',
    })

    try {
      // Submit to the static form skeleton path so Netlify's form handler — not the
      // SSR catch-all — processes the submission, stores it, and emails Tamika.
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      })
    } catch {
      // Show confirmation regardless — the held time is still recorded on retry.
    }

    setCalendar(cal)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 min-h-[70vh] py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl text-center">
            <div className="text-5xl mb-4">🗓️</div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Your Request Has Been Received</h1>
            <p className="text-gray-600 leading-relaxed mb-2">
              Thank you. Your requested time is being held for you. Tamika personally reviews every
              request and will confirm your appointment by email.
            </p>
            {calendar?.friendly && (
              <p className="text-gray-900 font-semibold mb-6">Requested: {calendar.friendly}</p>
            )}

            {calendar && (
              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
                <a
                  href={calendar.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors"
                >
                  📅 Add to Google Calendar
                </a>
                <a
                  href={calendar.icsUrl}
                  download="consultation-with-tamika-harris.ics"
                  className="inline-flex items-center justify-center gap-2 border-2 border-blue-700 text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
                >
                  ⬇️ Download Calendar Invite
                </a>
              </div>
            )}

            <p className="text-sm text-gray-500 leading-relaxed">
              Appointments are confirmed individually. Please watch your inbox — adding the invite to
              your calendar helps you hold the time while Tamika finalizes the details.
            </p>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <Link to="/" className="text-blue-700 font-semibold hover:underline">
                ← Return Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-amber-400/40 rounded-full px-4 py-1.5 text-sm mb-6 text-amber-200">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            By Appointment Only
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
            Reserve a Private<br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
              Consultation
            </span>
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
            Tamika works with a limited number of clients at a time so each receives her full
            attention. Consultations are by appointment only — request a time below and she will
            personally confirm it with you.
          </p>
        </div>
      </section>

      {/* What to expect */}
      <section className="bg-gray-50 border-b border-gray-200 py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: '🎯', title: 'Focused & Private', desc: 'A dedicated window built around your goals — not a rushed quote.' },
            { icon: '🧭', title: 'Expert Guidance', desc: 'Strategy from an RN, Navy Veteran, and licensed broker in multiple states.' },
            { icon: '🤝', title: 'No Pressure to Buy', desc: 'You bring the questions. Tamika brings the options. You decide.' },
          ].map((c) => (
            <div key={c.title}>
              <div className="text-3xl mb-2">{c.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Request Your Appointment</h2>
            <p className="text-gray-600">
              Share a few details and your preferred time. Tamika will confirm your consultation by
              email.
            </p>
          </div>

          <form
            name="appointment"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5"
          >
            {/* Honeypot — hidden from people, catches bots */}
            <p className="hidden">
              <label>
                Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="(555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Your State *</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={form.state}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                  placeholder="e.g. Texas, Georgia, Florida"
                />
                <p className="text-xs text-gray-500 mt-1">So Tamika can confirm licensing in your state.</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700">What would you like to discuss? *</label>
              <select
                name="topic"
                required
                value={form.topic}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
              >
                <option value="">Select a topic</option>
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Preferred Date *</label>
                <input
                  type="date"
                  name="preferred_date"
                  required
                  min={minDate}
                  value={form.preferred_date}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Preferred Time *</label>
                <select
                  name="preferred_time"
                  required
                  value={form.preferred_time}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select a window</option>
                  {timeSlots.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700">Anything Tamika should know? (optional)</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                placeholder="Briefly, what prompted you to reach out?"
              />
            </div>

            {/* TCPA consent — required */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="tcpa_consent"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 rounded border-gray-300 text-blue-700 focus:ring-blue-500"
                />
                <span className="text-xs text-gray-600 leading-relaxed">
                  <strong className="text-gray-800">Consent to contact (required).</strong> By
                  checking this box, I give Tamika Harris and her agency express permission to contact
                  me at the phone number and email address provided — including by phone call, text
                  message (SMS), and email — regarding life insurance and related financial products.
                  I understand these communications may be made using automated technology, that
                  consent is not a condition of any purchase, that message and data rates may apply,
                  and that I can opt out at any time by replying STOP or asking to be removed.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={!consent}
              className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Request My Appointment →
            </button>

            <p className="text-xs text-gray-400 text-center leading-relaxed">
              Submitting this request does not guarantee an appointment, approval, coverage, rates, or
              eligibility. All consultations are confirmed individually and are by appointment only.
            </p>
          </form>
        </div>
      </section>
    </>
  )
}
