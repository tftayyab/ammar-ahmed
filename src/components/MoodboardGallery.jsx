import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const artworks = [
  { id: 'portrait', title: 'Haydar', subtitle: 'Portrait / typographic study', palette: 'paper' },
  { id: 'folio', title: 'The illuminated folio', subtitle: 'Burgundy / framed miniature', palette: 'red' },
  { id: 'desert', title: 'The journey', subtitle: 'Desert / flowing letterforms', palette: 'sand' },
  { id: 'geometry', title: 'The geometry of devotion', subtitle: 'Eight-fold tile / radial pattern', palette: 'cream' },
  { id: 'sea', title: 'Abu Bakr', subtitle: 'Deep water / monumental form', palette: 'teal' },
  { id: 'summit', title: 'The red summit', subtitle: 'Monochrome / solitary figure', palette: 'crimson' },
  { id: 'coral', title: 'A call to reflect', subtitle: 'Coral / portrait / ornament', palette: 'coral' },
  { id: 'threshold', title: 'Our story', subtitle: 'Ruptured wall / light beyond', palette: 'umber' },
  { id: 'green', title: 'The quiet presence', subtitle: 'Forest / portrait / calligraphy', palette: 'green' },
  { id: 'manuscript', title: 'Fragments', subtitle: 'A wall of handwritten notes', palette: 'earth' },
  { id: 'calligraphy', title: 'The line becomes a field', subtitle: 'Calligraphic repeat / parchment', palette: 'parchment' },
];

function FrameMarks({ light = false }) {
  const stroke = light ? '#d6bb8a' : '#4f4435';
  return <g fill="none" stroke={stroke} strokeWidth="1" opacity=".8">
    <path d="M22 50V22H50 M450 50V22H422 M22 650V678H50 M450 650V678H422" />
    <path d="M30 58V30H58 M442 58V30H414 M30 642V670H58 M442 642V670H414" opacity=".45" />
  </g>;
}

function Star({ x, y, size = 18, color = '#c6a16a' }) {
  return <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="1">
    <path d={`M0 ${-size} L${size * .25} ${-size * .25} ${size} 0 ${size * .25} ${size * .25} 0 ${size} ${-size * .25} ${size * .25} ${-size} 0 ${-size * .25} ${-size * .25}Z`} />
    <circle r={size * .2} />
  </g>;
}

function PortraitPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A white and forest-green typographic portrait poster with repeated outlined lettering">
    <defs>
      <linearGradient id={`${uid}-robe`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#274a43"/><stop offset=".55" stopColor="#102b28"/><stop offset="1" stopColor="#091a19"/></linearGradient>
      <linearGradient id={`${uid}-cloth`} x1="0" x2="1"><stop stopColor="#e9e7df"/><stop offset=".5" stopColor="#a9aaa4"/><stop offset="1" stopColor="#f2f0e8"/></linearGradient>
      <filter id={`${uid}-grain`}><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values=".25 0 0 0 .5 .25 0 0 0 .5 .25 0 0 0 .5 0 0 0 .15 0"/></filter>
    </defs>
    <rect width="472" height="700" fill="#f3f1e9"/>
    <rect width="472" height="700" fill="#fff" opacity=".18"/>
    <g fill="none" stroke="#10201c" strokeWidth="1.7" opacity=".12" fontFamily="Arial, sans-serif" fontSize="92" fontWeight="900" letterSpacing="-5">
      <text x="10" y="210">HAYDAR</text><text x="10" y="292">HAYDAR</text><text x="10" y="374">HAYDAR</text>
    </g>
    <path d="M0 30H472" stroke="#18392f" opacity=".3"/>
    <text x="30" y="23" fontSize="7" fill="#3b5149" letterSpacing="2.2">PORTRAIT STUDY / VOL. 01</text>
    <text x="442" y="23" textAnchor="end" fontSize="7" fill="#3b5149" letterSpacing="2">THE ARCHIVE</text>
    <path d="M60 700 C65 586 76 503 114 434 C139 388 170 376 183 341 L178 278 Q228 248 281 278 L273 348 C302 384 345 404 376 461 C405 517 415 603 420 700Z" fill={`url(#${uid}-robe)`}/>
    <path d="M145 421 C176 448 204 465 246 474 C285 463 317 441 343 414" stroke="#97aa9e" strokeWidth="3" fill="none" opacity=".55"/>
    <path d="M179 343 C169 301 175 247 201 219 C224 195 261 198 281 229 C301 260 300 309 281 351 L271 391 L191 388Z" fill="#172c29"/>
    <path d="M165 267 C159 215 189 177 233 168 C282 176 306 221 294 280 L277 263 L266 222 L229 205 L190 229 L184 280Z" fill={`url(#${uid}-cloth)`}/>
    <path d="M165 260 C192 228 216 221 241 221 C266 221 285 236 297 263 L292 286 C271 272 256 260 230 258 C206 258 186 271 168 292Z" fill="#d8d9d1"/>
    <path d="M188 285 C211 305 266 309 288 282 L283 338 C265 366 207 369 185 337Z" fill="#d1d1c9"/>
    <path d="M185 356 C204 373 260 381 282 354" fill="none" stroke="#596e65" strokeWidth="3"/>
    <path d="M114 466 C145 506 179 546 209 700 M336 456 C312 520 289 596 273 700" fill="none" stroke="#9aab9e" strokeWidth="2" opacity=".48"/>
    <path d="M146 480 C164 554 174 624 176 700 M308 483 C293 560 292 630 298 700" fill="none" stroke="#536c60" strokeWidth="1.4" opacity=".8"/>
    <circle cx="236" cy="566" r="36" fill="#d7d5ca" stroke="#18392f" strokeWidth="2"/>
    <path d="M236 540L244 558L262 566L244 574L236 592L228 574L210 566L228 558Z" fill="none" stroke="#18392f" strokeWidth="1.2"/>
    <rect x="30" y="614" width="412" height="1" fill="#1d3930" opacity=".4"/>
    <text x="30" y="642" fill="#1d3930" fontSize="11" letterSpacing="2.5">THE COURAGE TO STAND</text>
    <text x="30" y="661" fill="#53675e" fontSize="7" letterSpacing="1.8">A VISUAL STUDY IN PRESENCE &amp; RESOLVE</text>
    <text x="442" y="661" fill="#53675e" textAnchor="end" fontSize="7">01 — 11</text>
    <rect width="472" height="700" filter={`url(#${uid}-grain)`} opacity=".16"/>
  </svg>;
}

function FolioPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A deep burgundy ornate folio poster with a framed central miniature">
    <defs>
      <radialGradient id={`${uid}-red`} cx="50%" cy="36%"><stop stopColor="#87342e"/><stop offset=".62" stopColor="#501e20"/><stop offset="1" stopColor="#241316"/></radialGradient>
      <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f0d6a1"/><stop offset=".5" stopColor="#a77b48"/><stop offset="1" stopColor="#e8c990"/></linearGradient>
      <pattern id={`${uid}-brocade`} width="46" height="46" patternUnits="userSpaceOnUse"><path d="M23 2L29 17L44 23L29 29L23 44L17 29L2 23L17 17Z" fill="none" stroke="#d3ad75" strokeWidth=".7" opacity=".3"/><circle cx="23" cy="23" r="4" fill="none" stroke="#d3ad75" opacity=".25"/></pattern>
    </defs>
    <rect width="472" height="700" fill={`url(#${uid}-red)`}/><rect width="472" height="700" fill={`url(#${uid}-brocade)`} opacity=".5"/>
    <rect x="15" y="15" width="442" height="670" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="1.5"/><rect x="23" y="23" width="426" height="654" fill="none" stroke="#d4b17c" opacity=".35"/>
    <FrameMarks light />
    <text x="236" y="59" textAnchor="middle" fill="#e7cb98" fontSize="8" letterSpacing="3">A REMEMBRANCE IN FORM</text>
    <text x="236" y="91" textAnchor="middle" fill="#f0d9ae" fontFamily="Georgia,serif" fontSize="31" letterSpacing="1">THE INNER LIGHT</text>
    <path d="M103 112H369 M135 119H337" stroke="#cba36e" strokeWidth=".8" opacity=".7"/>
    <g transform="translate(236 365)">
      <rect x="-119" y="-217" width="238" height="440" rx="2" fill="#1c1415" stroke="#d3b17a" strokeWidth="4"/>
      <rect x="-108" y="-206" width="216" height="418" fill="#3b2020" stroke="#8a6747" strokeWidth="1.5"/>
      <rect x="-96" y="-194" width="192" height="394" fill="none" stroke="#d6b57f" strokeWidth="1"/>
      <path d="M-85 -176H85 M-85 174H85" stroke="#caa56e" opacity=".75"/>
      <Star x={0} y={-173} size={12}/><Star x={0} y={174} size={12}/>
      <ellipse cy="-15" rx="80" ry="121" fill="#6e4030" stroke="#c79b62" strokeWidth="2"/>
      <ellipse cy="-15" rx="70" ry="110" fill="#251a1a" stroke="#e0c18e" strokeWidth=".8"/>
      <path d="M-67 112 Q-54 57 -30 39 L-22 -8 Q0 -35 22 -8 L31 39 Q55 57 67 112Z" fill="#0c1817"/>
      <circle cy="-37" r="24" fill="#161e1b"/><path d="M-28 -42Q0 -75 29 -40L20 -54L-7 -63Z" fill="#dbc7a5"/>
      <path d="M-60 114Q0 97 60 114" stroke="#cda96d" strokeWidth="1.2" fill="none"/>
      <path d="M-86 -15L-70 -15 M86 -15L70 -15" stroke="#e2c28e" strokeWidth="2"/>
    </g>
    <g fill="#dfc394" fontFamily="Georgia,serif" textAnchor="middle"><text x="57" y="255" fontSize="9" transform="rotate(-90 57 255)">MEMORY • MEANING</text><text x="415" y="255" fontSize="9" transform="rotate(90 415 255)">DEVOTION • PATIENCE</text></g>
    <text x="236" y="631" textAnchor="middle" fill="#eed6a8" fontFamily="Georgia,serif" fontSize="22">A STORY HELD IN TIME</text>
    <text x="236" y="653" textAnchor="middle" fill="#c4a77a" fontSize="7" letterSpacing="2">THE ARCHIVE / ILLUSTRATED FOLIO / 02</text>
  </svg>;
}

function DesertPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A warm desert poster with flowing calligraphic strokes and a camel traveller">
    <defs><linearGradient id={`${uid}-sand`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e4cda8"/><stop offset=".55" stopColor="#c79e6f"/><stop offset="1" stopColor="#876044"/></linearGradient><radialGradient id={`${uid}-sun`}><stop stopColor="#f9e7bd" stopOpacity=".95"/><stop offset="1" stopColor="#dfb781" stopOpacity="0"/></radialGradient></defs>
    <rect width="472" height="700" fill={`url(#${uid}-sand)`}/><circle cx="351" cy="282" r="210" fill={`url(#${uid}-sun)`}/>
    <path d="M-20 265C43 81 99 309 172 145S291 35 329 178S404 290 496 109" fill="none" stroke="#30271f" strokeWidth="14" strokeLinecap="round" opacity=".82"/>
    <path d="M-5 294C65 154 119 330 184 211S276 80 332 217S417 308 485 184" fill="none" stroke="#473126" strokeWidth="5" strokeLinecap="round" opacity=".84"/>
    <path d="M84 133Q145 38 197 128T299 123Q358 48 405 115" fill="none" stroke="#493225" strokeWidth="3" opacity=".6"/>
    <path d="M-15 468Q70 388 162 437T339 420T500 446V700H-15Z" fill="#9b704c"/><path d="M-15 529Q97 456 186 501T360 479T500 507V700H-15Z" fill="#6d4c36"/>
    <path d="M0 606Q130 536 239 572T472 555" stroke="#d4b17e" strokeWidth="2" fill="none" opacity=".5"/>
    <g transform="translate(94 440)" fill="#30251f">
      <path d="M20 79Q38 44 70 45Q92 46 111 60L128 56Q138 30 150 24Q166 20 172 43L188 59L241 62Q260 63 268 78L248 87L184 86L153 78L132 92L78 93L61 84L36 91Z"/>
      <path d="M143 36L145 4L155 -26L164 5L174 38"/><path d="M154 -23Q168 -37 180 -22" fill="none" stroke="#30251f" strokeWidth="6" strokeLinecap="round"/>
      <path d="M65 87L59 150M103 88L110 150M177 82L182 150M224 83L232 150" stroke="#30251f" strokeWidth="7"/>
      <path d="M133 17Q156 -6 174 18" stroke="#cfaf80" strokeWidth="3" fill="none"/>
    </g>
    <text x="32" y="54" fill="#4b3728" fontSize="7" letterSpacing="2.5">A JOURNEY THROUGH THE AGES</text>
    <text x="32" y="640" fill="#f3dfbb" fontFamily="Georgia,serif" fontSize="27" letterSpacing="1">THE LONG WAY HOME</text>
    <text x="34" y="662" fill="#e8d0a7" fontSize="7" letterSpacing="2">BEYOND THE HORIZON / 03</text>
    <path d="M32 615H440" stroke="#e8d1aa" opacity=".6"/>
  </svg>;
}

function GeometryPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="Cream and green eight-point Islamic geometric tile pattern spreading from one corner">
    <defs>
      <pattern id={`${uid}-tile`} width="118" height="118" patternUnits="userSpaceOnUse">
        <rect width="118" height="118" fill="#f1ecdc"/>
        <path d="M59 2L75 43L116 59L75 75L59 116L43 75L2 59L43 43Z" fill="none" stroke="#47705b" strokeWidth="2.3"/>
        <path d="M59 17L67 51L101 59L67 67L59 101L51 67L17 59L51 51Z" fill="none" stroke="#bd9b61" strokeWidth="1.5"/>
        <path d="M0 0L59 59L118 0 M0 118L59 59L118 118 M59 0V118 M0 59H118" fill="none" stroke="#79927a" strokeWidth=".8" opacity=".75"/>
        <circle cx="59" cy="59" r="5" fill="#47705b"/><circle cx="0" cy="0" r="3" fill="#bd9b61"/><circle cx="118" cy="0" r="3" fill="#bd9b61"/><circle cx="0" cy="118" r="3" fill="#bd9b61"/><circle cx="118" cy="118" r="3" fill="#bd9b61"/>
      </pattern>
      <radialGradient id={`${uid}-fade`} cx="28%" cy="16%" r="82%"><stop stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#f1ecdc" stopOpacity="1"/></radialGradient>
    </defs>
    <rect width="472" height="700" fill="#f2eddf"/>
    <rect x="-70" y="-80" width="610" height="770" fill={`url(#${uid}-tile)`}/>
    <rect width="472" height="700" fill={`url(#${uid}-fade)`}/>
    <path d="M0 572Q118 530 236 575T472 565V700H0Z" fill="#f1ecdc" opacity=".92"/>
    <text x="34" y="610" fill="#385944" fontFamily="Georgia,serif" fontSize="25">Order in every detail.</text>
    <text x="36" y="635" fill="#8b8068" fontSize="7" letterSpacing="2">GEOMETRY / PROPORTION / HARMONY</text>
    <path d="M34 651H438" stroke="#87977c" strokeWidth="1"/>
    <text x="34" y="671" fill="#73816e" fontSize="7" letterSpacing="2">A PATTERN STUDY / 04</text>
  </svg>;
}

function SeaPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A dark teal ocean poster with a monumental sea rock and bold title">
    <defs><linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#173e43"/><stop offset=".55" stopColor="#102b31"/><stop offset="1" stopColor="#07191d"/></linearGradient><radialGradient id={`${uid}-beam`}><stop stopColor="#e7d5af" stopOpacity=".65"/><stop offset="1" stopColor="#e7d5af" stopOpacity="0"/></radialGradient><linearGradient id={`${uid}-rock`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b1a58a"/><stop offset=".34" stopColor="#526968"/><stop offset="1" stopColor="#132b30"/></linearGradient></defs>
    <rect width="472" height="700" fill={`url(#${uid}-water)`}/>
    <ellipse cx="330" cy="194" rx="210" ry="190" fill={`url(#${uid}-beam)`}/>
    <path d="M250 0L337 208L407 0" fill="#d8c7a2" opacity=".08"/><path d="M346 0L366 186L456 28" stroke="#e5d3ae" strokeWidth="2" opacity=".15"/>
    <path d="M0 409Q67 369 125 391T245 379T472 395V700H0Z" fill="#0b272b"/>
    <path d="M54 432Q88 370 133 320L177 254L206 219L226 187L247 204L277 247L308 304L366 365L423 417L423 488H54Z" fill={`url(#${uid}-rock)`}/>
    <path d="M177 254L206 219L226 187L247 204L277 247L244 239L217 265L181 279Z" fill="#c5b491" opacity=".68"/>
    <path d="M205 220L226 187L247 204L261 239L236 226Z" fill="#e1cda5" opacity=".4"/>
    <path d="M133 320L177 254L181 279L155 350L111 391Z" fill="#28464a"/>
    <g fill="none" stroke="#9fbaaa" opacity=".44"><path d="M0 474Q48 453 91 476T186 473T283 470T382 475T472 468"/><path d="M0 517Q60 498 121 520T248 518T370 516T472 521"/><path d="M0 557Q58 546 116 562T230 561T352 558T472 565"/><path d="M0 601Q70 590 139 605T274 604T407 600T472 608"/></g>
    <text x="34" y="48" fill="#d6c5a2" fontSize="7" letterSpacing="2.5">A STUDY OF SCALE &amp; SILENCE</text>
    <text x="34" y="624" fill="#f1eadb" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="54" letterSpacing="-2">ABU BAKR</text>
    <text x="36" y="650" fill="#c3d0c4" fontSize="8" letterSpacing="3">THE STRENGTH OF STILLNESS</text>
    <text x="438" y="678" fill="#aeb8a8" textAnchor="end" fontSize="7" letterSpacing="2">05 / DEPTH</text>
  </svg>;
}

function SummitPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A red monochrome mountain poster with a small white traveller on the summit">
    <defs><linearGradient id={`${uid}-red`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c94b42"/><stop offset=".55" stopColor="#a92e2d"/><stop offset="1" stopColor="#5f1e24"/></linearGradient><radialGradient id={`${uid}-redSun`}><stop stopColor="#f3a28b" stopOpacity=".6"/><stop offset="1" stopColor="#e66d5a" stopOpacity="0"/></radialGradient></defs>
    <rect width="472" height="700" fill={`url(#${uid}-red)`}/><circle cx="236" cy="310" r="260" fill={`url(#${uid}-redSun)`}/>
    <path d="M10 205C69 130 102 262 162 183S252 120 300 202S396 268 463 135" stroke="#f4c0a2" strokeWidth="9" fill="none" opacity=".8" strokeLinecap="round"/>
    <path d="M42 252Q102 192 156 254T272 239Q336 160 420 230" stroke="#f4c0a2" strokeWidth="2" fill="none" opacity=".7"/>
    <path d="M0 473L93 371L148 422L236 275L319 423L373 359L472 469V700H0Z" fill="#8e252c"/>
    <path d="M0 532L123 451L176 495L236 398L310 492L381 429L472 526V700H0Z" fill="#70212a"/>
    <path d="M110 700L236 428L353 700Z" fill="#551b24" opacity=".7"/>
    <path d="M226 421L237 388L248 421L244 441L229 441Z" fill="#f4ebd9"/><circle cx="237" cy="381" r="8" fill="#f4ebd9"/><path d="M230 391L237 414L244 391" fill="#f4ebd9"/><path d="M236 405L216 427M238 405L257 425" stroke="#f4ebd9" strokeWidth="4"/>
    <path d="M236 430V476" stroke="#f1e7d8" strokeWidth="1.2" opacity=".7"/>
    <text x="236" y="51" textAnchor="middle" fill="#f7d9c4" fontSize="8" letterSpacing="3">A REMINDER OF THE WAY</text>
    <text x="236" y="627" textAnchor="middle" fill="#f8e8d8" fontFamily="Georgia,serif" fontSize="28">ANSWER THE CALL</text>
    <text x="236" y="654" textAnchor="middle" fill="#f4d5c1" fontSize="7" letterSpacing="2.2">THE SUMMIT / THE SILENCE / THE RETURN</text>
  </svg>;
}

function CoralPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A coral editorial poster with ornamental geometry, a portrait and structured text">
    <defs><pattern id={`${uid}-coralPattern`} width="42" height="42" patternUnits="userSpaceOnUse"><path d="M21 2L27 15L40 21L27 27L21 40L15 27L2 21L15 15Z" fill="none" stroke="#ffe2ca" strokeWidth="1.4" opacity=".65"/></pattern><linearGradient id={`${uid}-robe`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8b4032"/><stop offset="1" stopColor="#4e2925"/></linearGradient></defs>
    <rect width="472" height="700" fill="#d87862"/><rect x="16" y="16" width="440" height="668" fill="none" stroke="#f4d3bc" strokeWidth="1"/>
    <rect x="18" y="18" width="74" height="664" fill={`url(#${uid}-coralPattern)`}/>
    <text x="119" y="59" fill="#fff0df" fontSize="8" letterSpacing="2.4">A MOMENT TO PAUSE</text>
    <text x="119" y="119" fill="#fff0df" fontFamily="Georgia,serif" fontSize="43">A call</text><text x="119" y="164" fill="#fff0df" fontFamily="Georgia,serif" fontSize="43" fontStyle="italic">to reflect.</text>
    <path d="M119 187H438" stroke="#f7d8c3" opacity=".8"/>
    <g fill="#fce6d7" opacity=".9" fontFamily="Georgia,serif" fontSize="12"><text x="119" y="216">The smallest moment can hold</text><text x="119" y="234">a question worth carrying.</text><text x="119" y="270">Look inward. Listen closely.</text></g>
    <g transform="translate(235 505)">
      <path d="M-129 181Q-117 89 -61 53L-44 -15H48L61 54Q117 92 130 181Z" fill={`url(#${uid}-robe)`}/>
      <path d="M-61 -12Q-79 -76 -43 -116Q-7 -148 43 -112Q75 -74 55 -8L41 36H-41Z" fill="#422c29"/>
      <path d="M-78 -79Q-74 -140 -10 -153Q58 -149 70 -89L41 -105L9 -123L-35 -107L-60 -69Z" fill="#f0d5b8"/>
      <path d="M-52 -9Q-6 17 52 -8" stroke="#d9b59b" strokeWidth="6" fill="none"/>
      <path d="M-90 74Q-48 118 -16 181M75 74Q45 121 19 181" stroke="#c27a65" strokeWidth="3" fill="none"/>
    </g>
    <text x="120" y="657" fill="#fff0df" fontSize="7" letterSpacing="2">A STUDY OF FORM / VOICE / PRESENCE</text>
    <text x="438" y="675" fill="#fff0df" fontSize="7" textAnchor="end">07</text>
  </svg>;
}

function ThresholdPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A dark cave-like wall opening onto a bright golden landscape">
    <defs>
      <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#080e0d"/><stop offset=".5" stopColor="#39251d"/><stop offset="1" stopColor="#100f0d"/></linearGradient>
      <linearGradient id={`${uid}-inside`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f6d69a"/><stop offset=".56" stopColor="#c48d56"/><stop offset="1" stopColor="#5b4630"/></linearGradient>
      <clipPath id={`${uid}-opening`}><path d="M109 493L95 445L124 397L114 343L158 300L174 242L232 221L285 246L329 295L374 318L365 380L392 429L356 491L320 530L145 531Z"/></clipPath>
      <filter id={`${uid}-blur`}><feGaussianBlur stdDeviation="18"/></filter>
    </defs>
    <rect width="472" height="700" fill={`url(#${uid}-wall)`}/>
    <g opacity=".25" stroke="#b49a78" fill="none"><path d="M0 124L74 167L49 249L93 300L62 392L91 466L45 540"/><path d="M472 80L401 143L430 224L385 300L417 378L382 475L441 562"/><path d="M15 0L61 78L33 132M452 0L414 60L448 120"/></g>
    <g clipPath={`url(#${uid}-opening)`}>
      <rect x="72" y="206" width="330" height="350" fill={`url(#${uid}-inside)`}/>
      <circle cx="251" cy="320" r="102" fill="#fff0c3" opacity=".72" filter={`url(#${uid}-blur)`}/>
      <path d="M70 446Q155 374 217 421T405 405V565H70Z" fill="#9b815d"/><path d="M70 483Q167 432 247 471T405 453V565H70Z" fill="#5e5542"/>
      <path d="M88 514Q171 493 227 513T394 500" stroke="#e6c58e" strokeWidth="3" fill="none" opacity=".6"/>
      <path d="M130 335L176 276L195 335 M316 346L344 291L372 348" fill="#544734" opacity=".8"/>
    </g>
    <path d="M109 493L95 445L124 397L114 343L158 300L174 242L232 221L285 246L329 295L374 318L365 380L392 429L356 491L320 530L145 531Z" fill="none" stroke="#7e664e" strokeWidth="12"/>
    <path d="M101 482L89 443L119 394L108 341L154 296L170 238L232 215L290 241L335 290L381 316" fill="none" stroke="#c4a27b" strokeWidth="2" opacity=".55"/>
    <text x="236" y="62" textAnchor="middle" fill="#d7c0a0" fontSize="8" letterSpacing="3">A STORY BEGINS AT THE EDGE</text>
    <text x="236" y="606" textAnchor="middle" fill="#eee0c8" fontFamily="Georgia,serif" fontSize="42">OUR STORY</text>
    <text x="236" y="633" textAnchor="middle" fill="#c9a981" fontSize="7" letterSpacing="2.5">LOOK BEYOND THE FRAME / 08</text>
    <path d="M120 654H352" stroke="#b89569" opacity=".55"/>
  </svg>;
}

function GreenPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A forest-green framed portrait poster with a seated figure and Arabic-inspired letterform">
    <defs><pattern id={`${uid}-greenTexture`} width="36" height="36" patternUnits="userSpaceOnUse"><path d="M18 1L23 13L35 18L23 23L18 35L13 23L1 18L13 13Z" fill="none" stroke="#b6a172" strokeWidth=".7" opacity=".24"/></pattern></defs>
    <rect width="472" height="700" fill="#102d25"/><rect width="472" height="700" fill={`url(#${uid}-greenTexture)`}/>
    <rect x="20" y="20" width="432" height="660" fill="none" stroke="#c1a574" strokeWidth="1.2"/><rect x="31" y="31" width="410" height="638" fill="none" stroke="#79917b" opacity=".5"/>
    <path d="M52 94H135 M52 104H111 M337 94H420 M361 104H420" stroke="#c6aa78" strokeWidth="1"/>
    <text x="48" y="76" fill="#d8c59e" fontSize="8" letterSpacing="2">THE QUIET PRESENCE</text>
    <text x="410" y="174" textAnchor="end" fill="#d4c39e" opacity=".58" fontFamily="serif" fontSize="137">ب</text>
    <path d="M56 160C105 192 112 258 162 283S232 325 287 287S350 218 416 245" fill="none" stroke="#d9c89d" strokeWidth="2" opacity=".72"/>
    <g transform="translate(236 489)">
      <path d="M-137 182Q-128 87 -67 53L-53 -49H53L66 53Q124 87 137 182Z" fill="#091e19" stroke="#b49b6d" strokeWidth="1.5"/>
      <path d="M-95 80Q-55 30 0 32Q57 30 95 80L130 115H-130Z" fill="#183e32" stroke="#b49b6d" strokeWidth="2"/>
      <path d="M-66 -55Q-78 -120 -42 -147Q0 -171 43 -146Q77 -117 62 -55L47 -9H-47Z" fill="#0a1b17"/>
      <path d="M-72 -111Q-54 -164 3 -163Q63 -154 73 -102L42 -121L4 -139L-46 -120Z" fill="#bdac87"/>
      <path d="M-111 105L-73 182M111 105L74 182" stroke="#7b9b86" strokeWidth="3"/>
      <path d="M-80 122H80" stroke="#d0b98a" strokeWidth="3"/>
    </g>
    <path d="M45 626H427" stroke="#b69b6a" opacity=".55"/>
    <text x="48" y="650" fill="#d4c49e" fontSize="8" letterSpacing="2">A STUDY IN STILLNESS / 09</text>
    <text x="424" y="650" textAnchor="end" fill="#8da391" fontSize="7">THE ARCHIVE</text>
  </svg>;
}

