// A single oblique projection keeps the die, substrate, and pin grid aligned.
const plane = (y) => `matrix(.91 .46 -.91 .46 320 ${y})`;
const rows = Array.from({ length: 12 }, (_, i) => i);
const tracks = [
  "M-10 188h53l42 22h75", "M-10 202h48l40 21h69",
  "M12 236h68l43 22h45", "M44 296h58l40-21h49",
  "M8 332h43l56-29h131", "M-5 352h51l67-35h130",
  "M80 372h45l61-32h62", "M162 391h21l71-37h18",
];
const blocks = [
  [-75, -75, 46, 32], [-25, -75, 22, 32], [1, -75, 74, 32],
  [-75, -39, 32, 56], [-75, 21, 32, 54], [-39, 42, 63, 33],
  [28, 42, 47, 33], [42, -39, 33, 32], [42, -3, 33, 41],
];

export default function ChipIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 640 460" width="640" height="460" className="h-auto w-full select-none">
      <defs>
        <radialGradient id="falloff">
          <stop offset=".53" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="fade"><rect width="640" height="460" fill="url(#falloff)" /></mask>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1.05" fill="currentColor" />
        </pattern>
        <pattern id="cells" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 1h5M0 3h5M0 5h5" stroke="#b7daff" strokeWidth=".8" />
        </pattern>
        <pattern id="connectors" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect x="2" y="2" width="7" height="7" rx="1" fill="#c6e0ff" />
        </pattern>
        <linearGradient id="substrate" x2="1" y2="1">
          <stop stopColor="#1051aa" /><stop offset="1" stopColor="#092657" />
        </linearGradient>
        <linearGradient id="silicon" x2=".8" y2="1">
          <stop stopColor="#598ef2" /><stop offset=".45" stopColor="#235fd1" /><stop offset="1" stopColor="#123b8b" />
        </linearGradient>
        <linearGradient id="glass" x2="1" y2=".45">
          <stop stopColor="#88baff" /><stop offset=".55" stopColor="#dbeaff" /><stop offset="1" stopColor="#81b2f9" />
        </linearGradient>
        <radialGradient id="ball" cx=".32" cy=".2" r=".8">
          <stop stopColor="#fff" /><stop offset=".6" stopColor="#93b2d6" /><stop offset="1" stopColor="#34538a" />
        </radialGradient>
        <filter id="blur" x="-35%" y="-60%" width="170%" height="250%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <g id="routing" stroke="currentColor" strokeWidth="1.2" fill="none">
          {tracks.map((path) => <path key={path} d={path} />)}
          <path d="M40 146h23l82 42h43M82 114h28l48 25h45" />
          {[[40,146],[82,114],[12,236],[44,296],[80,372],[162,391]].map(([x,y]) => (
            <circle key={y} cx={x} cy={y} r="3" strokeWidth="2" />
          ))}
        </g>
        <g id="pin-row">
          {rows.map((i) => <circle key={i} cx={i * 16.38} r="5.2" fill="url(#ball)" />)}
        </g>
        <g id="wires" fill="none" stroke="currentColor" strokeWidth="1.1">
          {rows.map((i) => (
            <path key={i} d={`M${-66 + i * 12} -59v-14l${i * 5 - 27} -23v-11`} />
          ))}
        </g>
      </defs>

      <g mask="url(#fade)" className="accent">
        <rect width="640" height="460" fill="url(#grid)" opacity=".29" />
        <g opacity=".43">
          <use href="#routing" />
          <use href="#routing" transform="translate(640) scale(-1 1)" />
        </g>
      </g>
      <path d="M112 305L320 197 528 305 320 419Z" filter="url(#blur)" fill="#144aa0" opacity=".18" />
      <g transform="translate(320 203)">
        {rows.map((i) => <use key={i} href="#pin-row" transform={`translate(${-i * 16.38} ${i * 8.28}) skewY(26.8)`} />)}
      </g>
      <g strokeLinejoin="round">
        <path d="M110.7 279L320 384.8 529.3 279v17L320 401.8 110.7 296Z" fill="#0c2451" />
        <path d="M110.7 279L320 384.8v17L110.7 296Z" fill="#234f91" />
        <path d="M111 289l209 106 209-106" stroke="#6093e1" fill="none" strokeWidth="1.4" />
        <g transform={plane(279)}>
          <rect x="-115" y="-115" width="230" height="230" fill="url(#substrate)" stroke="#80b5ff" />
          <rect x="-108" y="-108" width="216" height="216" fill="url(#connectors)" />
          <rect x="-96" y="-96" width="192" height="192" fill="#163971" />
          {[0,90,180,270].map((a) => <use key={a} href="#wires" transform={`rotate(${a})`} color="#5c97f4" />)}
        </g>
        <path d="M112 216v63M528 216v63M320 323v62M160 137v80M480 137v80M320 218v61" fill="none" strokeDasharray="4 5" stroke="currentColor" className="accent" opacity=".65" />
        <path d="M111 216L320 322 529 216v8L320 330 111 224Z" fill="#6995dc" stroke="#5585cc" />
        <g transform={plane(216)}>
          <rect x="-115" y="-115" width="230" height="230" fill="url(#glass)" fillOpacity=".93" stroke="#3b7fe7" strokeWidth="1.5" />
          <rect x="-106" y="-106" width="212" height="212" stroke="white" fill="none" />
          {[0,90,180,270].map((a) => <use key={a} href="#wires" transform={`rotate(${a})`} color="#467ec8" />)}
          <rect x="-72" y="-72" width="144" height="144" fill="#598fdd" stroke="#ebf5ff" strokeWidth="3" />
          <rect x="-66" y="-66" width="132" height="132" fill="url(#connectors)" />
        </g>
        <path d="M156 137L320 220 484 137v15L320 235 156 152Z" fill="#113576" />
        <path d="M156 137L320 220v15L156 152Z" fill="#4979ce" />
        <path d="M156 148l164 83 164-83" stroke="#8ebeff" fill="none" />
        <g transform={plane(137)}>
          <rect x="-90" y="-90" width="180" height="180" fill="url(#silicon)" stroke="#83afff" strokeWidth="2" />
          <rect x="-84" y="-84" width="168" height="168" fill="none" stroke="#acd5ff" />
          <rect x="-80" y="-80" width="160" height="160" fill="none" stroke="#acd5ff" strokeDasharray="1 3" strokeWidth="4" />
          {blocks.map(([x, y, width, height]) => (
            <rect key={x + ":" + y} x={x} y={y} width={width} height={height} fill="url(#cells)" stroke="#9fcaff" />
          ))}
          <rect x="-39" y="-39" width="77" height="77" fill="#103a90" stroke="#dbeafe" />
          <rect x="-32" y="-32" width="63" height="63" fill="url(#silicon)" stroke="#699fee" />
          <path d="M14-16H-6a8 8 0 0 0 0 16H6a8 8 0 0 1 0 16h-20" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
