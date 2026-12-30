// Interactive map for "Local Market Discovery": example cities across Nigeria joined like a web.
// The outline is a simplified country shape. City positions are longitude and latitude.
import { useState } from 'react'

const outline = [[8.5, 4.77], [7.46, 4.41], [7.08, 4.46], [6.7, 4.24], [5.9, 4.26], [5.36, 4.89], [5.03, 5.61], [4.33, 6.27], [3.57, 6.26], [2.69, 6.26], [2.75, 7.87], [2.72, 8.51], [2.91, 9.14], [3.22, 9.44], [3.71, 10.06], [3.6, 10.33], [3.8, 10.73], [3.57, 11.33], [3.61, 11.66], [3.68, 12.55], [3.97, 12.96], [4.11, 13.53], [4.37, 13.75], [5.44, 13.87], [6.45, 13.49], [6.82, 13.12], [7.33, 13.1], [7.8, 13.34], [9.01, 12.83], [9.52, 12.85], [10.11, 13.28], [10.7, 13.25], [10.99, 13.39], [11.53, 13.33], [12.3, 13.04], [13.08, 13.6], [13.32, 13.56], [14, 12.46], [14.18, 12.48], [14.58, 12.09], [14.47, 11.9], [14.42, 11.57], [13.57, 10.8], [13.31, 10.16], [13.17, 9.64], [12.96, 9.42], [12.75, 8.72], [12.22, 8.31], [12.06, 7.8], [11.84, 7.4], [11.75, 6.98], [11.06, 6.64], [10.5, 7.06], [10.12, 7.04], [9.52, 6.45], [9.23, 6.44], [8.76, 5.48]]
const cities = [
  ['Lagos', 3.38, 6.52, 'end'], ['Ibadan', 3.95, 7.4, 'end'], ['Ilorin', 4.55, 8.5, 'end'], ['Sokoto', 5.24, 13.06], ['Kano', 8.52, 12],
  ['Kaduna', 7.44, 10.52, 'end'], ['Abuja', 7.49, 9.06], ['Jos', 8.89, 9.92], ['Maiduguri', 13.15, 11.83, 'end'], ['Makurdi', 8.53, 7.73],
  ['Benin City', 5.62, 6.33, 'middle'], ['Enugu', 7.5, 6.45], ['Port Harcourt', 7.03, 4.82],
]
const links = [[0, 1], [1, 2], [0, 10], [2, 6], [3, 4], [3, 5], [4, 5], [5, 6], [6, 7], [4, 8], [7, 8], [6, 9], [7, 9], [9, 11], [10, 11], [10, 12], [11, 12], [0, 6], [4, 7], [2, 5]]
const px = (lon, lat) => [(lon - 2.2) * 46, (14.2 - lat) * 46]
const shape = `M${outline.map(([a, b]) => px(a, b).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`

export default function MarketMap() {
  const [active, setActive] = useState(6)
  const near = new Set(links.filter((l) => l.includes(active)).flat())
  const order = cities.map((_, i) => i).sort((a, b) => (a === active) - (b === active))
  return (
    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#d9ecdf] to-[#f3efc9] p-3">
      <svg viewBox="-60 0 690 465" className="h-full w-full" role="group" aria-label="Map of Nigeria with example market locations joined together">
        <path d={shape} fill="#8fc48f" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        {links.map(([a, b]) => {
          const on = a === active || b === active
          const [x1, y1] = px(cities[a][1], cities[a][2]), [x2, y2] = px(cities[b][1], cities[b][2])
          const d = `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * 0.12} ${(y1 + y2) / 2 - (x2 - x1) * 0.12} ${x2} ${y2}`
          return <path key={`${a}-${b}`} d={d} fill="none" stroke={on ? '#9c4326' : '#144d2e'} strokeOpacity={on ? 1 : 0.4} strokeWidth={on ? 3.5 : 1.5} className={on ? 'flow-line' : ''} />
        })}
        {order.map((i) => {
          const [name, lon, lat, side] = cities[i]
          const [x, y] = px(lon, lat), on = i === active
          return (
            // No focus box: the selected city already turns red and grows, also with the keyboard.
            <g key={name} role="button" tabIndex={0} aria-pressed={on} aria-label={name} className="cursor-pointer outline-none" onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <circle cx={x} cy={y} r="22" fill="transparent" />
              <path transform={`translate(${x} ${y}) scale(${on ? 1.5 : near.has(i) ? 1.15 : 0.9})`} d="M0 0C-7-9-9-13-9-17a9 9 0 0 1 18 0c0 4-2 8-9 17Z" fill={on ? '#9c4326' : '#0e3a22'} stroke="#fff" strokeWidth="1.5" />
              <text x={x + (side === 'middle' ? 0 : side ? -13 : 13)} y={y + (side === 'middle' ? 22 : 4)} pointerEvents="none" textAnchor={side || 'start'} fontSize={on ? 25 : 20} fontWeight="700" fill={on ? '#7c3119' : '#0e3a22'} stroke="#eef5e8" strokeWidth="4" paintOrder="stroke">{name}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
