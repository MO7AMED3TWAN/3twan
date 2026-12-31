const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function Retrieval() {
  return (
    <>
      <g stroke="currentColor" fill="none">
        {range(3).map((i) => (
          <ellipse
            key={i}
            cx="200"
            cy="112"
            rx="162"
            ry="56"
            opacity=".34"
            transform={`rotate(${i * 25 - 25} 200 112)`}
          />
        ))}
      </g>
      {[
        [54, 63, -12],
        [305, 105, 14],
        [90, 135, 9],
        [265, 32, -10],
      ].map(([x, y, a], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a} 19 24)`}>
          <g className="scSheet" style={{ animationDelay: -i * 1.1 + 's' }}>
            <rect
              width="38"
              height="48"
              rx="6"
              fill="url(#scGlass0)"
              stroke="currentColor"
            />
            <path
              d="M8 12H20 M8 21H30 M8 28H30 M8 35H23"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>
      ))}
      <circle
        cx="200"
        cy="110"
        r="63"
        stroke="currentColor"
        strokeDasharray="1 5"
        fill="none"
        className="scSpin"
      />
      <circle
        cx="200"
        cy="110"
        r="49"
        fill="url(#scGlass0)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M200 74Q205 106 233 110Q205 113 200 146Q195 114 167 110Q195 106 200 74"
        fill="#c3fff4"
        className="scGlow"
      />
      <circle cx="227" cy="85" r="3" fill="#fff3cd" />
    </>
  )
}
function Voice() {
  return (
    <>
      <g stroke="currentColor" fill="none">
        {range(13).map((i) => (
          <path
            key={i}
            opacity=".22"
            d={`M-8 106Q56 ${30 + i * 10} 120 110T262 110T408 110`}
          />
        ))}
        <circle cx="200" cy="110" r="82" strokeDasharray="2 5" opacity=".5" />
        <circle cx="200" cy="110" r="67" fill="url(#scGlass1)" />
        <g strokeWidth="6" strokeLinecap="round">
          {range(39).map((i) => {
            const x = i * 9 + 29
            const h =
              (5 + Math.abs(Math.sin(i * 17)) * 35) *
                Math.sin((i * Math.PI) / 38) +
              2
            return (
              Math.abs(x - 200) > 70 && (
                <path
                  key={i}
                  d={`M${x} ${110 - h}v${2 * h}`}
                  className="scBar"
                  style={{ animationDelay: -i * 0.18 + 's' }}
                />
              )
            )
          })}
        </g>
        <g
          stroke="#ffdfae"
          strokeWidth="4"
          strokeLinecap="round"
          className="scGlow"
        >
          <rect
            x="184"
            y="67"
            width="32"
            height="58"
            rx="16"
            fill="#ffbf7433"
          />
          <path d="M170 105a30 30 0 0 0 60 0M200 136V152M185 152H215" />
          <path d="M185 86h9m-9 10h9m12-10h9m-9 10h9" strokeWidth="2" />
        </g>
      </g>
    </>
  )
}
function Cloud() {
  return (
    <>
      <g stroke="currentColor" fill="none">
        {[-1, 1].map((n) => (
          <g key={n} transform={`translate(200 0) scale(${n} 1)`}>
            {range(3).map((i) => (
              <g key={i} transform={`translate(${-i * 19} ${i * 24})`}>
                <path
                  d="M70 97H120L144 73H179"
                  strokeDasharray="4 5"
                  opacity=".65"
                  className="scWire"
                />
                <circle cx="179" cy="73" r="3" fill="currentColor" />
              </g>
            ))}
          </g>
        ))}
        {range(3).map((i) => (
          <g key={i} transform={`translate(200 ${151 - i * 29})`}>
            <g className="scLayer" style={{ animationDelay: -i * 0.45 + 's' }}>
              <path d="M-94 0L0 -43 94 0V10L0 53 -94 10Z" fill="#152746" />
              <path
                d="M-94 0L0 -43 94 0 0 43Z"
                fill="url(#scGlass2)"
                strokeWidth="1.6"
              />
              <path d="M0 43V53M-70 6L0 37 70 6" opacity=".54" />
              <path
                d="M50 25L71 16"
                stroke="#e1faff"
                strokeWidth="3"
                className="scGlow"
              />
            </g>
          </g>
        ))}
        <path
          d="M170 87a18 18 0 0 1 1-36 29 29 0 0 1 56 4 16 16 0 1 1 2 32Z"
          fill="#28426d"
          stroke="#e2ecff"
          strokeWidth="3"
          className="scGlow"
        />
      </g>
    </>
  )
}
const illustrations = [Retrieval, Voice, Cloud]
export default function ServiceArt({ index }: { index: number }) {
  const Illustration = illustrations[index]
  return (
    <svg className="scArt" viewBox="0 0 400 220" aria-hidden="true">
      <defs>
        <linearGradient id={'scGlass' + index} x2=".8" y2="1">
          <stop stopColor="currentColor" stopOpacity=".72" />
          <stop offset=".52" stopColor="#0d2735" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".32" />
        </linearGradient>
      </defs>
      {range(36).map((i) => (
        <circle
          key={i}
          fill="currentColor"
          cx={(i * 137) % 400}
          cy={(i * i * 31) % 214}
          r={(i % 3) * 0.45 + 0.5}
          opacity=".52"
        />
      ))}
      <Illustration />
    </svg>
  )
}
