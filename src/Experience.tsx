import { BrainCircuit, CloudCog, MessagesSquare } from 'lucide-react'
import { experience } from './portfolio'
import { paths } from './marks'
import './Experience.css'

// The three stops sit at the centers of the 30%, 30% and 40% columns.
// The lower branch follows the consulting work that continues alongside Huawei.
function CareerRoutes() {
  const route =
    'M0 114 C65 87 85 131 180 131 C319 131 340 30 462 84 Q509 104 540 104 C677 104 671 163 803 124 S905 86 960 86 C1066 86 1104 23 1200 38'
  const consulting = 'M180 131 C290 131 320 177 457 177 H1082'
  return (
    <svg
      className="careerRoutes"
      viewBox="0 0 1200 214"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="careerGradient">
          <stop stopColor="var(--accent)" stopOpacity="0" />
          <stop offset=".14" stopColor="var(--accent)" />
          <stop offset=".42" stopColor="var(--jade)" />
          <stop offset=".86" stopColor="var(--jade)" />
          <stop offset="1" stopColor="var(--jade)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#careerGradient)">
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(0 ${side * 7})`}>
            <path
              d={route}
              strokeDasharray="1 6"
              strokeLinecap="round"
              opacity=".58"
            />
          </g>
        ))}
        <path d={route} className="routeLight" strokeWidth="5" opacity=".48" />
        <path
          d={route}
          pathLength="1"
          className="drawRoute"
          strokeWidth="1.7"
        />
      </g>
      <g stroke="var(--accent)">
        <path d={consulting} opacity=".53" />
        <path
          d={consulting}
          className="routePulse"
          strokeWidth="2"
          strokeDasharray="3 15"
          strokeLinecap="round"
        />
        <path d="M1075 171l8 6-8 6" strokeWidth="1.7" strokeLinejoin="round" />
      </g>
      <g fill="var(--jade)">
        {[
          [376, 70],
          [711, 136.6],
          [1054, 68],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="8" opacity=".15" />
            <circle r="3" />
          </g>
        ))}
      </g>
      <g fill="var(--accent)">
        {[
          [66, 56, 1],
          [277, 97, 0.55],
          [673, 60, 0.75],
          [810, 41, 0.5],
          [1114, 117, 1],
        ].map(([x, y, k]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${k})`}
            d="M0 -9Q1 -1 8 0Q1 1 0 9Q-1 1 -8 0Q-1 -1 0 -9Z"
          />
        ))}
      </g>
    </svg>
  )
}

export default function Experience() {
  return (
    <div className="careerMap">
      <CareerRoutes />
      <ol className="careerStops">
        {experience.map(({ role, period, company, description }) => {
          const freelance = role.startsWith('Freelance')
          const Icon = freelance
            ? MessagesSquare
            : role === 'AI Engineer'
              ? BrainCircuit
              : CloudCog
          const active = /present/i.test(period)
          return (
            <li
              key={role}
              className={
                freelance
                  ? 'consultingStop'
                  : active
                    ? 'currentStop'
                    : undefined
              }
            >
              <div className="careerPoint" aria-hidden="true">
                <span className="careerOrbit" />
                <span className="careerIcon">
                  <Icon />
                </span>
              </div>
              <div className="careerDate">
                {active && <span aria-hidden="true" />}
                {period.replace(' - ', ' – ').replace('present', 'Present')}
              </div>
              <h3>{role}</h3>
              <div className="careerTeam">
                {!freelance && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={paths.huawei} />
                  </svg>
                )}
                {freelance ? 'Upwork, Mostaql & Khamsat' : company}
              </div>
              <p>{description}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
