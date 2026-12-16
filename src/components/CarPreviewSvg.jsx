const silhouettes = {
  urban: {
    side: {
      body: 'M61 177 Q69 162 96 157 L151 149 C177 116 209 98 258 95 L328 95 C369 97 399 117 425 148 L518 155 Q547 159 565 178 L563 205 H524 C522 179 502 159 477 159 C452 159 432 179 430 205 H224 C222 179 202 159 177 159 C152 159 132 179 130 205 H70 Z',
      glass: 'M163 145 C188 117 215 104 260 101 L290 101 V143 Z M301 101 H327 C362 103 386 121 406 145 H301 Z',
      seam: 'M296 102 V146 M300 150 V192 M421 151 L484 155',
    },
    threeQuarter: {
      body: 'M91 169 L137 128 Q160 106 221 94 L342 92 L455 126 L515 161 L545 192 L524 220 L450 231 L164 222 L103 197 Z',
      glass: 'M174 127 Q194 106 228 99 L314 99 L354 124 L294 154 L151 147 Z M328 101 L375 113 L416 137 L308 151 L367 125 Z',
      seam: 'M304 99 L296 152 M169 151 L156 192 M395 146 L428 193',
    },
  },
  sedan: {
    side: {
      body: 'M60 178 Q71 163 100 158 L157 149 C200 121 245 94 312 92 L359 94 C398 96 425 117 454 148 L519 155 Q549 159 566 178 L563 205 H524 C522 179 502 159 477 159 C452 159 432 179 430 205 H224 C222 179 202 159 177 159 C152 159 132 179 130 205 H70 Z',
      glass: 'M171 145 C208 119 246 103 302 99 L327 100 L326 143 Z M338 100 L357 101 C392 103 418 121 437 145 H338 Z',
      seam: 'M332 101 L332 146 M337 150 V192 M451 151 L492 155',
    },
    threeQuarter: {
      body: 'M84 173 L129 134 Q157 108 228 91 L347 91 L468 128 L520 162 L547 193 L526 218 L449 230 L160 221 L99 199 Z',
      glass: 'M165 132 Q193 105 234 97 L316 98 L353 123 L292 151 L145 147 Z M328 100 L373 113 L420 139 L306 151 L367 124 Z',
      seam: 'M303 98 L294 151 M161 151 L148 193 M397 147 L431 193',
    },
  },
  suv: {
    side: {
      body: 'M61 177 Q69 161 97 156 L151 147 L165 106 Q168 94 184 91 H370 C407 92 435 114 461 148 L520 155 Q550 159 567 178 L564 205 H524 C522 179 502 159 477 159 C452 159 432 179 430 205 H224 C222 179 202 159 177 159 C152 159 132 179 130 205 H70 Z',
      glass: 'M174 142 L187 106 Q190 100 199 100 H283 V142 Z M296 100 H366 C400 101 425 119 443 142 H296 Z',
      seam: 'M289 101 V146 M294 150 V192 M451 151 L496 155',
    },
    threeQuarter: {
      body: 'M83 170 L127 132 Q154 108 214 88 L369 87 L472 125 L522 160 L550 193 L529 222 L448 233 L159 224 L98 199 Z',
      glass: 'M158 130 Q181 103 222 94 L303 94 L348 122 L287 153 L140 148 Z M316 96 L369 106 L424 137 L302 151 L365 124 Z',
      seam: 'M299 94 L290 152 M155 152 L144 194 M401 147 L435 198',
    },
  },
  crossover: {
    side: {
      body: 'M61 177 Q69 161 97 156 L151 148 L164 120 Q170 103 187 101 H349 C389 102 423 119 451 148 L520 155 Q550 159 567 178 L564 205 H524 C522 179 502 159 477 159 C452 159 432 179 430 205 H224 C222 179 202 159 177 159 C152 159 132 179 130 205 H70 Z',
      glass: 'M173 143 L188 116 Q192 109 203 109 H285 V143 Z M298 109 H347 C383 110 412 125 434 143 H298 Z',
      seam: 'M291 110 V147 M296 151 V192 M451 151 L496 155',
    },
    threeQuarter: {
      body: 'M84 171 L129 132 Q157 107 221 91 L359 91 L465 126 L519 161 L548 193 L526 221 L449 231 L160 223 L99 199 Z',
      glass: 'M163 130 Q187 105 230 96 L312 96 L352 122 L291 152 L145 147 Z M325 98 L370 109 L421 138 L305 151 L367 124 Z',
      seam: 'M302 97 L293 152 M160 151 L148 193 M398 147 L432 195',
    },
  },
  pickup: {
    side: {
      body: 'M61 177 Q69 162 97 157 L151 149 L169 111 Q173 99 187 99 H330 C363 99 388 120 410 148 L430 149 V124 H517 V154 L521 155 Q551 159 568 178 L565 205 H524 C522 179 502 159 477 159 C452 159 432 179 430 205 H224 C222 179 202 159 177 159 C152 159 132 179 130 205 H70 Z',
      glass: 'M178 143 L193 114 Q196 107 206 107 H279 V143 Z M291 107 H327 C357 109 378 125 394 143 H291 Z',
      seam: 'M285 108 V147 M291 151 V192 M424 129 V150 M437 129 H507',
    },
    threeQuarter: {
      body: 'M84 173 L129 135 Q158 108 218 91 L351 91 L465 126 L512 151 H548 L562 174 L548 198 L519 219 L449 231 L159 221 L99 199 Z',
      glass: 'M162 132 Q189 105 230 96 L308 96 L348 122 L289 151 L145 147 Z M320 98 L366 109 L411 136 L302 151 L363 124 Z',
      seam: 'M300 97 L291 152 M159 151 L147 194 M400 147 L433 194 M459 139 L508 155',
    },
  },
}

