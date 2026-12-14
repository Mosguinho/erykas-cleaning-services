import { useState } from 'react'
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Heart,
  Home,
  KeyRound,
  Leaf,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react'
import { CleaningChecklist } from './components/CleaningChecklist'
import { ErykasLogo } from './components/ErykasLogo'
import { HeroBubbleDivider } from './components/HeroBubbleDivider'
import { QuoteSection } from './components/QuoteSection'

const SERVICES = [
  {
    id: 'recurring',
    title: 'Recurring Cleaning',
    quoteValue: 'Recurring Cleaning',
    badge: 'Most Popular',
    description:
      'Keep your home consistently fresh every week, biweekly, or monthly with the same trusted attention to detail.',
    highlights: ['Weekly, biweekly & monthly plans', 'Consistent detailed upkeep', 'Flexible scheduling'],
    icon: CalendarCheck,
  },
  {
    id: 'deep',
    title: 'Deep Cleaning',
    quoteValue: 'Deep Cleaning',
    badge: 'Top-to-Bottom',
    description:
      'A thorough reset covering baseboards, glass shower doors, kitchen appliances, ceiling fans, and hard-to-reach buildup.',
    highlights: ['Heavy buildup & soap scum removal', 'Baseboards, blinds & vents', 'Ideal for first-time cleans'],
    icon: Sparkles,
  },
  {
    id: 'airbnb',
    title: 'Airbnb & Vacation Homes',
    quoteValue: 'Airbnb / Vacation Turnover',
    badge: '5-Star Turnovers',
    description:
      'Reliable, punctual turnovers with hotel-style details that keep your South Florida guests leaving 5-star reviews.',
    highlights: ['Fast check-out / check-in timing', 'Fresh linens & towel styling', 'Restock & photo checks'],
    icon: KeyRound,
  },
  {
    id: 'move',
    title: 'Move-In / Move-Out',
    quoteValue: 'Move-In / Move-Out Cleaning',
    badge: 'Deposit-Ready',
    description:
      'Spotless empty-home deep cleaning for smooth handovers, lease inspections, realtors, and welcoming new beginnings.',
    highlights: ['Inside cabinets & drawers', 'Appliances & closets refreshed', 'Ready for walkthroughs'],
    icon: Home,
  },
]

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Trusted & Reliable',
    text: 'On-time arrivals, respectful service, and a familiar face you can trust inside your home.',
  },
  {
    icon: Sparkles,
    title: 'Attention to Every Detail',
    text: 'Brazilian-style residential care focused on the corners, fixtures, and finishing touches others miss.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Products',
    text: 'Effective, gentle supplies safe for your marble surfaces, children, and pets.',
  },
  {
    icon: ThumbsUp,
    title: '100% Satisfaction',
    text: 'We treat every home as if it were our own — spotless results you can see and feel immediately.',
  },
]

const REVIEWS = [
  {
    author: 'Lisa L.',
    location: 'South Florida · Verified Client',
    text: 'Eryka did an amazing job cleaning my two-bedroom, two-bathroom apartment! Everything was spotless, fresh, and clearly cleaned with care and attention to detail. She was professional, efficient, and exceeded my expectations. I highly recommend Eryka to anyone looking for a reliable and thorough cleaner!!',
  },
  {
    author: 'Anne',
    location: 'Boca Raton, FL',
    text: "Thank you so much for all the care and love you put into my home. I'm always impressed by the small details you leave after each cleaning!",
  },
  {
    author: 'CM',
    location: 'Palm Beach County · Verified Client',
    text: 'We were extremely happy with how clean our place was after Eryka finished. Amazed!',
  },
]

const SERVICE_AREAS = [
  'Boca Raton',
  'Fort Lauderdale',
  'Delray Beach',
  'Deerfield Beach',
  'Boynton Beach',
  'Pompano Beach',
  'Palm Beach County',
]

const InstagramIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Checklist', href: '#checklist' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Areas', href: '#areas' },
]

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('Recurring Cleaning')

  const handleSelectServiceForQuote = (serviceValue: string) => {
    setSelectedService(serviceValue)
    const quoteEl = document.getElementById('quote')
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#1C1619] pb-20 md:pb-0">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-[#F3E2EA]/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center focus:outline-none" aria-label="Eryka's Cleaning Services Home">
            <ErykasLogo variant="light" size="md" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#4B3F45] transition hover:text-[#C82E6F]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Phone */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="tel:+15615426503"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1619] transition hover:text-[#C82E6F]"
            >
              <Phone className="h-4 w-4 text-[#C82E6F]" />
              (561) 542-6503
            </a>
            <a
              href="#quote"
              className="rounded-full bg-[#C82E6F] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#C82E6F]/25 transition hover:bg-[#AD225C]"
            >
              Get a Free Quote
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:+15615426503"
              aria-label="Call Eryka's Cleaning Services"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCEAF1] text-[#C82E6F]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EED5E0] text-[#1C1619]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#F3E2EA] bg-white px-5 pb-6 pt-4 shadow-lg md:hidden">
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-semibold text-[#2B2226] hover:bg-[#FFF5F8] hover:text-[#C82E6F]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#F4E3EB] pt-4">
              <a
                href="#quote"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#C82E6F] px-6 py-3.5 text-sm font-semibold text-white"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+15615426503"
                className="flex items-center justify-center gap-2 rounded-full bg-[#FFF5F8] px-6 py-3 text-sm font-semibold text-[#C82E6F]"
              >
                <Phone className="h-4 w-4" />
                Call or Text (561) 542-6503
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION with Signature Bubble Transition to Next Sections */}
        <section className="relative isolate overflow-hidden bg-[#191116]">
          {/* Editorial Sunlit Boca Raton Interior Backdrop */}
          <img
            src="/images/hero-interior.jpg"
            alt="Spotless sunlit luxury living room and marble kitchen in Boca Raton"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          {/* Rich Obsidian-Plum Editorial Overlay for crisp legibility & vivid white foam bubble contrast */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                'linear-gradient(105deg, rgba(21,14,19,0.88) 0%, rgba(28,16,24,0.74) 48%, rgba(56,22,40,0.42) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 -z-10 h-44"
            style={{
              background:
                'linear-gradient(to top, rgba(24,14,20,0.68) 0%, rgba(24,14,20,0) 100%)',
            }}
          />

          <div className="mx-auto max-w-6xl px-5 pb-32 pt-14 sm:px-6 sm:pb-44 sm:pt-20 lg:px-8 lg:pb-48 lg:pt-24">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                {/* Location & First-Clean Offer Pill */}
                <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md sm:rounded-full sm:py-1.5 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 text-[#F8BDD6]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    Boca Raton &amp; Fort Lauderdale
                  </span>
                  <span className="hidden text-white/40 sm:inline">•</span>
                  <span className="text-white">10% OFF First Cleaning</span>
                </div>

                {/* Main Headline */}
                <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Professional House Cleaning,{' '}
                  <span className="italic text-[#F6B0CE]">Done With Care.</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg">
                  Deep Cleaning, Airbnb Turnovers &amp; Recurring residential care across South
                  Florida. Reliable, detailed, and trusted — so you can come home to peace of mind.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#quote"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C82E6F] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#C82E6F]/35 transition hover:bg-[#B22560] active:scale-[0.99]"
                  >
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href="tel:+15615426503"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/12 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/22"
                  >
                    <Phone className="h-4 w-4 text-[#F8BDD6]" />
                    (561) 542-6503
                  </a>
                </div>

                {/* Compact Trust Bar matching IG Bio */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-white/90">
                  <div className="flex items-center gap-1.5">
                    <span className="flex text-[#F9C6DC]" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </span>
                    <span className="font-semibold">5.0 Rated</span>
                  </div>
                  <span className="hidden text-white/35 sm:inline">|</span>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-white/85">
                    <span>Reliable</span>
                    <span className="text-[#E96FA1]">•</span>
                    <span>Detailed</span>
                    <span className="text-[#E96FA1]">•</span>
                    <span>Trusted</span>
                  </div>
                </div>
              </div>

              {/* Right Floating Brand Highlight Card (Desktop) */}
              <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
                <div className="w-full max-w-sm rounded-3xl border border-white/20 bg-[#151114]/78 p-6 text-white shadow-2xl backdrop-blur-md">
                  <div className="flex items-center justify-between border-b border-white/12 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F29AC0]">
                        South Florida Specialist
                      </p>
                      <p className="mt-1 font-script text-3xl text-white">
                        We clean with care
                      </p>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C82E6F]/25 text-[#F6B0CE] ring-1 ring-[#E4528F]/40">
                      <Sparkles className="h-5 w-5 sparkle-twinkle" />
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm text-white/90">
                    {[
                      'Deep Cleaning & First-Time Resets',
                      'Airbnb & Vacation Rental Turnovers',
                      'Weekly, Biweekly & Monthly Plans',
                      'Eco-Friendly, Family-Safe Supplies',
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C82E6F] text-white">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-2xl bg-white/8 p-3.5 text-xs leading-relaxed text-white/85 ring-1 ring-white/10">
                    <p className="italic">
                      “Everything was spotless, fresh, and clearly cleaned with care and attention
                      to detail.”
                    </p>
                    <p className="mt-1.5 font-semibold text-[#F6B0CE]">— Lisa L., Verified Client</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SIGNATURE BUBBLE TRANSITION INTO THE WHITE SERVICES SECTION */}
          <HeroBubbleDivider />
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="scroll-mt-20 bg-white pb-20 pt-10 sm:pb-24 sm:pt-14">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C82E6F]">
                <Sparkles className="h-3.5 w-3.5" />
                Our Cleaning Services
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#1C1619] sm:text-4xl">
                Simple, thorough cleaning tailored to your space
              </h2>
              <p className="mt-3.5 text-base text-[#5C5056]">
                Whether you need regular upkeep, a deep seasonal reset, or guest-ready Airbnb
                turnovers, we bring the same spotless standard every time.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service) => {
                const Icon = service.icon
                return (
                  <article
                    key={service.id}
                    className="group flex flex-col rounded-3xl border border-[#F2DFE8] bg-white p-6 shadow-[0_4px_20px_rgba(28,22,25,0.03)] transition duration-200 hover:-translate-y-1 hover:border-[#E7B5CA] hover:shadow-[0_14px_34px_rgba(200,46,111,0.09)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCEAF1] text-[#C82E6F] transition group-hover:bg-[#C82E6F] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[#FFF5F8] px-3 py-1 text-[11px] font-semibold text-[#9E3561]">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-[#1C1619]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5056]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#F6E8EF] pt-4 text-xs font-medium text-[#463B40]">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#C82E6F]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => handleSelectServiceForQuote(service.quoteValue)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FFF5F8] px-4 py-2.5 text-sm font-semibold text-[#C82E6F] transition hover:bg-[#C82E6F] hover:text-white"
                      >
                        Request Quote
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ABOUT ERYKA + BRAND PILLARS */}
        <section id="about" className="scroll-mt-20 bg-[#FFF9FB] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Editorial Photo matching Eryka's Pink Microfiber & Eco Kit */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="overflow-hidden rounded-[2rem] shadow-[0_18px_50px_rgba(28,22,25,0.10)] ring-1 ring-[#F0DAE4]">
                    <img
                      src="/images/about-detail.jpg"
                      alt="Eco-friendly cleaning bottle, rose-pink microfiber cloths, and fresh white flowers on a spotless marble countertop"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  {/* Floating Brand Signature Card echoing her IG Welcome card */}
                  <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-[#F2DCE6] bg-white/96 p-4 shadow-lg backdrop-blur-sm sm:left-6 sm:right-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEAF1] text-[#C82E6F]">
                        <Heart className="h-5 w-5 fill-[#C82E6F]/20" />
                      </span>
                      <div>
                        <p className="font-script text-2xl leading-none text-[#C82E6F] sm:text-[28px]">
                          A clean home is a happy home.
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#6B5D64]">
                          Eryka Chaves · Founder &amp; Cleaning Specialist
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Story & 4 Pillars */}
              <div className="mt-4 lg:col-span-7 lg:mt-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C82E6F]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Why Homeowners Choose Eryka’s
                </span>

                <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#1C1619] sm:text-4xl">
                  Cleaning your home like it’s our own.
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[#5C5056]">
                  Hi, I’m <strong className="font-semibold text-[#1C1619]">Eryka Chaves</strong> — a
                  Brazilian residential cleaning specialist serving families and hosts across Boca
                  Raton and Fort Lauderdale. A clean home isn’t just about appearance; it’s about
                  peace of mind, comfort, and walking through the door to a space cared for down to
                  the smallest detail.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {TRUST_PILLARS.map((pillar) => {
                    const Icon = pillar.icon
                    return (
                      <div
                        key={pillar.title}
                        className="rounded-2xl bg-white p-5 shadow-[0_2px_12px_rgba(28,22,25,0.03)] ring-1 ring-[#F2DFE8]"
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCEAF1] text-[#C82E6F]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-3.5 text-base font-bold text-[#1C1619]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5C5056]">
                          {pillar.text}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE ROOM-BY-ROOM CHECKLIST */}
        <section id="checklist" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <CleaningChecklist />
          </div>
        </section>

        {/* REVIEWS & REAL INSTAGRAM TRANSFORMATIONS */}
        <section id="reviews" className="scroll-mt-20 bg-[#151114] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F28BB7]">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  Client Love
                </span>
                <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Real results. Real South Florida homeowners.
                </h2>
              </div>

              <a
                href="https://www.instagram.com/erykascleaningservices"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#E4528F]/40 bg-white/6 px-5 py-2.5 text-sm font-semibold text-[#F8C2D8] transition hover:bg-[#C82E6F] hover:text-white md:self-auto"
              >
                <InstagramIcon className="h-4 w-4" />
                See Before &amp; Afters on Instagram
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {REVIEWS.map((review) => (
                <figure
                  key={review.author}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xs"
                >
                  <div>
                    <div className="flex gap-1 text-[#E96FA1]" aria-label="5 stars">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-5 text-sm leading-relaxed text-white/88 sm:text-[15px]">
                      “{review.text}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-sm font-bold text-white">{review.author}</p>
                    <p className="text-xs text-[#D3B6C3]">{review.location}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* SIMPLE 3-STEP PROCESS + SERVICE AREAS */}
        <section id="areas" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C82E6F]">
                Effortless From Start to Sparkle
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#1C1619] sm:text-4xl">
                How it works in 3 simple steps
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Tell us about your home',
                  text: 'Fill out the quick form below or text (561) 542-6503 with your home size and service type.',
                },
                {
                  step: '02',
                  title: 'Get your free quote',
                  text: 'Receive a clear, personalized estimate with 10% OFF your first cleaning and pick your preferred day.',
                },
                {
                  step: '03',
                  title: 'Relax in a spotless home',
                  text: 'We arrive on time with our eco-friendly kit and leave every room fresh, gleaming, and cared for.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-[#F2DFE8] bg-[#FFFBFD] p-7 text-center sm:text-left"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCEAF1] font-display text-lg font-bold text-[#C82E6F]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#1C1619]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5056]">{item.text}</p>
                </div>
              ))}
            </div>

            {/* Service Areas Band */}
            <div className="mt-14 rounded-3xl border border-[#F2DCE6] bg-[#FFF7FA] px-6 py-8 text-center sm:px-10">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#1C1619]">
                <MapPin className="h-4 w-4 text-[#C82E6F]" />
                Proudly Serving South Florida
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                {SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#463B40] shadow-[0_1px_2px_rgba(28,22,25,0.04)] ring-1 ring-[#EED5E0]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FREE QUOTE FORM SECTION */}
        <QuoteSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      {/* LUXURY CHARCOAL & BERRY-PINK FOOTER (Matching Black Apron & Promo Banner) */}
      <footer className="bg-[#151114] text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <ErykasLogo variant="dark" size="md" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C9B9C1]">
                Professional residential cleaning, deep cleans, and Airbnb turnovers across Boca
                Raton &amp; Fort Lauderdale.
              </p>
              <p className="mt-3 font-script text-2xl text-[#F4A6C7]">
                We clean with care, so you can live with ease.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-7 sm:grid-cols-3">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F28BB7]">
                  Quick Links
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-[#D7C8CF]">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="transition hover:text-white">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F28BB7]">
                  Services
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-[#D7C8CF]">
                  <li>Recurring Cleaning</li>
                  <li>Deep Cleaning</li>
                  <li>Airbnb Turnovers</li>
                  <li>Move-In / Move-Out</li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F28BB7]">
                  Contact
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-[#D7C8CF]">
                  <li>
                    <a href="tel:+15615426503" className="transition hover:text-white">
                      (561) 542-6503
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:erykasclean@gmail.com"
                      className="break-all transition hover:text-white"
                    >
                      erykasclean@gmail.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/erykascleaningservices"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#F4A6C7] transition hover:text-white"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      @erykascleaningservices
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9C8B94] sm:flex-row">
            <p>© {new Date().getFullYear()} Eryka’s Cleaning Services. All rights reserved.</p>
            <p>Serving Boca Raton, Fort Lauderdale &amp; Palm Beach County, FL</p>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM ACTION BAR (One-Thumb Conversion on Phones) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#F0DAE4] bg-white/95 px-4 py-3 shadow-[0_-6px_24px_rgba(28,22,25,0.08)] backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href="tel:+15615426503"
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#EBC6D7] bg-[#FFF5F8] py-3 text-sm font-semibold text-[#C82E6F]"
          >
            <Phone className="h-4 w-4" />
            Call / Text
          </a>
          <a
            href="#quote"
            className="flex flex-[1.35] items-center justify-center gap-1.5 rounded-full bg-[#C82E6F] py-3 text-sm font-semibold text-white shadow-sm shadow-[#C82E6F]/30"
          >
            Free Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default App
