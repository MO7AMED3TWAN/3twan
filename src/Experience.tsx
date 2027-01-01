import {
  BrainCircuit,
  CloudCog,
  Network,
  MessagesSquare,
  Plus,
} from 'lucide-react'
import { experience, otherWork, evaluations, profile } from './portfolio'
import { paths } from './marks'
import './Experience.css'

// The three stops sit at the centers of the 30%, 30% and 40% columns.
function CareerRoutes() {
  const route =
    'M0 114 C65 87 85 131 180 131 C319 131 340 30 462 84 Q509 104 540 104 C677 104 671 163 803 124 S905 86 960 86 C1066 86 1104 23 1200 38'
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
        {experience.map(({ role, period, company, description }, i) => {
          const Icon = [CloudCog, Network, BrainCircuit][i]
          return (
            <li
              key={role}
              className={['currentStop', 'regionalStop', 'firstStop'][i]}
            >
              <div className="careerPoint" aria-hidden="true">
                <span className="careerOrbit" />
                <span className="careerIcon">
                  <Icon />
                </span>
              </div>
              <div className="careerDate">
                {i === 0 && <span aria-hidden="true" />}
                {period}
              </div>
              <h3>{role}</h3>
              <div className="careerTeam">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={paths.huawei} />
                </svg>
                {company}
              </div>
              <p>{description}</p>
            </li>
          )
        })}
      </ol>
      <div className="sideWork">
        <MessagesSquare />
        <strong>Cairo ICT 2026</strong>
        <span>{profile.achievements[1]}</span>
      </div>
      <details className="pastWork" open>
        <summary>
          Customer evaluations in Egypt <Plus />
        </summary>
        <ol className="caseGrid">
          {evaluations.map((item) => (
            <li key={item.title}>
              <small>{item.title}</small>
              <h4>{item.result}</h4>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </details>
      <details className="pastWork">
        <summary>
          Teaching, training &amp; community leadership <Plus />
        </summary>
        <ol>
          {otherWork.map((job) => (
            <li key={job.role}>
              <small>{job.period}</small>
              <h4>{job.role}</h4>
              <strong>{job.company}</strong>
              <p>{job.description}</p>
            </li>
          ))}
        </ol>
      </details>
    </div>
  )
}