function categoryFor(car) {
  const category = `${car?.category ?? ''} ${car?.name ?? ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

  if (/pickup|pick-up|camioneta/.test(category)) return 'pickup'
  if (/crossover|cross-over/.test(category)) return 'crossover'
  if (/suv|sport utility/.test(category) || /terra/.test(category)) return 'suv'
  if (/sedan|saloon/.test(category) || /tour/.test(category)) return 'sedan'
  return 'urban'
}

function Rim({ x, y, wheelId, radius = 38, oval = false }) {
  const premiumRim = wheelId === '20' || wheelId === 'custom'
  const spokeCount = premiumRim ? 10 : 5
  const scaleX = oval ? 0.76 : 1

  return (
    <g transform={`translate(${x} ${y}) scale(${scaleX} 1)`}>
      <circle r={radius + 6} fill="#091014" stroke="#35464b" strokeWidth="2" />
      <circle r={radius} fill="#26363b" stroke="#9baea9" strokeWidth="3" />
      <circle r={radius * 0.68} fill="#111a1e" stroke="#526660" strokeWidth="2" />
      {Array.from({ length: spokeCount }, (_, index) => (
        <path
          key={index}
          d={`M0 ${-radius * 0.58} L0 ${-radius * 0.16}`}
          transform={`rotate(${(360 / spokeCount) * index})`}
          stroke={premiumRim ? '#d5d0c6' : '#c2beb5'}
          strokeWidth={premiumRim ? '3.2' : '4.5'}
          strokeLinecap="round"
        />
      ))}
      <circle r={radius * 0.15} fill="#9eafa9" />
    </g>
  )
}

function SideView({ profile, paint, wheelId, lampFilter }) {
  const rimRadius = wheelId === '20' || wheelId === 'custom' ? 31 : 28

  return (
    <>
      <ellipse cx="316" cy="239" rx="247" ry="15" fill="#040809" opacity=".65" />
      <path d="M54 240 H579" stroke="#52645f" strokeWidth="2" strokeLinecap="round" opacity=".65" />
      <Rim x={177} y={204} wheelId={wheelId} radius={rimRadius} />
      <Rim x={477} y={204} wheelId={wheelId} radius={rimRadius} />
      <path d={profile.body} fill={paint} stroke="#9bb2ad" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={profile.glass} fill="url(#car-glass)" stroke="#74918c" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M177 112 Q223 99 276 103 L255 110 Q214 109 186 124 Z" fill="#effffc" opacity=".3" />
      <path d={profile.seam} fill="none" stroke="#19302f" strokeWidth="2" opacity=".72" />
      <path d="M96 165 L133 157" stroke="#f0dfae" strokeWidth="7" strokeLinecap="round" filter={`url(#${lampFilter})`} />
      <path d="M96 165 L133 157" stroke="#fff8e8" strokeWidth="3" strokeLinecap="round" />
      <path d="M529 164 L551 169" stroke="#ff866e" strokeWidth="5" strokeLinecap="round" filter={`url(#${lampFilter})`} />
      <path d="M529 164 L551 169" stroke="#ffd1c7" strokeWidth="2" strokeLinecap="round" />
      <path d="M156 187 Q302 202 449 188" fill="none" stroke="#f5fffc" strokeWidth="2" opacity=".28" />
      <path d="M139 217 H214 M441 217 H514" stroke="#07100f" strokeWidth="3" opacity=".8" />
    </>
  )
}

