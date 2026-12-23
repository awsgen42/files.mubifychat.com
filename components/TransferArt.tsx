/** MubiFiles' device-to-device handoff. All shapes are local and scale with the hero. */
export function TransferArt() {
  return (
    <svg className="transfer-art" aria-hidden="true" viewBox="0 0 530 300" fill="none">
      <defs>
        <linearGradient id="frame" x2=".65" y2="1">
          <stop stopColor="#f6faff"/><stop offset=".22" stopColor="#94adfb"/><stop offset=".54" stopColor="#5968c2"/><stop offset=".83" stopColor="#eef5ff"/><stop offset="1" stopColor="#6576da"/>
        </linearGradient>
        <linearGradient id="desktop" x1=".08" x2=".85" y2="1">
          <stop stopColor="#312587"/><stop offset=".48" stopColor="#5245d2"/><stop offset="1" stopColor="#78d7ff"/>
        </linearGradient>
        <linearGradient id="palm" x1=".2" y1=".1" x2=".87" y2=".9">
          <stop stopColor="#8180df"/><stop offset=".4" stopColor="#e1ebff"/><stop offset="1" stopColor="#8288ef"/>
        </linearGradient>
        <linearGradient id="handset" x2="1" y2="1">
          <stop stopColor="#92ebff"/><stop offset=".37" stopColor="#4d99fa"/><stop offset=".76" stopColor="#6544d9"/><stop offset="1" stopColor="#a878f2"/>
        </linearGradient>
        <linearGradient id="audio" x2=".15" y2="1">
          <stop stopColor="#ffb592"/><stop offset=".5" stopColor="#ff7f9c"/><stop offset="1" stopColor="#f33776"/>
        </linearGradient>
        <linearGradient id="note" x2=".34" y2="1">
          <stop stopColor="#fff"/><stop offset="1" stopColor="#c6d5ff"/>
        </linearGradient>
        <linearGradient id="photo" x2=".33" y2="1">
          <stop stopColor="#77edfc"/><stop offset="1" stopColor="#4f72fe"/>
        </linearGradient>
        <radialGradient id="floor">
          <stop stopColor="#4f48cf" stopOpacity=".47"/><stop offset="1" stopColor="#6654e6" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="halo">
          <stop stopColor="#6bceff" stopOpacity=".65"/><stop offset="1" stopColor="#7b5af1" stopOpacity="0"/>
        </radialGradient>
        <filter id="levitate" x="-60%" width="230%" y="-60%" height="245%">
          <feDropShadow dx="1" dy="7" stdDeviation="7" floodColor="#27266f" floodOpacity=".23"/>
        </filter>
        <clipPath id="pc"><rect x="8" y="8" width="237" height="145" rx="9"/></clipPath>
        <clipPath id="mobile"><rect x="5" y="5" width="91" height="179" rx="17"/></clipPath>
      </defs>
      <ellipse cx="262" cy="167" rx="252" ry="150" fill="url(#halo)"/>
      <ellipse cx="202" cy="266" rx="197" ry="28" fill="url(#floor)"/>
      <ellipse cx="424" cy="276" rx="83" ry="16" fill="url(#floor)"/>
      <g fill="#8e91f6">
        <path d="M63 46q0 13 13 13-13 0-13 13 0-13-13-13 13 0 13-13M485 38q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10"/>
        <circle cx="334" cy="192" r="3.4"/><circle cx="34" cy="200" r="3"/><circle cx="181" cy="25" r="3" fill="#65c0fc"/>
      </g>
      <g transform="matrix(.95 -.09 .085 1 36 85)">
        <rect y="3" width="255" height="170" rx="17" fill="#3a418d"/>
        <rect width="255" height="170" rx="16" fill="#242860" stroke="url(#frame)" strokeWidth="3.5"/>
        <g clipPath="url(#pc)">
          <path fill="url(#desktop)" d="M0 0h254v156H0z"/>
          <path fill="#b9efff" opacity=".28" d="M0 157Q52 22 132 57T265-5V0H0Z"/>
          <path fill="#95e8ff" opacity=".26" d="M-5 106C113 4 152 215 263 21V0C154 161 86 6-5 88Z"/>
          <path fill="#3330ca" opacity=".25" d="M0 119C90 33 188 234 257 69v89H0Z"/>
          {[49, 66, 83].map((r,i) => <circle key={r} cx="126" cy="81" r={r} stroke="white" strokeOpacity={.35-i*.1}/>)}
          <g transform="translate(77 37) scale(2.8)">
            <path d="M9.9 23.9C6.6 23.9 4.2 21 5.2 17.9C5.9 15.8 7.9 14.5 10 14.8C10.3 10.4 14.1 7.1 18.5 7.5C22.3 7.8 25.4 10.8 25.9 14.6C28.6 14.6 30.7 17 30.3 19.7C30 22.1 28 23.9 25.6 23.9Z" fill="#fff"/>
            <path d="M11.8 21.3v-7.2l5.4 4.3 5.4-4.3v7.2" stroke="#6a74ee" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </g>
        <path d="M5 167h248l62 28v3q-1 6-12 6H74q-12 0-22-5L6 174Z" fill="#4847a7" stroke="url(#frame)" strokeWidth="2"/>
        <path d="M5 167h248l62 28-254 1Z" fill="url(#palm)"/>
        <path d="M33 170h208l31 13H65Z" fill="#646ac5"/>
        {[0,1,2].map(i => <path key={i} d={'M'+(45+i*9)+' '+(172+i*4)+'h197'} stroke="#b8bdfb" strokeWidth="2.6" strokeDasharray="8 2.5"/>)}
        <path d="M136 186h61l15 7h-61Z" fill="#8996e9" stroke="#e1e7ff"/>
      </g>
      <g transform="translate(403 70) rotate(10)">
        <rect x="4" y="1" width="101" height="189" rx="22" fill="#47428d" stroke="url(#frame)" strokeWidth="3"/>
        <rect width="101" height="189" rx="22" fill="#22245a" stroke="url(#frame)" strokeWidth="2.6"/>
        <g clipPath="url(#mobile)">
          <rect width="101" height="189" fill="url(#handset)"/>
          <path d="M115 7Q-4 49 73 145T4 306" stroke="#b7f6ff" strokeWidth="29" opacity=".22"/>
          <circle cx="50.5" cy="95" r="46" stroke="white" strokeOpacity=".23"/>
          <circle cx="50.5" cy="95" r="34" stroke="white" strokeOpacity=".4"/>
          <circle cx="50.5" cy="95" r="24" fill="white" fillOpacity=".95"/>
          <path d="m40 95 7 7 15-16" stroke="#5265e0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <rect x="34" y="9" width="33" height="8" rx="4" fill="#232555"/>
        <path d="M36 178h29" stroke="#fff" strokeWidth="2.75" strokeLinecap="round"/>
      </g>
      <path className="flow-line" d="M222 159C306 -9 350 202 422 119" stroke="#9da6ff" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round"/>
      <g className="flow-icons">
        <g transform="translate(214 40) rotate(-13 34 34)" filter="url(#levitate)">
          <rect width="74" height="65" rx="14" fill="url(#note)"/>
          <rect x="5" y="5" width="64" height="55" rx="10" fill="url(#photo)"/>
          <circle cx="47" cy="20" r="7" fill="#fff5bd"/>
          <path d="m5 50 17-18q5-5 10 0l15 15 9-9 13 12q0 10-10 10H15Q5 60 5 50" fill="#e7f6ff"/>
          <path d="M14 60 47 39q6-4 10 0l12 11q0 10-10 10" fill="#959fff"/>
        </g>
        <g transform="translate(316 16) rotate(12 26 34)" filter="url(#levitate)">
          <path d="M0 11Q0 0 11 0h25l18 18v40q0 11-11 11H11Q0 69 0 58Z" fill="url(#note)" stroke="#fff" strokeWidth="1.8"/>
          <path d="M36 0v10q0 8 8 8h10" fill="#a4b5fc"/>
          <path d="M12 26h15m-15 9h30m-30 9h30m-30 9h19" stroke="#7769e7" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <g transform="translate(306 110) rotate(9 26 26)" filter="url(#levitate)">
          <rect width="52" height="52" rx="15" fill="url(#audio)" stroke="#ffe6eb" strokeWidth="1.7"/>
          <path d="M21 34V17l15-3v17" stroke="#fff" strokeWidth="4" strokeLinejoin="round"/>
          <g fill="white"><ellipse cx="17" cy="35" rx="6" ry="5"/><ellipse cx="32" cy="32" rx="6" ry="5"/></g>
        </g>
      </g>
    </svg>
  );
}