function ManuscriptPoster({ uid }) {
  const papers = [
    { x: 44, y: 102, r: -7, w: 118, h: 150 }, { x: 182, y: 62, r: 4, w: 112, h: 144 },
    { x: 313, y: 116, r: -4, w: 110, h: 158 }, { x: 70, y: 295, r: 3, w: 126, h: 149 },
    { x: 211, y: 262, r: -6, w: 120, h: 163 }, { x: 345, y: 326, r: 7, w: 89, h: 135 },
    { x: 37, y: 489, r: -4, w: 105, h: 129 }, { x: 169, y: 475, r: 5, w: 123, h: 144 },
    { x: 310, y: 510, r: -3, w: 122, h: 124 },
  ];
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A dark archive wall covered with pinned and layered parchment manuscript fragments">
    <defs><linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#30251d"/><stop offset=".5" stopColor="#60442e"/><stop offset="1" stopColor="#201913"/></linearGradient><linearGradient id={`${uid}-paper`} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#ead9b7"/><stop offset="1" stopColor="#a98b62"/></linearGradient><filter id={`${uid}-shadow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <rect width="472" height="700" fill={`url(#${uid}-wall)`}/>
    <path d="M0 88L472 42M0 280L472 228M0 512L472 470M0 646L472 612" stroke="#c4a47a" opacity=".08"/>
    {papers.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
      <rect x="5" y="7" width={p.w} height={p.h} fill="#080705" opacity=".38" filter={`url(#${uid}-shadow)`}/>
      <rect width={p.w} height={p.h} fill={`url(#${uid}-paper)`} stroke="#d4bd94" strokeWidth="1"/>
      <path d={`M${p.w - 19} 0H${p.w}V19`} fill="#9f8058" opacity=".45"/>
      <g fill="none" stroke="#5a4633" strokeWidth="1.6" opacity=".8">
        <path d={`M12 29Q${p.w*.4} 17 ${p.w-12} 31M12 43Q${p.w*.62} 34 ${p.w-14} 48M12 59Q${p.w*.45} 50 ${p.w-17} 64M12 78Q${p.w*.7} 67 ${p.w-13} 82M12 96Q${p.w*.5} 86 ${p.w-15} 100`}/>
        <path d={`M${p.w*.24} 111Q${p.w*.45} 93 ${p.w*.72} 112T${p.w-10} 119`} strokeWidth="2.1"/>
      </g>
      <text x="12" y={p.h-12} fill="#7a6246" fontSize="5" letterSpacing="1.3">FRAGMENT / 0{i+1}</text>
      <circle cx="8" cy="8" r="3" fill="#6a3928" stroke="#d3b78b" strokeWidth="1"/>
    </g>)}
    <rect x="24" y="25" width="424" height="650" fill="none" stroke="#d6b989" opacity=".4"/>
    <text x="236" y="50" textAnchor="middle" fill="#e2c99f" fontSize="8" letterSpacing="3">A WALL OF REMEMBERED WORDS</text>
    <text x="236" y="677" textAnchor="middle" fill="#d0b184" fontSize="7" letterSpacing="2">FRAGMENTS / NOTES / MEMORY / 10</text>
  </svg>;
}

function CalligraphyPoster({ uid }) {
  return <svg viewBox="0 0 472 700" className="poster-svg" role="img" aria-label="A warm parchment poster covered in a repeating ornamental calligraphic pattern">
    <defs>
      <pattern id={`${uid}-script`} width="178" height="154" patternUnits="userSpaceOnUse">
        <path d="M5 91C22 20 54 132 76 61S112 11 137 79S160 127 174 42" fill="none" stroke="#806b50" strokeWidth="5" strokeLinecap="round"/>
        <path d="M13 117Q49 42 75 109T130 112Q150 62 169 95M47 23Q65 -2 81 25T113 22" fill="none" stroke="#806b50" strokeWidth="2.2"/>
        <path d="M95 13L103 4L111 13L103 22ZM7 137L15 129L23 137L15 145Z" fill="none" stroke="#9a805e" strokeWidth="1.6"/>
        <circle cx="34" cy="43" r="3" fill="#806b50"/><circle cx="147" cy="28" r="3" fill="#806b50"/>
      </pattern>
      <radialGradient id={`${uid}-paperLight`}><stop stopColor="#f4ecdd"/><stop offset="1" stopColor="#d4c1a2"/></radialGradient>
    </defs>
    <rect width="472" height="700" fill={`url(#${uid}-paperLight)`}/><rect width="472" height="700" fill={`url(#${uid}-script)`} opacity=".86"/>
    <rect x="17" y="17" width="438" height="666" fill="none" stroke="#5f4b36" strokeWidth="1.5"/>
    <rect x="25" y="25" width="422" height="650" fill="none" stroke="#9e896b" strokeWidth=".8"/>
    <rect x="60" y="264" width="352" height="173" fill="#eee5d4" opacity=".93" stroke="#7f684d" strokeWidth="1"/>
    <path d="M75 279H397M75 422H397" stroke="#9c805d" opacity=".6"/>
    <text x="236" y="330" textAnchor="middle" fill="#4c4132" fontFamily="Georgia,serif" fontSize="28">The art of</text>
    <text x="236" y="368" textAnchor="middle" fill="#4c4132" fontFamily="Georgia,serif" fontSize="32" fontStyle="italic">remembrance</text>
    <text x="236" y="400" textAnchor="middle" fill="#8e7654" fontSize="7" letterSpacing="2.4">A FIELD OF FLOWING FORMS / 11</text>
    <path d="M211 452L236 440L261 452L236 464Z" fill="none" stroke="#886d4e" strokeWidth="1"/><circle cx="236" cy="452" r="3" fill="#886d4e"/>
  </svg>;
}

