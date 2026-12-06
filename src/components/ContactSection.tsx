import React, { useEffect, useState } from 'react'
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2, Mail } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { supabase } from '../lib/supabase'

const CATEGORIES = [
  'Software Development',
  'Web Development',
  'Artificial Intelligence',
  'Mobile Applications',
  'UI/UX & Digital Design',
  'Creative Technology',
]

interface ContactSectionProps {
  preselectedCategory?: string
  onAccentShift: (color: string) => void
}

export function ContactSection({ preselectedCategory, onAccentShift }: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [category, setCategory] = useState(CATEGORIES[1])
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (preselectedCategory && CATEGORIES.includes(preselectedCategory)) {
      setCategory(preselectedCategory)
    }
  }, [preselectedCategory])

  const validate = () => {
    if (name.trim().length < 2) return 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Please enter a valid email address.'
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      return 'Please enter a valid phone number.'
    }
    if (message.trim().length < 10) return 'Tell us a little more about your project (at least 10 characters).'
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) {
      setStatus('error')
      setFeedback(err)
      return
    }

    setStatus('submitting')
    setFeedback('')
    onAccentShift('#38BDF8')

    const endpoint =
      (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ||
      'https://formsubmit.co/ajax/degitextechnolgies@gmail.com'

    try {
      if (supabase) {
        const { error: sbError } = await supabase.from('inquiries').insert([
          {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim() || null,
            category,
            message: message.trim(),
          },
        ])
        if (sbError) {
          throw new Error(sbError.message)
        }

        // Best-effort email notification alongside Supabase persistence
        fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim() || 'Not provided',
            category,
            message: message.trim(),
            _subject: `DEGITEX Inquiry — ${category} from ${name.trim()}`,
          }),
        }).catch(() => {})
      } else {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim() || 'Not provided',
            category,
            message: message.trim(),
            _subject: `DEGITEX Inquiry — ${category} from ${name.trim()}`,
          }),
        })

        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`)
        }
      }

      setStatus('success')
      setFeedback('Transmission received. DEGITEX will respond shortly.')
      setName('')
      setEmail('')
      setPhone('')
      setMessage('')
      onAccentShift('#38BDF8')
    } catch {
      setStatus('error')
      setFeedback(
        'Could not submit right now. You can email degitextechnolgies@gmail.com directly below.'
      )
      onAccentShift('#64748B')
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden border-t border-white/10 px-5 pb-12 pt-24 sm:px-10 sm:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Explosive Oversized Headline */}
        <div className="mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[#38BDF8]">
            06 // INITIATE TRANSMISSION
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#F8FAFC] sm:text-7xl lg:text-8xl">
            LET&apos;S MAKE{' '}
            <span className="bg-gradient-to-r from-[#F8FAFC] via-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
              SOMETHING THAT MATTERS.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Studio Coordinates */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                Have an ambitious product, an experimental WebGL world, or an AI &amp; hardware
                challenge? Send us your brief and let&apos;s architect it.
              </p>

              <div className="rounded-3xl border border-white/15 bg-[#090909]/80 p-6 backdrop-blur-xl">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/45">
                  DIRECT CHANNEL
                </span>
                <a
                  href="mailto:degitextechnolgies@gmail.com"
                  data-cursor="EMAIL"
                  className="mt-2 flex items-center gap-3 font-grotesk text-lg font-bold text-[#F8FAFC] transition hover:text-[#38BDF8] sm:text-xl break-all"
                >
                  <Mail size={20} className="shrink-0 text-[#38BDF8]" />
                  degitextechnolgies@gmail.com
                </a>
                <p className="mt-3 font-mono-tech text-xs text-white/50">
                  https://degitex.in // Worldwide Remote
                </p>
              </div>
            </div>
          </div>

          {/* Right Functional Enquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-slate-700/75 bg-[#0B0D13]/90 p-6 backdrop-blur-xl sm:p-10 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#00E5FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#00E5FF] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-phone"
                className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60"
              >
                Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 00000 00000"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#00E5FF] focus:outline-none"
              />
            </div>

            <div className="mt-6">
              <span className="mb-3 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60">
                Project Category
              </span>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = category === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] transition ${
                        active
                          ? 'border-[#38BDF8] bg-[#38BDF8] font-bold text-[#07080C]'
                          : 'border-slate-700 bg-[#0B0D13]/70 text-slate-400 hover:border-slate-400'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe what you want to build, timeline, and goals..."
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#00E5FF] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 font-mono-tech text-xs ${
                  status === 'success'
                    ? 'border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]'
                    : 'border-[#FF4B1F]/40 bg-[#FF4B1F]/10 text-[#FF4B1F]'
                }`}
              >
                {status === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                disabled={status === 'submitting'}
                cursorLabel="SEND"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8] px-8 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-white shadow-[0_0_28px_rgba(56,189,248,0.28)] transition hover:scale-[1.02] disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    Transmitting <Loader2 size={15} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Launch Project Brief <ArrowUpRight size={16} />
                  </>
                )}
              </MagneticButton>

              <a
                href={`mailto:degitextechnolgies@gmail.com?subject=${encodeURIComponent(
                  `Project Inquiry: ${category}`
                )}&body=${encodeURIComponent(
                  `Name: ${name || ''}\nPhone: ${phone || ''}\nCategory: ${category}\n\n${message || ''}`
                )}`}
                data-cursor="EMAIL"
                className="font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-300 underline underline-offset-4 hover:text-[#38BDF8]"
              >
                Send directly via email
              </a>
            </div>
          </form>
        </div>

        {/* Footer */}
        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 font-mono-tech text-xs text-white/45">
          <span>© {new Date().getFullYear()} DEGITEX — ALL DIMENSIONS RESERVED</span>
          <span>https://degitex.in</span>
        </footer>
      </div>
    </section>
  )
}
