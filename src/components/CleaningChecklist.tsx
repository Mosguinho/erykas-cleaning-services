import React, { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'

interface RoomTab {
  id: string
  label: string
  tagline: string
  items: string[]
}

const ROOM_TABS: RoomTab[] = [
  {
    id: 'kitchen',
    label: 'Kitchen',
    tagline: 'Grease-free, gleaming surfaces ready for everyday cooking.',
    items: [
      'Countertops, backsplash & island sanitized and polished',
      'Sink & faucet scrubbed and buffed to a mirror shine',
      'Stovetop, range hood & exterior appliances wiped spotless',
      'Microwave interior & exterior deep cleaned',
      'Cabinet fronts, handles & breakfast bar wiped down',
      'Trash emptied, liner replaced & floors vacuumed and mopped',
    ],
  },
  {
    id: 'bathrooms',
    label: 'Bathrooms',
    tagline: 'Spa-fresh sanitization with special care for glass & tile.',
    items: [
      'Glass shower doors descaled and cleared of soap scum',
      'Tub, shower tile, grout & chrome fixtures scrubbed bright',
      'Toilets thoroughly disinfected inside, outside & behind base',
      'Vanities, sinks & mirrors left completely streak-free',
      'Towels neatly folded & paper goods styled cleanly',
      'Baseboards wiped & tile floors hand-finished',
    ],
  },
  {
    id: 'living',
    label: 'Bedrooms & Living',
    tagline: 'Calm, dust-free rooms that feel fresh the moment you walk in.',
    items: [
      'Beds neatly made & fresh linens changed upon request',
      'Ceiling fans, window sills, blinds & light fixtures dusted',
      'Furniture, décor & glass tables carefully wiped and polished',
      'Light switches, door handles & baseboards detailed',
      'All hard floors vacuumed and damp-mopped; rugs vacuumed',
      'Gentle tidying & straightening of kids’ rooms and common areas',
    ],
  },
  {
    id: 'airbnb',
    label: 'Airbnb Touches',
    tagline: '5-star guest-ready turnovers tailored for South Florida hosts.',
    items: [
      'Fast, punctual turnovers aligned with check-out / check-in times',
      'Hotel-style bed staging & decorative towel / paper folding',
      'Kitchenette, fridge & coffee station inspected and restocked',
      'Hair, lint & fingerprint check across mirrors and dark surfaces',
      'Low-supply alerts or damage photos sent straight to your phone',
      'Consistent 5-star cleanliness that protects your Superhost rating',
    ],
  },
]

export const CleaningChecklist: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('kitchen')
  const activeTab = ROOM_TABS.find((t) => t.id === activeId) ?? ROOM_TABS[0]

  return (
    <div className="rounded-3xl border border-[#F3DCE6] bg-[#FFF9FB] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C82E6F]">
            <Sparkles className="h-3.5 w-3.5" />
            The Details Make the Difference
          </span>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1C1619] sm:text-3xl">
            What’s included in every visit
          </h3>
        </div>

        {/* Room filter tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Room cleaning checklist"
        >
          {ROOM_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#C82E6F] text-white shadow-sm shadow-[#C82E6F]/25'
                    : 'bg-white text-[#5C5056] ring-1 ring-[#EBD3DE] hover:bg-[#FCEAF1] hover:text-[#C82E6F]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-7 border-t border-[#F0D9E3] pt-7">
        <p className="text-sm font-medium text-[#8D5A6B]">{activeTab.tagline}</p>
        <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {activeTab.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3.5 text-sm leading-relaxed text-[#2D2428] shadow-[0_1px_3px_rgba(28,22,25,0.04)] ring-1 ring-[#F4E3EB]"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCEAF1] text-[#C82E6F]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