function PosterArtwork({ type, index }) {
  const rawId = useId();
  const uid = `${type}-${index}-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  switch (type) {
    case 'portrait': return <PortraitPoster uid={uid}/>;
    case 'folio': return <FolioPoster uid={uid}/>;
    case 'desert': return <DesertPoster uid={uid}/>;
    case 'geometry': return <GeometryPoster uid={uid}/>;
    case 'sea': return <SeaPoster uid={uid}/>;
    case 'summit': return <SummitPoster uid={uid}/>;
    case 'coral': return <CoralPoster uid={uid}/>;
    case 'threshold': return <ThresholdPoster uid={uid}/>;
    case 'green': return <GreenPoster uid={uid}/>;
    case 'manuscript': return <ManuscriptPoster uid={uid}/>;
    case 'calligraphy': return <CalligraphyPoster uid={uid}/>;
    default: return null;
  }
}

function PosterLightbox({ artwork, index, onClose, onChange }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((index + 1) % artworks.length);
      if (event.key === 'ArrowLeft') onChange((index - 1 + artworks.length) % artworks.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [index, onClose, onChange]);

  return <div className="poster-lightbox" role="presentation" onMouseDown={onClose}>
    <button className="poster-lightbox-close" type="button" onClick={onClose} aria-label="Close poster viewer"><X size={21}/></button>
    <button className="poster-lightbox-arrow poster-lightbox-prev" type="button" onMouseDown={(e) => e.stopPropagation()} onClick={() => onChange((index - 1 + artworks.length) % artworks.length)} aria-label="Previous artwork"><ArrowLeft/></button>
    <div className="poster-lightbox-art" role="dialog" aria-modal="true" aria-label={artwork.title} onMouseDown={(e) => e.stopPropagation()}>
      <PosterArtwork type={artwork.id} index={index}/>
    </div>
    <button className="poster-lightbox-arrow poster-lightbox-next" type="button" onMouseDown={(e) => e.stopPropagation()} onClick={() => onChange((index + 1) % artworks.length)} aria-label="Next artwork"><ArrowRight/></button>
    <div className="poster-lightbox-meta"><span>{String(index + 1).padStart(2, '0')} / {String(artworks.length).padStart(2, '0')}</span><strong>{artwork.title}</strong><span>{artwork.subtitle}</span></div>
  </div>;
}

export default function MoodboardGallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const onClose = useCallback(() => setSelectedIndex(null), []);
  const onChange = useCallback((next) => setSelectedIndex(next), []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => section.style.setProperty('--gallery-progress', self.progress),
        },
      });
      timeline.to(track, { x: () => -getDistance(), ease: 'none', duration: 1 }, 0);
      timeline.fromTo(track.children,
        { autoAlpha: 0, y: 30, scale: 0.975 },
        { autoAlpha: 1, y: 0, scale: 1, ease: 'none', duration: 0.25, stagger: 0.06 },
        0,
      );
      return () => { timeline.scrollTrigger?.kill(); timeline.kill(); section.style.removeProperty('--gallery-progress'); };
    });
    return () => mm.revert();
  }, []);

  return <>
    <section className="moodboard-gallery" id="visual-archive" ref={sectionRef}>
      <div className="moodboard-gallery-backdrop" aria-hidden="true"/>
      <header className="moodboard-gallery-header" data-reveal>
        <div className="moodboard-header-copy">
          <span className="micro-label">04 / ART DIRECTION — VISUAL ARCHIVE</span>
          <h2>One archive.<br/><em>Many ways to see.</em></h2>
          <p>The original references become finished graphic compositions: portraits, illuminated folios, landscapes, geometric fields and manuscript walls — redrawn as scalable vector artwork.</p>
        </div>
        <div className="moodboard-header-side"><span>THE MOODBOARD REBUILT</span><strong>11</strong><span>ORIGINAL VECTOR COMPOSITIONS</span><i>SCROLL TO MOVE THROUGH THE WALL</i></div>
      </header>
      <div className="moodboard-viewport">
        <div className="moodboard-track" ref={trackRef}>
          {artworks.map((artwork, index) => <button key={artwork.id} className={`moodboard-poster moodboard-poster-${artwork.palette}`} type="button" onClick={() => setSelectedIndex(index)} aria-label={`Open artwork ${index + 1}: ${artwork.title}`}>
            <span className="moodboard-poster-index">{String(index + 1).padStart(2, '0')} — 11</span>
            <span className="moodboard-poster-art"><PosterArtwork type={artwork.id} index={index}/></span>
            <span className="moodboard-poster-open"><Maximize2 size={13}/></span>
          </button>)}
        </div>
      </div>
      <div className="moodboard-gallery-footer">
        <span>VECTOR ARTWORK / CSS DETAILS / ORIGINAL COMPOSITIONS</span>
        <div className="moodboard-progress-track"><span/></div>
        <span>DRAG OR SCROLL TO EXPLORE</span>
      </div>
    </section>
    {selectedIndex !== null && <PosterLightbox artwork={artworks[selectedIndex]} index={selectedIndex} onClose={onClose} onChange={onChange}/>}
  </>;
}
