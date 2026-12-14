import React from 'react'

/**
 * Signature Soap-Bubble / Foam Cloud Transition along the bottom edge of the Hero.
 * Multi-layered overlapping circular foam domes + delicate glossy floating soap bubbles
 * seamlessly bridging the editorial Hero into the pure white Services section below.
 */
const FLOATING_BUBBLES = [
  { left: '4%', bottom: '36%', size: 22, delay: '0s', duration: '6.8s', mode: 'rise' as const },
  { left: '10%', bottom: '20%', size: 34, delay: '1.4s', duration: '5.6s', mode: 'bob' as const },
  { left: '16%', bottom: '42%', size: 15, delay: '2.1s', duration: '7.4s', mode: 'rise' as const },
  { left: '24%', bottom: '24%', size: 26, delay: '0.6s', duration: '6.2s', mode: 'bob' as const },
  { left: '33%', bottom: '38%', size: 18, delay: '3.2s', duration: '7.8s', mode: 'rise' as const },
  { left: '42%', bottom: '22%', size: 30, delay: '1.1s', duration: '5.9s', mode: 'bob' as const },
  { left: '51%', bottom: '44%', size: 16, delay: '0.4s', duration: '7.2s', mode: 'rise' as const },
  { left: '60%', bottom: '24%', size: 38, delay: '2.4s', duration: '6.1s', mode: 'bob' as const },
  { left: '68%', bottom: '40%', size: 20, delay: '1.7s', duration: '7.5s', mode: 'rise' as const },
  { left: '76%', bottom: '20%', size: 28, delay: '0.8s', duration: '5.4s', mode: 'bob' as const },
  { left: '84%', bottom: '38%', size: 16, delay: '2.8s', duration: '7.0s', mode: 'rise' as const },
  { left: '91%', bottom: '26%', size: 32, delay: '0.3s', duration: '6.0s', mode: 'bob' as const },
  { left: '96%', bottom: '44%', size: 18, delay: '1.9s', duration: '7.6s', mode: 'rise' as const },
]

