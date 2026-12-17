import type { ReactElement, ReactNode } from 'react';
import type { VerdictTone } from '../engine/types.ts';

type ArtProps = {
  className?: string;
};

const PAPER = '#FAF7F2';
const INK = '#101828';
const COBALT = '#2457F5';
const SKY = '#7DB4FF';
const CORAL = '#FF5E4D';
const PINK = '#FF9FB2';
const YELLOW = '#FFD23F';
const LIME = '#C9F45A';
const MINT = '#86EDC0';
const TEAL = '#0E9F8E';
const VIOLET = '#6D3BF5';

function Svg({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) {
  return (
    <svg
      className={className ? `art ${className}` : 'art'}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function Spark({ x, y, size, fill }: { x: number; y: number; size: number; fill: string }) {
  const s = size;
  const m = s * 0.28;
  return (
    <path
      d={`M${x} ${y - s} L${x + m} ${y - m} L${x + s} ${y} L${x + m} ${y + m} L${x} ${y + s} L${x - m} ${y + m} L${x - s} ${y} L${x - m} ${y - m} Z`}
      fill={fill}
    />
  );
}

export function HeroArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 960 640" className={className}>
      <rect width="960" height="640" fill="#1C44CF" />
      <circle cx="820" cy="70" r="210" fill={COBALT} />
      <circle cx="820" cy="70" r="118" fill={YELLOW} />
      <path d="M0 544 H960 V640 H0 Z" fill="#123399" />
      <circle cx="80" cy="90" r="42" fill="none" stroke={SKY} strokeWidth="14" />
      <circle cx="80" cy="90" r="12" fill={SKY} />

      <g transform="rotate(-11 240 330)">
        <rect x="48" y="286" width="84" height="88" rx="20" fill={YELLOW} />
        <rect x="86" y="362" width="42" height="92" rx="18" fill={CORAL} />
        <path d="M118 300 L344 208 L344 452 L118 360 Z" fill={CORAL} />
        <path d="M118 330 L344 300 L344 360 L118 366 Z" fill="#FF7C6D" />
        <ellipse cx="344" cy="330" rx="34" ry="122" fill="#FF8C7E" />
        <ellipse cx="344" cy="330" rx="17" ry="92" fill="#2A0E18" />
      </g>

      <path d="M404 196 Q490 330 404 466" fill="none" stroke={YELLOW} strokeWidth="18" strokeLinecap="round" />
      <path d="M462 152 Q574 330 462 510" fill="none" stroke={LIME} strokeWidth="14" strokeLinecap="round" />

      <g transform="rotate(-16 566 170)">
        <rect x="496" y="112" width="140" height="108" rx="14" fill={PAPER} />
        <path d="M604 112 L636 144 L604 144 Z" fill={SKY} />
        <rect x="520" y="144" width="66" height="10" rx="5" fill="#C7D4EE" />
        <rect x="520" y="166" width="92" height="10" rx="5" fill="#C7D4EE" />
        <rect x="520" y="188" width="50" height="10" rx="5" fill="#C7D4EE" />
      </g>
      <g transform="rotate(8 566 320)">
        <rect x="486" y="262" width="128" height="98" rx="14" fill={MINT} />
        <rect x="508" y="288" width="62" height="10" rx="5" fill="#0C5C4D" />
        <rect x="508" y="310" width="84" height="10" rx="5" fill="#0C5C4D" opacity="0.55" />
      </g>
      <g transform="rotate(-6 548 500)">
        <rect x="478" y="446" width="132" height="102" rx="14" fill={YELLOW} />
        <path d="M566 474 l-26 34 h22 l-10 30 30 -40 h-22 z" fill={INK} />
      </g>

      <g transform="rotate(38 760 390)">
        <rect x="742" y="398" width="46" height="176" rx="23" fill={YELLOW} />
        <rect x="752" y="420" width="10" height="120" rx="5" fill={PAPER} opacity="0.45" />
      </g>
      <circle cx="742" cy="300" r="128" fill={YELLOW} />
      <circle cx="742" cy="300" r="94" fill={LIME} />
      <circle cx="742" cy="300" r="94" fill="none" stroke={INK} strokeWidth="8" />
      <path
        d="M692 300 L728 338 L800 258"
        fill="none"
        stroke={INK}
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <Spark x={456} y={92} size={26} fill={PAPER} />
      <Spark x={648} y={92} size={16} fill={PINK} />
      <Spark x={900} y={500} size={22} fill={LIME} />
      <circle cx="612" cy="566" r="18" fill={PINK} />
      <circle cx="890" cy="248" r="10" fill={PAPER} />
    </Svg>
  );
}

function SupportedArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#B9F3D0" />
      <circle cx="540" cy="96" r="150" fill={COBALT} />
      <circle cx="96" cy="540" r="110" fill={YELLOW} />
      <rect x="264" y="248" width="32" height="252" rx="14" fill={INK} />
      <rect x="208" y="486" width="144" height="34" rx="17" fill={INK} />
      <circle cx="280" cy="238" r="32" fill={YELLOW} stroke={INK} strokeWidth="14" />
      <g transform="rotate(-5 320 240)">
        <rect x="138" y="226" width="364" height="24" rx="12" fill={INK} />
      </g>
      <path d="M168 244 L132 378 M168 244 L204 378" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M102 378 H234 Q228 436 168 442 Q108 436 102 378 Z" fill={PAPER} stroke={INK} strokeWidth="10" />
      <rect x="136" y="360" width="64" height="14" rx="7" fill={SKY} />
      <rect x="126" y="382" width="84" height="12" rx="6" fill={MINT} />
      <path d="M462 232 L494 380 M462 232 L430 380" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M396 372 H528 Q522 428 462 434 Q402 428 396 372 Z" fill={PAPER} stroke={INK} strokeWidth="10" />
      <circle cx="462" cy="350" r="62" fill={COBALT} stroke={INK} strokeWidth="12" />
      <path
        d="M432 350 L454 374 L496 326"
        fill="none"
        stroke={PAPER}
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Spark x={100} y={130} size={26} fill={PAPER} />
      <Spark x={556} y={300} size={20} fill={CORAL} />
      <circle cx="552" cy="552" r="16" fill={INK} />
    </Svg>
  );
}

function LimitedArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#0B6B62" />
      <circle cx="150" cy="144" r="132" fill={PAPER} />
      <path d="M108 474 H196 L218 566 H86 Z" fill={CORAL} stroke={INK} strokeWidth="10" strokeLinejoin="round" />
      <rect x="84" y="552" width="136" height="26" rx="10" fill={INK} />
      <path d="M104 470 H200" stroke={PAPER} strokeWidth="18" strokeLinecap="round" />
      <path
        d="M344 88 L530 152 V332 C530 446 442 532 344 574 C246 532 158 446 158 332 V152 Z"
        fill={LIME}
        stroke={INK}
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <path d="M344 146 L472 190 V328 C472 410 408 474 344 506 C280 474 216 410 216 328 V190 Z" fill="#A6E63F" />
      <path
        d="M266 332 L324 392 L430 268"
        fill="none"
        stroke={INK}
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M560 340 C604 404 592 486 520 528"
        fill="none"
        stroke={YELLOW}
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="2 26"
      />
      <Spark x={544} y={120} size={24} fill={YELLOW} />
      <Spark x={84} y={322} size={18} fill={MINT} />
    </Svg>
  );
}

function HedgeArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#5B2BD6" />
      <circle cx="112" cy="112" r="86" fill={YELLOW} />
      <path d="M0 520 Q120 466 240 520 T480 520 T720 520 V640 H0 Z" fill={TEAL} />
      <path d="M0 566 Q140 514 280 566 T560 566 T840 566 V640 H0 Z" fill={MINT} />
      <g transform="rotate(10 320 180)">
        <rect x="292" y="64" width="56" height="84" rx="14" fill={PAPER} stroke={INK} strokeWidth="10" />
        <rect x="282" y="58" width="76" height="18" rx="9" fill={SKY} stroke={INK} strokeWidth="8" />
        <path
          d="M264 148 H376 L398 258 Q320 292 242 258 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path d="M264 204 H376 L388 254 Q320 280 252 254 Z" fill={MINT} />
        <circle cx="304" cy="218" r="9" fill={PAPER} />
        <circle cx="340" cy="196" r="6" fill={PAPER} />
      </g>
      <g transform="rotate(-5 320 430)">
        <rect x="142" y="336" width="356" height="178" rx="89" fill={CORAL} stroke={INK} strokeWidth="12" />
        <path d="M206 506 L178 570 L276 512 Z" fill={CORAL} stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <path d="M196 392 Q320 340 444 392" fill="none" stroke={PINK} strokeWidth="18" strokeLinecap="round" />
        <circle cx="244" cy="446" r="12" fill={INK} />
        <circle cx="396" cy="446" r="12" fill={INK} />
        <path d="M286 462 Q320 490 354 462" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      </g>
      <path d="M470 274 Q520 300 508 350" fill="none" stroke={YELLOW} strokeWidth="12" strokeLinecap="round" />
      <path d="M184 286 Q132 268 112 228" fill="none" stroke={LIME} strokeWidth="12" strokeLinecap="round" />
      <Spark x={548} y={448} size={22} fill={YELLOW} />
    </Svg>
  );
}

function OverreachArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#111B45" />
      <circle cx="520" cy="140" r="150" fill="#FF8FAB" />
      <circle cx="96" cy="524" r="70" fill={COBALT} />
      <ellipse cx="316" cy="246" rx="214" ry="156" fill="#FF4F3D" stroke={INK} strokeWidth="12" />
      <path d="M206 372 L150 486 L306 396 Z" fill="#FF4F3D" stroke={INK} strokeWidth="12" strokeLinejoin="round" />
      <ellipse cx="248" cy="176" rx="64" ry="28" fill="#FF8C7E" transform="rotate(-24 248 176)" />
      <path
        d="M148 246 Q316 190 484 246"
        fill="none"
        stroke="#FFB7A8"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M148 290 Q316 344 484 290"
        fill="none"
        stroke="#FFB7A8"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M236 404 Q230 512 288 560 M316 404 Q320 486 316 546 M396 404 Q412 506 350 560"
        fill="none"
        stroke={YELLOW}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <g transform="rotate(-4 316 544)">
        <rect x="250" y="486" width="132" height="100" rx="12" fill={PAPER} stroke={INK} strokeWidth="8" />
        <rect x="274" y="514" width="72" height="9" rx="4.5" fill={INK} />
        <rect x="274" y="536" width="50" height="9" rx="4.5" fill={INK} opacity="0.5" />
        <rect x="274" y="558" width="62" height="9" rx="4.5" fill={INK} opacity="0.5" />
      </g>
      <path d="M96 214 l24 -44 12 40 z" fill={YELLOW} />
      <path d="M526 334 l48 -12 -20 38 z" fill={LIME} />
      <Spark x={566} y={62} size={22} fill={PAPER} />
      <Spark x={92} y={128} size={18} fill={CORAL} />
    </Svg>
  );
}

function UnclearArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#241A6B" />
      <circle cx="552" cy="552" r="150" fill={COBALT} />
      <rect x="86" y="342" width="180" height="180" rx="34" fill={TEAL} stroke={INK} strokeWidth="10" />
      <rect x="288" y="342" width="180" height="180" rx="34" fill={COBALT} stroke={INK} strokeWidth="10" />
      <rect x="86" y="140" width="180" height="180" rx="34" fill={CORAL} stroke={INK} strokeWidth="10" />
      <circle cx="176" cy="140" r="34" fill={CORAL} stroke={INK} strokeWidth="10" />
      <circle cx="266" cy="230" r="34" fill={CORAL} stroke={INK} strokeWidth="10" />
      <circle cx="288" cy="432" r="34" fill={COBALT} stroke={INK} strokeWidth="10" />
      <circle cx="378" cy="342" r="34" fill={COBALT} stroke={INK} strokeWidth="10" />
      <g transform="rotate(18 430 236)">
        <rect x="446" y="226" width="172" height="52" rx="26" fill={YELLOW} stroke={INK} strokeWidth="10" />
      </g>
      <circle cx="292" cy="250" r="154" fill={YELLOW} stroke={INK} strokeWidth="12" />
      <circle cx="292" cy="250" r="112" fill="#EFE6FF" stroke={INK} strokeWidth="10" />
      <path d="M236 214 H348 M236 262 H322" stroke={INK} strokeWidth="18" strokeLinecap="round" />
      <g transform="rotate(-12 420 160)">
        <rect x="366" y="120" width="108" height="86" rx="18" fill={LIME} stroke={INK} strokeWidth="10" />
      </g>
      <Spark x={70} y={70} size={24} fill={YELLOW} />
      <Spark x={560} y={344} size={20} fill={MINT} />
    </Svg>
  );
}

function ContradictArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#3E0B33" />
      <circle cx="120" cy="112" r="90" fill={YELLOW} />
      <circle cx="540" cy="546" r="104" fill={COBALT} />
      <path
        d="M48 320 H272 V232 L392 320 L272 408 V320 Z"
        fill={CORAL}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d="M592 320 H368 V232 L248 320 L368 408 V320 Z"
        fill={MINT}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d="M330 132 L372 268 L312 254 L350 388 L288 270 L342 286 Z"
        fill={YELLOW}
        stroke={INK}
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <path d="M320 500 L344 566 L300 552 L332 604" fill="none" stroke={PAPER} strokeWidth="12" strokeLinecap="round" />
      <Spark x={90} y={486} size={24} fill={PINK} />
      <Spark x={548} y={120} size={22} fill={LIME} />
      <circle cx="468" cy="190" r="14" fill={PAPER} />
    </Svg>
  );
}

export function VerdictArt({ tone, verdict, className }: ArtProps & { tone: VerdictTone; verdict?: string }) {
  if (verdict === 'Contradicts source') return <ContradictArt className={className} />;
  switch (tone) {
    case 'supported':
      return <SupportedArt className={className} />;
    case 'limited':
      return <LimitedArt className={className} />;
    case 'caution':
      return <HedgeArt className={className} />;
    case 'unknown':
      return <UnclearArt className={className} />;
    default:
      return <OverreachArt className={className} />;
  }
}

function EnergyArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#FFD23F" />
      <path
        d="M0 462 L110 406 L220 462 L330 406 L440 462 L550 406 L660 462"
        fill="none"
        stroke={INK}
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <circle cx="520" cy="130" r="104" fill={CORAL} />
      <g transform="rotate(-18 310 300)">
        <rect x="214" y="140" width="192" height="330" rx="36" fill={COBALT} stroke={INK} strokeWidth="12" />
        <rect x="248" y="210" width="124" height="190" rx="14" fill={PAPER} />
        <path
          d="M330 232 L282 322 H316 L296 388 L354 290 H318 Z"
          fill={CORAL}
          stroke={INK}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <ellipse cx="310" cy="142" rx="92" ry="24" fill="#B9D2FF" stroke={INK} strokeWidth="10" />
        <rect x="296" y="132" width="44" height="14" rx="7" fill={INK} />
      </g>
      <Spark x={92} y={128} size={28} fill={PAPER} />
      <Spark x={554} y={494} size={26} fill={INK} />
      <circle cx="88" cy="556" r="22" fill={PAPER} />
    </Svg>
  );
}

function CoffeeArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#FF6B5B" />
      <circle cx="124" cy="118" r="92" fill={YELLOW} />
      <circle cx="326" cy="232" r="92" fill={PAPER} />
      <path
        d="M270 214 Q286 256 326 232 Q366 208 382 250"
        fill="none"
        stroke={INK}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <ellipse
        cx="326"
        cy="232"
        rx="144"
        ry="46"
        fill="none"
        stroke={TEAL}
        strokeWidth="14"
        transform="rotate(-18 326 232)"
      />
      <path
        d="M232 136 Q220 176 242 206 M326 92 Q310 136 336 164 M418 136 Q404 180 432 210"
        fill="none"
        stroke={PAPER}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M186 336 H414 L386 524 Q382 556 348 556 H252 Q218 556 214 524 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path d="M414 364 C494 358 502 474 408 478" fill="none" stroke={PAPER} strokeWidth="34" strokeLinecap="round" />
      <path d="M414 364 C494 358 502 474 408 478" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      <rect x="176" y="562" width="248" height="28" rx="14" fill={TEAL} stroke={INK} strokeWidth="10" />
      <path d="M248 400 H356" stroke={CORAL} strokeWidth="16" strokeLinecap="round" />
      <Spark x={544} y={146} size={26} fill={LIME} />
      <Spark x={94} y={492} size={22} fill={PAPER} />
    </Svg>
  );
}

function MiceArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#5B2BD6" />
      <circle cx="104" cy="104" r="86" fill={YELLOW} />
      <rect x="46" y="478" width="296" height="26" rx="13" fill={PAPER} stroke={INK} strokeWidth="8" />
      <ellipse cx="142" cy="420" rx="84" ry="62" fill={PAPER} stroke={INK} strokeWidth="10" />
      <circle cx="92" cy="356" r="32" fill={PINK} stroke={INK} strokeWidth="10" />
      <circle cx="92" cy="356" r="14" fill={CORAL} />
      <circle cx="202" cy="408" r="8" fill={INK} />
      <circle cx="232" cy="440" r="12" fill={CORAL} />
      <path d="M218 462 Q260 506 306 470" fill="none" stroke={PINK} strokeWidth="10" strokeLinecap="round" />
      <path d="M118 340 L126 310 M156 334 L150 304" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <circle cx="492" cy="172" r="58" fill={MINT} stroke={INK} strokeWidth="10" />
      <path
        d="M428 250 Q492 230 556 250 L580 486 H404 Z"
        fill={MINT}
        stroke={INK}
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <path d="M448 320 Q492 356 536 320" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path
        d="M262 330 Q360 118 470 266"
        fill="none"
        stroke={PAPER}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="2 24"
      />
      <Spark x={556} y={566} size={22} fill={LIME} />
      <Spark x={78} y={252} size={20} fill={CORAL} />
    </Svg>
  );
}

function ReminderArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#0B857A" />
      <circle cx="534" cy="114" r="104" fill={LIME} />
      <rect x="112" y="140" width="360" height="400" rx="34" fill={PAPER} stroke={INK} strokeWidth="12" />
      <rect x="112" y="140" width="360" height="104" rx="34" fill={CORAL} stroke={INK} strokeWidth="12" />
      <rect x="112" y="210" width="360" height="34" fill={CORAL} stroke={INK} strokeWidth="12" />
      <rect x="188" y="100" width="34" height="86" rx="17" fill={YELLOW} stroke={INK} strokeWidth="10" />
      <rect x="362" y="100" width="34" height="86" rx="17" fill={YELLOW} stroke={INK} strokeWidth="10" />
      <circle cx="208" cy="312" r="18" fill="#B8E0DA" />
      <circle cx="292" cy="312" r="18" fill="#B8E0DA" />
      <circle cx="376" cy="312" r="18" fill="#B8E0DA" />
      <circle cx="208" cy="384" r="18" fill="#B8E0DA" />
      <circle cx="292" cy="384" r="18" fill="#B8E0DA" />
      <circle cx="376" cy="384" r="18" fill="#B8E0DA" />
      <circle cx="208" cy="456" r="18" fill="#B8E0DA" />
      <circle cx="356" cy="456" r="74" fill={LIME} stroke={INK} strokeWidth="12" />
      <path
        d="M320 456 L346 484 L394 426"
        fill="none"
        stroke={INK}
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="rotate(-10 480 268)">
        <path
          d="M420 274 L558 236 L516 330 L478 298 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path d="M478 298 L558 236" stroke={INK} strokeWidth="8" />
      </g>
      <path
        d="M574 384 Q598 474 494 514"
        fill="none"
        stroke={YELLOW}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="2 22"
      />
      <Spark x={74} y={96} size={22} fill={YELLOW} />
    </Svg>
  );
}

