const range = (n: number) => Array.from({length: n}, (_, i) => i)

// The two covers use only local vector geometry.
export function Manuscript() {
  return <svg viewBox="0 0 640 260" aria-hidden="true" className="folioArt">
    <defs>
      <linearGradient id="folioVellum" x2="0.35" y2="1">
        <stop stopColor="#fff5c8"/><stop offset=".45" stopColor="#f4b770"/>
        <stop offset="1" stopColor="#925038"/>
      </linearGradient>
      <linearGradient id="folioLeaf" x2=".2" y2="1">
        <stop stopColor="#fff8d8"/><stop offset="1" stopColor="#f9cb8d" stopOpacity=".14"/>
      </linearGradient>
      <pattern id="folioTiles" width="72" height="72" patternUnits="userSpaceOnUse">
        <path d="M0 0H72V72H0Z M36 0L72 36 36 72 0 36Z M15 15H57V57H15Z" stroke="#fdd396" fill="none" strokeWidth=".7"/>
      </pattern>
      <g id="folioHalf">
        <path d="M0 0Q-48 -31 -140 -16L-108 -87Q-42 -100 0 -63Z" fill="#113332" stroke="#f0ba75" strokeWidth="2"/>
        {range(6).map(i=><path key={i} transform={'translate(0 '+(-5-i*3)+')'} d="M0 0Q-46 -34 -129 -18L-101 -82Q-42 -97 0 -63Z" fill="#322922" stroke="url(#folioVellum)"/>)}
        {range(4).map(i=><path key={i} d={`M0 -21 Q-34 ${-60-i*13} ${-121+i*13} ${-45-i*14} L${-97+i*10} ${-104-i*10} Q-22 ${-107-i*9} 0 -83Z`} fill="url(#folioLeaf)" stroke="#ffe0a2" strokeWidth="1.3"/>)}
      </g>
    </defs>
    <rect width="640" height="260" fill="url(#folioTiles)" opacity=".10"/>
    <g transform="translate(320 147)" stroke="#fbc47a" fill="none">
      {range(3).map(i=><circle key={i} r={123+i*13} opacity=".45" strokeDasharray={i===1?'1 5':'none'}/>)}
      {range(16).map(i=><path key={i} transform={'rotate('+22.5*i+')'} d="M-39 -92 L0 -121 39 -92 0 -58Z" opacity=".32"/>)}
      <path d="M-293 0H-150M150 0H293" opacity=".36"/>
      {[-1,1].map(n=><path key={n} transform={'translate('+n*206+' 0)'} d="M0 -9Q1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9" fill="#ffdc97"/>)}
    </g>
    <g transform="translate(320 229)">
      <use href="#folioHalf"/><use href="#folioHalf" transform="scale(-1 1)"/>
    </g>
    <g fill="#ffe2a9" className="folioDust">
      {range(63).map(i=><circle key={i} cx={320+Math.sin(i*17)*((i*37)%175)} cy={30+i*71%133} r={i%4*.45+.45} opacity={.35+i%7*.1}/>)}
      <path d="M320 49 Q322 73 340 75Q322 77 320 101Q318 77 300 75Q318 73 320 49"/>
    </g>
  </svg>
}

export function Soundscape() {
  return <svg viewBox="0 0 640 260" className="folioArt" aria-hidden="true">
    <defs>
      <linearGradient id="folioSound">
        <stop stopColor="#308dd7" stopOpacity=".12"/><stop offset=".3" stopColor="#58bfff"/>
        <stop offset=".54" stopColor="#9bffdf"/><stop offset=".78" stopColor="#42cdc8"/>
        <stop offset="1" stopColor="#3284df" stopOpacity=".2"/>
      </linearGradient>
      <pattern id="folioGrid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M24 0H0V24" fill="none" stroke="#81f6f7" strokeWidth=".7"/>
      </pattern>
    </defs>
    <rect width="640" height="260" fill="url(#folioGrid)" opacity=".2"/>
    <g stroke="url(#folioSound)" fill="none">
      {range(26).map(i=><path key={i} d={`M-5 130 C 100 ${50+i*5} 142 ${284-i*10} 243 133 S 365 ${i*8-86} 440 128 S 566 ${234-i*6} 645 130`} opacity=".24" strokeWidth=".9"/>)}
      <path strokeWidth="3" strokeLinecap="round" d={range(135).map(i=>{
        const peak = (n:number,w:number) => Math.exp(-(((i-n)/w)**2))
        const h = 2+(peak(30,7)*41+peak(51,5)*85+peak(66,6)*118+peak(86,8)*68+peak(108,5)*36)*(.25+.75*Math.abs(Math.sin(i*23.37)))
        return 'M'+(18+i*4.5)+' '+(130-h).toFixed(1)+'V'+(130+h).toFixed(1)
      }).join('')}/>
    </g>
    <g className="folioCursor" fill="#cafff1">
      <path d="M320 23V237" stroke="currentColor"/><circle cx="320" cy="23" r="4"/>
    </g>
  </svg>
}
