import React, { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'

interface QuoteSectionProps {
  selectedService: string
  onServiceChange: (service: string) => void
}

const SERVICE_OPTIONS = [
  'Recurring Cleaning',
  'Deep Cleaning',
  'Airbnb / Vacation Turnover',
  'Move-In / Move-Out Cleaning',
]

const CITY_OPTIONS = [
  'Boca Raton',
  'Fort Lauderdale',
  'Delray Beach',
  'Deerfield Beach',
  'Boynton Beach',
  'Pompano Beach',
  'Other South Florida Area',
]

export const QuoteSection: React.FC<QuoteSectionProps> = ({
  selectedService,
  onServiceChange,
}) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('Boca Raton')
  const [bedrooms, setBedrooms] = useState('3')
  const [bathrooms, setBathrooms] = useState('2')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (submitted) setSubmitted(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedService])

  const buildSummaryText = () => {
    const lines = [
      `Hi Eryka! I'd like a free cleaning quote:`,
      `• Name: ${name || 'Not provided'}`,
      `• Phone: ${phone || 'Not provided'}`,
      `• City: ${city}`,
      `• Service: ${selectedService}`,
      `• Home size: ${bedrooms} bed / ${bathrooms} bath`,
    ]
    if (notes.trim()) {
      lines.push(`• Notes: ${notes.trim()}`)
    }
    lines.push(`(Mentioning the 10% OFF first cleaning offer!)`)
    return lines.join('\n')
  }

  const encodedMessage = encodeURIComponent(buildSummaryText())
  const whatsappUrl = `https://wa.me/15615426503?text=${encodedMessage}`
  const smsUrl = `sms:+15615426503?body=${encodedMessage}`
  const mailtoUrl = `mailto:erykasclean@gmail.com?subject=${encodeURIComponent(
    `Free Cleaning Quote Request — ${city}`
  )}&body=${encodedMessage}`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="quote"
      className="relative scroll-mt-20 bg-[#FFF7FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro & direct contact */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEAF1] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C82E6F]">
              <Sparkles className="h-3.5 w-3.5" />
              10% Off Your First Cleaning
            </span>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#1C1619] sm:text-4xl">
              Get your free, custom quote in minutes.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#5C5056]">
              Tell us a little about your home or Airbnb property. Eryka will reply personally
              with transparent pricing and available times — no hidden fees, no pressure.
            </p>

            {/* Direct quick channels */}
            <div className="mt-8 space-y-3.5">
              <a
                href="tel:+15615426503"
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-[#F1DAE4] transition hover:ring-[#C82E6F]/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEAF1] text-[#C82E6F]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D5A6B]">
                    Call or Text Directly
                  </p>
                  <p className="text-base font-bold text-[#1C1619]">(561) 542-6503</p>
                </div>
              </a>

              <a
                href="https://wa.me/15615426503?text=Hi%20Eryka!%20I%20would%20like%20to%20get%20a%20free%20cleaning%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-[#F1DAE4] transition hover:ring-[#C82E6F]/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEAF1] text-[#C82E6F]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D5A6B]">
                    WhatsApp Fast Quote
                  </p>
                  <p className="text-base font-bold text-[#1C1619]">Message Eryka on WhatsApp</p>
                </div>
              </a>

              <a
                href="mailto:erykasclean@gmail.com"
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-[#F1DAE4] transition hover:ring-[#C82E6F]/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEAF1] text-[#C82E6F]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D5A6B]">
                    Email
                  </p>
                  <p className="text-base font-bold text-[#1C1619]">erykasclean@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right quote card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 shadow-[0_14px_45px_rgba(28,22,25,0.06)] ring-1 ring-[#F0DAE4] sm:p-8 lg:p-10">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-sm font-semibold text-[#1C1619]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Sarah Miller"
                        className="mt-1.5 w-full rounded-xl border border-[#E8D5DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#1C1619] placeholder:text-[#9D8E95] focus:border-[#C82E6F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C82E6F]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-sm font-semibold text-[#1C1619]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(561) 000-0000"
                        className="mt-1.5 w-full rounded-xl border border-[#E8D5DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#1C1619] placeholder:text-[#9D8E95] focus:border-[#C82E6F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C82E6F]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-sm font-semibold text-[#1C1619]"
                      >
                        Cleaning Service
                      </label>
                      <select
                        id="quote-service"
                        value={selectedService}
                        onChange={(e) => onServiceChange(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E8D5DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#1C1619] focus:border-[#C82E6F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C82E6F]/20"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-city"
                        className="block text-sm font-semibold text-[#1C1619]"
                      >
                        Location
                      </label>
                      <select
                        id="quote-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E8D5DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#1C1619] focus:border-[#C82E6F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C82E6F]/20"
                      >
                        {CITY_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quote-beds"
                        className="block text-sm font-semibold text-[#1C1619]"
                      >
                        Bedrooms
                      </label>
                      <select
                        id="quote-beds"
                        value={bedrooms}
                        onChange={(e) => setBedrooms(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E8D5DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#1C1619] focus:border-[#C82E6F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C82E6F]/20"
                      >
                        {['Studio', '1', '2', '3', '4', '5+'].map((n) => (
                          <option key={n} value={n}>
                            {n === 'Studio' ? 'Studio' : `${n} Bedroom${n === '1' ? '' : 's'}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-baths"
                        className="block text-sm font-semibold text-[#1C1619]"
                      >
                        Bathrooms
                      </label>
                      <select
                        id="quote-baths"
                        value={bathrooms}
                        onChange={(e) => setBathrooms(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E8D5DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#1C1619] focus:border-[#C82E6F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C82E6F]/20"
                      >
                        {['1', '1.5', '2', '2.5', '3', '4+'].map((n) => (
                          <option key={n} value={n}>
                            {n} Bathroom{n === '1' ? '' : 's'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="block text-sm font-semibold text-[#1C1619]"
                    >
                      Special Requests or Preferred Day (optional)
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Inside oven/fridge, pets in home, Airbnb check-in time, or preferred date..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#E8D5DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#1C1619] placeholder:text-[#9D8E95] focus:border-[#C82E6F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C82E6F]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C82E6F] px-7 py-4 text-base font-semibold text-white shadow-md shadow-[#C82E6F]/25 transition hover:bg-[#AD225C] active:scale-[0.99]"
                  >
                    <Send className="h-4 w-4" />
                    Prepare My Free Quote
                  </button>

                  <p className="text-center text-xs text-[#8E7F86]">
                    No payment required · Replies usually within the hour · Serving Boca Raton &amp;
                    Fort Lauderdale
                  </p>
                </form>
              ) : (
                <div className="space-y-6 py-2 text-center sm:text-left">
                  <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FCEAF1] text-[#C82E6F]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#1C1619]">
                        Your quote summary is ready!
                      </h3>
                      <p className="mt-1 text-sm text-[#5C5056]">
                        Choose how you’d like to send your details straight to Eryka for the fastest
                        response:
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FFF7FA] p-4 text-left text-xs leading-relaxed text-[#43373D] ring-1 ring-[#F2DCE6]">
                    <pre className="whitespace-pre-wrap font-sans">
                      {buildSummaryText()}
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C82E6F] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#AD225C]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={smsUrl}
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#151114] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2C242A]"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      Send as Text
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FCEAF1] px-4 py-3.5 text-sm font-semibold text-[#C82E6F] transition hover:bg-[#F8D8E6]"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      Send via Email
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-[#8D5A6B] underline underline-offset-4 hover:text-[#C82E6F]"
                  >
                    ← Edit quote details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