function SleepArt({ className }: ArtProps = {}) {
  return (
    <Svg viewBox="0 0 640 640" className={className}>
      <rect width="640" height="640" fill="#0F1A4A" />
      <circle cx="228" cy="242" r="150" fill={YELLOW} />
      <circle cx="300" cy="190" r="134" fill="#0F1A4A" />
      <circle cx="142" cy="356" r="20" fill={PAPER} />
      <circle cx="98" cy="442" r="12" fill={SKY} />
      <circle cx="444" cy="114" r="14" fill={PINK} />
      <circle cx="548" cy="198" r="10" fill={PAPER} />
      <circle cx="86" cy="180" r="8" fill={YELLOW} />
      <g transform="rotate(12 470 406)">
        <rect x="362" y="234" width="216" height="356" rx="38" fill={CORAL} stroke={INK} strokeWidth="12" />
        <rect x="388" y="274" width="164" height="264" rx="20" fill={PAPER} />
        <circle cx="470" cy="406" r="58" fill={SKY} />
        <rect x="414" y="480" width="112" height="16" rx="8" fill={MINT} />
        <rect x="428" y="506" width="84" height="12" rx="6" fill={INK} opacity="0.3" />
        <rect x="444" y="250" width="52" height="8" rx="4" fill={INK} />
      </g>
      <path
        d="M186 420 Q280 510 378 452"
        fill="none"
        stroke={YELLOW}
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="2 26"
      />
      <circle cx="226" cy="452" r="12" fill={MINT} />
      <circle cx="288" cy="476" r="12" fill={PINK} />
      <circle cx="346" cy="466" r="12" fill={YELLOW} />
      <Spark x={552} y={522} size={24} fill={SKY} />
    </Svg>
  );
}

const EXAMPLE_ART: Record<string, (props: ArtProps) => ReactElement> = {
  'energy-drinks': EnergyArt,
  'coffee-headaches': CoffeeArt,
  'mice-to-humans': MiceArt,
  'quote-check': ReminderArt,
  'faithful-link': SleepArt
};

export function ExampleArt({ id, className }: ArtProps & { id: string }) {
  const Component = EXAMPLE_ART[id] || OverreachArt;
  return <Component className={className} />;
}

export function ArchiveArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 960 640" className={className}>
      <rect width="960" height="640" fill="#2A2A8F" />
      <circle cx="786" cy="126" r="158" fill={CORAL} />
      <path d="M152 548 V160 Q152 84 228 84 H480 Q556 84 556 160 V548 Z" fill={PAPER} stroke={INK} strokeWidth="14" />
      <rect x="196" y="152" width="58" height="176" rx="10" fill={COBALT} />
      <rect x="270" y="128" width="48" height="200" rx="10" fill={CORAL} />
      <rect x="334" y="168" width="64" height="160" rx="10" fill={LIME} />
      <rect x="414" y="140" width="46" height="188" rx="10" fill={YELLOW} />
      <rect x="476" y="176" width="42" height="152" rx="10" fill={TEAL} />
      <rect x="196" y="348" width="58" height="170" rx="10" fill={VIOLET} />
      <rect x="270" y="356" width="48" height="162" rx="10" fill={YELLOW} />
      <rect x="334" y="338" width="64" height="180" rx="10" fill={SKY} />
      <rect x="414" y="362" width="46" height="156" rx="10" fill={CORAL} />
      <rect x="476" y="344" width="42" height="174" rx="10" fill={LIME} />
      <rect x="196" y="528" width="322" height="26" rx="10" fill={INK} />
      <circle cx="600" cy="380" r="166" fill={YELLOW} stroke={INK} strokeWidth="18" />
      <circle cx="600" cy="380" r="118" fill="#DFF6EA" stroke={INK} strokeWidth="12" />
      <rect x="540" y="320" width="120" height="120" rx="14" fill={PAPER} stroke={INK} strokeWidth="10" />
      <path d="M564 354 H636 M564 382 H620 M564 410 H636" stroke={COBALT} strokeWidth="12" strokeLinecap="round" />
      <g transform="rotate(40 728 506)">
        <rect x="710" y="480" width="46" height="188" rx="23" fill={INK} />
      </g>
      <Spark x={92} y={118} size={30} fill={YELLOW} />
      <Spark x={842} y={480} size={26} fill={LIME} />
      <circle cx="92" cy="498" r="28" fill={MINT} />
    </Svg>
  );
}

