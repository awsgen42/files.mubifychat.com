/** Scalable illustration. Only the plane moves, with motion disabled on request. */
export function TransferArt() {
  return (
    <svg className="transfer-art" aria-hidden="true" viewBox="0 0 530 320" fill="none">
      <defs>
        <linearGradient id="folderRear" x2=".25" y2="1">
          <stop stopColor="#ab9eff"/><stop offset=".5" stopColor="#7052f5"/><stop offset="1" stopColor="#4932c7"/>
        </linearGradient>
        <linearGradient id="folderFace" x1=".15" y1="0" x2=".9" y2="1">
          <stop stopColor="#b7caff"/><stop offset=".26" stopColor="#8d9dff"/><stop offset=".72" stopColor="#7465fa"/><stop offset="1" stopColor="#5842e2"/>
        </linearGradient>
        <linearGradient id="edgeShine" x2=".6" y2="1">
          <stop stopColor="#ffffff"/><stop offset=".51" stopColor="#c5dbff"/><stop offset="1" stopColor="#a9a2ff" stopOpacity=".2"/>
        </linearGradient>
        <linearGradient id="sheet" x2=".2" y2="1">
          <stop stopColor="#fff"/><stop offset="1" stopColor="#d2dafa"/>
        </linearGradient>
        <linearGradient id="sky" x2=".75" y2="1">
          <stop stopColor="#6c8cfa"/><stop offset=".72" stopColor="#90ddff"/><stop offset="1" stopColor="#d0fcfe"/>
        </linearGradient>
        <linearGradient id="land" x1=".1" y1="0" x2=".9" y2=".9">
          <stop stopColor="#477fef"/><stop offset="1" stopColor="#533ed8"/>
        </linearGradient>
        <linearGradient id="music" x1=".1" y1="0" x2=".6" y2="1">
          <stop stopColor="#ffb893"/><stop offset=".53" stopColor="#ff788d"/><stop offset="1" stopColor="#f04478"/>
        </linearGradient>
        <linearGradient id="plane" x1=".2" x2="1" y2=".6">
          <stop stopColor="#aba0ff"/><stop offset="1" stopColor="#5643e8"/>
        </linearGradient>
        <radialGradient id="shade">
          <stop stopColor="#5041c0" stopOpacity=".32"/><stop offset="1" stopColor="#6457dd" stopOpacity="0"/>
        </radialGradient>
        <filter id="lift" x="-50%" y="-45%" width="210%" height="220%">
          <feDropShadow dx="1" dy="8" stdDeviation="8" floodColor="#3f339b" floodOpacity=".18"/>
        </filter>
        <clipPath id="postcard"><rect x="7" y="7" width="117" height="92" rx="10"/></clipPath>
      </defs>
      <ellipse cx="263" cy="291" rx="166" ry="25" fill="url(#shade)"/>
      <g stroke="#948cf6" strokeWidth="2" strokeDasharray="4 8" strokeLinecap="round" opacity=".84">
        <path d="M111 213C-31 254 2 97 132 135M373 211c98 17 146-86 69-88-48-1-16 56 17 12 10-12 12-31 12-40"/>
      </g>
      <g fill="#9e92ff">
        <path d="M83 66q0 14 14 14-14 0-14 14 0-14-14-14 14 0 14-14M412 243q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12"/>
        <circle cx="354" cy="39" r="4"/><circle cx="54" cy="178" r="3.2" fill="#57b5fa"/><circle cx="472" cy="226" r="4.5" fill="#68c3fb"/>
      </g>
      <g transform="rotate(-7 246 183)">
        <path d="M118 111q0-21 21-21h59q11 0 17 7l14 16h131q20 0 20 20v126q0 21-21 21H139q-21 0-21-21Z" fill="url(#folderRear)" stroke="#9483fa" strokeWidth="2"/>
        <g transform="translate(256 58) rotate(17 65 83)" filter="url(#lift)">
          <path d="M14 0h76l34 33v115q0 14-14 14H14q-14 0-14-14V14Q0 0 14 0" fill="url(#sheet)" stroke="white" strokeWidth="2"/>
          <path d="M90 0v21q0 12 12 12h22" fill="#bbc8fa"/>
          <path d="M22 32h34" stroke="#8671ff" strokeWidth="8" strokeLinecap="round"/>
          <path d="M22 53h77m-77 15h65m-65 15h74" stroke="#bcc8f4" strokeWidth="6" strokeLinecap="round"/>
        </g>
        <g transform="translate(157 44) rotate(-7 65 60)" filter="url(#lift)">
          <rect width="131" height="115" rx="16" fill="url(#sheet)" stroke="white" strokeWidth="2"/>
          <g clipPath="url(#postcard)">
            <rect x="7" y="7" width="117" height="92" fill="url(#sky)"/>
            <circle cx="90" cy="32" r="13" fill="#ffedb6"/>
            <path d="m0 82 28-28q8-9 17-1l17 16 13-10q10-7 21 2l36 30v18H0" fill="#d3f6ff"/>
            <path d="M-5 88 31 62q9-6 20 3l13 10 36-24q8-6 15-1l18 14v48H0" fill="#5488ed"/>
            <path d="M-2 79q26-16 55-4t85 5v28H0" fill="url(#land)"/>
          </g>
        </g>
        <path d="M114 153q-1-18 18-18h76q10 0 18 7l8 7q6 5 14 5h126q20 0 18 20l-9 86q-2 23-25 23H142q-19 0-21-22Z" fill="#5444d7"/>
        <path d="M114 150q-1-18 18-18h76q10 0 18 7l8 7q6 5 14 5h126q20 0 18 20l-9 86q-2 23-25 23H142q-19 0-21-22Z" fill="url(#folderFace)" stroke="url(#edgeShine)" strokeWidth="3"/>
        <path d="M123 207 119 151q-1-14 14-14h74q8 0 17 7l8 7q6 5 15 5h63q-96 7-187 51" fill="white" opacity=".11"/>
        <g transform="translate(201 166) scale(2.95)" opacity=".96">
          <path d="M9.9 23.9C6.6 23.9 4.2 21 5.2 17.9C5.9 15.8 7.9 14.5 10 14.8C10.3 10.4 14.1 7.1 18.5 7.5C22.3 7.8 25.4 10.8 25.9 14.6C28.6 14.6 30.7 17 30.3 19.7C30 22.1 28 23.9 25.6 23.9Z" fill="#fff"/>
          <path d="M11.8 21.3v-7.2l5.4 4.3 5.4-4.3v7.2" stroke="#807ffa" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
      </g>
      <g transform="translate(80 181) rotate(-16 35 35)" filter="url(#lift)">
        <rect y="3" width="72" height="72" rx="20" fill="#da4072"/>
        <rect width="72" height="72" rx="20" fill="url(#music)" stroke="#ffb5ca" strokeWidth="1.8"/>
        <path d="M29 46V26l21-4v20" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round"/>
        <path d="m29 29 21-4" stroke="white" strokeWidth="6"/>
        <g fill="white"><ellipse cx="23.5" cy="47" rx="8" ry="6.5"/><ellipse cx="44.5" cy="43" rx="8" ry="6.5"/></g>
      </g>
      <g className="paper-plane">
        <path d="m411 67 81-34-46 61-6-16z" fill="#5144c5"/>
        <path d="m411 67 80-35q5-2 4 3l-19 61q-1 4-5 2l-25-18 39-40-46 34-27-3q-6-1-1-4" fill="url(#plane)"/>
        <path d="m446 80-1 15-6-21 46-34Z" fill="#c7c9ff"/>
      </g>
    </svg>
  );
}