export const HeroBubbleDivider: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 overflow-hidden leading-none"
      aria-hidden="true"
    >
      {/* Floating glossy soap bubbles hovering above the foam ridge */}
      <div className="relative h-24 sm:h-32 md:h-36 w-full">
        {FLOATING_BUBBLES.map((b, idx) => (
          <span
            key={idx}
            className={`soap-bubble absolute ${
              b.mode === 'rise' ? 'bubble-rise' : 'bubble-bob'
            } ${idx % 2 === 1 ? 'hidden sm:block' : 'block'}`}
            style={
              {
                left: b.left,
                bottom: b.bottom,
                width: `${b.size}px`,
                height: `${b.size}px`,
                '--bubble-delay': b.delay,
                '--bubble-duration': b.duration,
              } as React.CSSProperties
            }
          >
            {/* Tiny specular highlight inside each soap bubble */}
            <span
              className="absolute left-[22%] top-[18%] block rounded-full bg-white/90"
              style={{
                width: `${Math.max(4, Math.round(b.size * 0.24))}px`,
                height: `${Math.max(3, Math.round(b.size * 0.15))}px`,
                transform: 'rotate(-28deg)',
              }}
            />
          </span>
        ))}

        {/* Desktop & Tablet layered foam bubble horizon */}
        <svg
          viewBox="0 0 1440 165"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-[-1px] hidden h-[96px] w-full sm:block md:h-[126px] lg:h-[144px]"
        >
          {/* Layer 1: Soft rose-tinted translucent foam mist */}
          <g fill="#FCEAF1" fillOpacity="0.34">
            <circle cx="45" cy="118" r="64" />
            <circle cx="145" cy="108" r="76" />
            <circle cx="255" cy="122" r="58" />
            <circle cx="360" cy="102" r="82" />
            <circle cx="485" cy="120" r="66" />
            <circle cx="595" cy="96" r="84" />
            <circle cx="725" cy="118" r="70" />
            <circle cx="845" cy="100" r="82" />
            <circle cx="965" cy="116" r="68" />
            <circle cx="1085" cy="98" r="86" />
            <circle cx="1215" cy="116" r="66" />
            <circle cx="1325" cy="102" r="82" />
            <circle cx="1425" cy="120" r="62" />
            <rect x="0" y="128" width="1440" height="40" />
          </g>

          {/* Layer 2: Semi-opaque snowy foam bubbles */}
          <g fill="#FFFFFF" fillOpacity="0.68">
            <circle cx="15" cy="130" r="54" />
            <circle cx="98" cy="124" r="62" />
            <circle cx="198" cy="118" r="58" />
            <circle cx="292" cy="132" r="50" />
            <circle cx="395" cy="118" r="66" />
            <circle cx="508" cy="128" r="54" />
            <circle cx="622" cy="114" r="70" />
            <circle cx="742" cy="130" r="56" />
            <circle cx="858" cy="116" r="68" />
            <circle cx="975" cy="128" r="56" />
            <circle cx="1095" cy="114" r="70" />
            <circle cx="1218" cy="128" r="58" />
            <circle cx="1335" cy="116" r="66" />
            <circle cx="1430" cy="130" r="54" />
            <rect x="0" y="136" width="1440" height="32" />
          </g>

          {/* Layer 3: Solid crisp white scalloped bubbles seamlessly merging into next section */}
          <g fill="#FFFFFF">
            <circle cx="0" cy="144" r="52" />
            <circle cx="74" cy="140" r="50" />
            <circle cx="152" cy="148" r="44" />
            <circle cx="232" cy="134" r="58" />
            <circle cx="316" cy="146" r="46" />
            <circle cx="398" cy="138" r="52" />
            <circle cx="478" cy="148" r="44" />
            <circle cx="562" cy="132" r="60" />
            <circle cx="652" cy="146" r="48" />
            <circle cx="734" cy="136" r="56" />
            <circle cx="822" cy="148" r="46" />
            <circle cx="908" cy="134" r="58" />
            <circle cx="998" cy="146" r="46" />
            <circle cx="1084" cy="136" r="56" />
            <circle cx="1172" cy="148" r="46" />
            <circle cx="1258" cy="132" r="60" />
            <circle cx="1352" cy="144" r="50" />
            <circle cx="1434" cy="138" r="54" />
            <rect x="0" y="148" width="1440" height="22" />
          </g>
        </svg>

        {/* Mobile-proportioned foam bubble ridge (plump round bubbles, never squished) */}
        <svg
          viewBox="0 0 430 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-[-1px] block h-[72px] w-full sm:hidden"
        >
          <g fill="#FCEAF1" fillOpacity="0.38">
            <circle cx="30" cy="64" r="36" />
            <circle cx="98" cy="56" r="42" />
            <circle cx="174" cy="66" r="36" />
            <circle cx="250" cy="54" r="44" />
            <circle cx="332" cy="64" r="38" />
            <circle cx="404" cy="58" r="40" />
            <rect x="0" y="72" width="430" height="26" />
          </g>
          <g fill="#FFFFFF" fillOpacity="0.72">
            <circle cx="18" cy="72" r="30" />
            <circle cx="74" cy="68" r="34" />
            <circle cx="142" cy="72" r="30" />
            <circle cx="212" cy="64" r="38" />
            <circle cx="288" cy="72" r="32" />
            <circle cx="356" cy="66" r="36" />
            <circle cx="420" cy="72" r="30" />
            <rect x="0" y="76" width="430" height="22" />
          </g>
          <g fill="#FFFFFF">
            <circle cx="6" cy="82" r="28" />
            <circle cx="56" cy="78" r="30" />
            <circle cx="112" cy="84" r="26" />
            <circle cx="168" cy="76" r="32" />
            <circle cx="228" cy="84" r="26" />
            <circle cx="284" cy="76" r="32" />
            <circle cx="344" cy="84" r="26" />
            <circle cx="400" cy="78" r="32" />
            <rect x="0" y="84" width="430" height="16" />
          </g>
        </svg>
      </div>
    </div>
  )
}