function ThreeQuarterView({ profile, paint, wheelId, lampFilter }) {
  const rimRadius = wheelId === '20' || wheelId === 'custom' ? 30 : 27

  return (
    <>
      <ellipse cx="320" cy="239" rx="235" ry="17" fill="#040809" opacity=".65" />
      <path d="M66 240 H567" stroke="#52645f" strokeWidth="2" strokeLinecap="round" opacity=".65" />
      <Rim x={465} y={205} wheelId={wheelId} radius={rimRadius - 3} oval />
      <path d={profile.body} fill={paint} stroke="#9bb2ad" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={profile.glass} fill="url(#car-glass)" stroke="#74918c" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M175 129 Q205 105 253 101 L297 103 L270 113 Q220 112 183 139 Z" fill="#effffc" opacity=".31" />
      <path d={profile.seam} fill="none" stroke="#19302f" strokeWidth="2" opacity=".76" />
      <path d="M91 168 Q113 158 138 162 L151 172 Q127 180 105 183 Z" fill="#f0dfae" filter={`url(#${lampFilter})`} />
      <path d="M95 169 Q116 162 139 165 L148 172 Q126 178 105 180 Z" fill="#fff8e8" />
      <path d="M458 141 L487 150" stroke="#ff866e" strokeWidth="5" strokeLinecap="round" filter={`url(#${lampFilter})`} />
      <Rim x={180} y={211} wheelId={wheelId} radius={rimRadius + 3} oval />
      <path d="M120 198 L170 211 M365 205 L427 213" stroke="#07100f" strokeWidth="3" opacity=".76" />
      <path d="M158 179 Q299 196 431 174" fill="none" stroke="#f5fffc" strokeWidth="2" opacity=".24" />
    </>
  )
}

export default function CarPreviewSvg({ car, colorHex, wheelId, view = 'side', className = '' }) {
  const category = categoryFor(car)
  const profile = silhouettes[category]
  const paint = /^#[0-9a-f]{6}$/i.test(colorHex ?? '') ? colorHex : '#777A7A'
  const mode = view === 'front3q' ? 'threeQuarter' : 'side'
  const lampFilter = 'car-lamp-glow'
  const viewLabel = view === 'front3q' ? 'vista frontal tres cuartos' : 'vista lateral'

  return (
    <svg
      className={className}
      viewBox="0 0 620 270"
      role="img"
      aria-label={`${car?.name ?? 'Vehículo eléctrico'}, ${viewLabel}`}
      focusable="false"
    >
      <defs>
        <linearGradient id="car-glass" x1="0" x2="0.8" y1="0" y2="1">
          <stop offset="0" stopColor="#b7d7d0" stopOpacity=".92" />
          <stop offset=".42" stopColor="#41635f" stopOpacity=".96" />
          <stop offset="1" stopColor="#17292a" />
        </linearGradient>
        <linearGradient id="car-paint-glint" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".34" />
          <stop offset=".42" stopColor="#ffffff" stopOpacity=".04" />
          <stop offset="1" stopColor="#06110f" stopOpacity=".28" />
        </linearGradient>
        <filter id={lampFilter} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {mode === 'threeQuarter'
        ? <ThreeQuarterView profile={profile.threeQuarter} paint={paint} wheelId={wheelId} lampFilter={lampFilter} />
        : <SideView profile={profile.side} paint={paint} wheelId={wheelId} lampFilter={lampFilter} />}
      <path d="M160 185 Q315 202 451 183" fill="none" stroke="url(#car-paint-glint)" strokeWidth="10" opacity=".55" />
    </svg>
  )
}