export function WorkbenchArt({ className }: ArtProps) {
  return (
    <Svg viewBox="0 0 960 640" className={className}>
      <rect width="960" height="640" fill="#4A1FA8" />
      <circle cx="820" cy="110" r="164" fill={YELLOW} />
      <rect x="58" y="454" width="800" height="52" rx="26" fill={INK} transform="rotate(-4 458 480)" />
      <g transform="translate(190 250)">
        <circle cx="0" cy="0" r="112" fill={MINT} stroke={INK} strokeWidth="14" />
        <circle cx="0" cy="0" r="46" fill={INK} />
        {[0, 45, 90, 135].map((angle) => (
          <rect
            key={angle}
            x="-130"
            y="-20"
            width="260"
            height="40"
            rx="18"
            fill={MINT}
            stroke={INK}
            strokeWidth="10"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="112" fill={MINT} stroke={INK} strokeWidth="14" />
        <circle cx="0" cy="0" r="46" fill={INK} />
      </g>
      <g transform="translate(384 340) scale(0.62)">
        <circle cx="0" cy="0" r="112" fill={CORAL} stroke={INK} strokeWidth="18" />
        <circle cx="0" cy="0" r="46" fill={INK} />
        {[22, 67, 112, 157].map((angle) => (
          <rect
            key={angle}
            x="-130"
            y="-20"
            width="260"
            height="40"
            rx="18"
            fill={CORAL}
            stroke={INK}
            strokeWidth="16"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="112" fill={CORAL} stroke={INK} strokeWidth="18" />
        <circle cx="0" cy="0" r="46" fill={INK} />
      </g>
      <g transform="rotate(-7 654 280)">
        <rect x="488" y="194" width="336" height="176" rx="52" fill={PAPER} stroke={INK} strokeWidth="14" />
        <path d="M572 372 L552 430 L636 374 Z" fill={PAPER} stroke={INK} strokeWidth="14" strokeLinejoin="round" />
        <rect x="544" y="252" width="150" height="18" rx="9" fill={COBALT} />
        <rect x="544" y="290" width="216" height="18" rx="9" fill={INK} opacity="0.35" />
        <rect x="784" y="226" width="20" height="112" rx="10" fill={YELLOW} stroke={INK} strokeWidth="10" />
        <rect x="762" y="226" width="64" height="20" rx="10" fill={YELLOW} stroke={INK} strokeWidth="10" />
        <rect x="762" y="318" width="64" height="20" rx="10" fill={YELLOW} stroke={INK} strokeWidth="10" />
      </g>
      <g transform="rotate(24 850 430)">
        <rect x="826" y="200" width="44" height="330" rx="10" fill={LIME} stroke={INK} strokeWidth="12" />
        <path d="M826 530 L870 530 L848 596 Z" fill={PAPER} stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <path d="M848 566 L848 598" stroke={INK} strokeWidth="10" />
      </g>
      <Spark x={88} y={104} size={28} fill={LIME} />
      <Spark x={646} y={92} size={22} fill={PAPER} />
      <circle cx="542" cy="546" r="18" fill={YELLOW} />
    </Svg>
  );
}
