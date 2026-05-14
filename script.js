/* =============================================
   VΛLT CLOTHING — JAVASCRIPT
   All interactivity, cart, modals, animations
   ============================================= */

// ===== SVG MOCKUPS =====
const MOCKUPS = {
  // 1 — Oversized Tee: flat-lay on dark surface, folded crew neck, dropped shoulder seams
  tee_oversize: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#141414"/><stop offset="100%" stop-color="#1e1e1e"/></linearGradient>
      <linearGradient id="tFabric" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0%" stop-color="#2a2a2a"/><stop offset="60%" stop-color="#222222"/><stop offset="100%" stop-color="#1a1a1a"/></linearGradient>
      <linearGradient id="tShad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="0.4"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>
      <filter id="tSoft"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#tBg)"/>
    <!-- shadow under garment -->
    <ellipse cx="150" cy="355" rx="90" ry="10" fill="#000" opacity="0.5" filter="url(#tSoft)"/>
    <!-- main body -->
    <path d="M70 110 L50 160 L30 155 L38 230 L68 228 L70 330 L230 330 L232 228 L262 230 L270 155 L250 160 L230 110 Q210 95 190 88 Q170 115 150 115 Q130 115 110 88 Q90 95 70 110Z" fill="url(#tFabric)" stroke="#333" stroke-width="1"/>
    <!-- collar -->
    <path d="M110 88 Q130 102 150 104 Q170 102 190 88 Q180 75 165 72 Q150 68 135 72 Q120 75 110 88Z" fill="#242424" stroke="#2e2e2e" stroke-width="1"/>
    <!-- left sleeve crease -->
    <path d="M70 110 L52 175" stroke="#1a1a1a" stroke-width="2" fill="none"/>
    <path d="M75 115 L58 178" stroke="#303030" stroke-width="1" fill="none"/>
    <!-- right sleeve crease -->
    <path d="M230 110 L248 175" stroke="#1a1a1a" stroke-width="2" fill="none"/>
    <path d="M225 115 L242 178" stroke="#303030" stroke-width="1" fill="none"/>
    <!-- body folds -->
    <path d="M120 140 Q150 145 180 140" stroke="#272727" stroke-width="1.5" fill="none"/>
    <path d="M110 190 Q150 197 190 190" stroke="#272727" stroke-width="1.5" fill="none"/>
    <path d="M108 245 Q150 252 192 245" stroke="#252525" stroke-width="1" fill="none"/>
    <!-- left edge shading -->
    <path d="M70 110 L70 330" stroke="url(#tShad)" stroke-width="18" fill="none"/>
    <!-- VΛLT logo on chest -->
    <text x="150" y="178" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="22" fill="#3bdfff" opacity="0.7" letter-spacing="6">VΛLT</text>
    <!-- hem stitching line -->
    <line x1="72" y1="325" x2="228" y2="325" stroke="#2e2e2e" stroke-width="1" stroke-dasharray="4 3"/>
    <!-- label tag -->
    <rect x="141" y="316" width="18" height="10" rx="1" fill="#1a1a1a" stroke="#333" stroke-width="0.5"/>
  </svg>`,

  // 2 — Bootcut Denim: folded jeans from above, indigo wash, stitching details
  denim_bootcut: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d0d14"/><stop offset="100%" stop-color="#12121e"/></linearGradient>
      <linearGradient id="dFabric" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="#1a2a4a"/><stop offset="50%" stop-color="#162240"/><stop offset="100%" stop-color="#111830"/></linearGradient>
      <linearGradient id="dHighlight" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fff" stop-opacity="0.04"/><stop offset="50%" stop-color="#fff" stop-opacity="0.10"/><stop offset="100%" stop-color="#fff" stop-opacity="0.02"/></linearGradient>
      <filter id="dSoft"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#dBg)"/>
    <ellipse cx="150" cy="360" rx="85" ry="9" fill="#000" opacity="0.5" filter="url(#dSoft)"/>
    <!-- waistband -->
    <rect x="75" y="60" width="150" height="22" rx="2" fill="#1e2e50" stroke="#253660" stroke-width="1"/>
    <line x1="90" y1="60" x2="90" y2="82" stroke="#253660" stroke-width="1"/>
    <line x1="150" y1="60" x2="150" y2="82" stroke="#253660" stroke-width="1"/>
    <line x1="210" y1="60" x2="210" y2="82" stroke="#253660" stroke-width="1"/>
    <!-- belt loops -->
    <rect x="92" y="55" width="7" height="14" rx="1" fill="#253660"/>
    <rect x="147" y="55" width="7" height="14" rx="1" fill="#253660"/>
    <rect x="201" y="55" width="7" height="14" rx="1" fill="#253660"/>
    <!-- left leg -->
    <path d="M75 82 L68 260 L90 340 L130 340 L148 200 L148 82Z" fill="url(#dFabric)" stroke="#1e2e50" stroke-width="1"/>
    <!-- right leg -->
    <path d="M225 82 L232 260 L210 340 L170 340 L152 200 L152 82Z" fill="url(#dFabric)" stroke="#1e2e50" stroke-width="1"/>
    <!-- highlight stripe left leg -->
    <path d="M95 100 L88 270" stroke="#2a4070" stroke-width="3" fill="none" opacity="0.6"/>
    <!-- highlight stripe right leg -->
    <path d="M205 100 L212 270" stroke="#2a4070" stroke-width="3" fill="none" opacity="0.6"/>
    <!-- whisker fades at thigh -->
    <path d="M100 110 Q130 118 148 112" stroke="#243460" stroke-width="1.5" fill="none" opacity="0.8"/>
    <path d="M200 110 Q172 118 152 112" stroke="#243460" stroke-width="1.5" fill="none" opacity="0.8"/>
    <!-- seam center -->
    <line x1="150" y1="82" x2="150" y2="200" stroke="#1a2a45" stroke-width="2"/>
    <!-- stitching left inseam -->
    <path d="M148 200 L90 340" stroke="#1e2e50" stroke-width="1" stroke-dasharray="5 3"/>
    <!-- stitching right inseam -->
    <path d="M152 200 L210 340" stroke="#1e2e50" stroke-width="1" stroke-dasharray="5 3"/>
    <!-- bootcut flare lines -->
    <path d="M80 280 L68 340" stroke="#1e2e50" stroke-width="2" fill="none"/>
    <path d="M220 280 L232 340" stroke="#1e2e50" stroke-width="2" fill="none"/>
    <!-- rivet button -->
    <circle cx="150" cy="72" r="5" fill="#b8860b" stroke="#8b6914" stroke-width="1"/>
    <!-- fabric overlay sheen -->
    <rect x="75" y="82" width="150" height="258" fill="url(#dHighlight)" rx="2"/>
    <!-- VΛLT tag -->
    <text x="150" y="52" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="9" fill="#3bdfff" opacity="0.5" letter-spacing="3">VΛLT</text>
  </svg>`,

  // 3 — Y2K Sunglasses: editorial overhead on reflective surface
  shades_y2k: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0a0a0a"/><stop offset="100%" stop-color="#141414"/></linearGradient>
      <linearGradient id="sLens1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d2040"/><stop offset="40%" stop-color="#0a3560"/><stop offset="100%" stop-color="#051525"/></linearGradient>
      <linearGradient id="sLens2" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d2040"/><stop offset="40%" stop-color="#0a3560"/><stop offset="100%" stop-color="#051525"/></linearGradient>
      <linearGradient id="sSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3bdfff" stop-opacity="0.25"/><stop offset="100%" stop-color="#3bdfff" stop-opacity="0"/></linearGradient>
      <radialGradient id="sGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#3bdfff" stop-opacity="0.08"/><stop offset="100%" stop-color="#3bdfff" stop-opacity="0"/></radialGradient>
      <filter id="sSoft"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="sGloss"><feGaussianBlur stdDeviation="1"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#sBg)"/>
    <!-- ambient glow -->
    <ellipse cx="150" cy="190" rx="140" ry="100" fill="url(#sGlow)"/>
    <!-- surface reflection -->
    <ellipse cx="150" cy="310" rx="100" ry="12" fill="#3bdfff" opacity="0.04" filter="url(#sSoft)"/>
    <!-- frame bridge shadow -->
    <ellipse cx="150" cy="200" rx="105" ry="32" fill="#000" opacity="0.4" filter="url(#sSoft)"/>
    <!-- left lens -->
    <rect x="42" y="168" width="92" height="52" rx="14" fill="url(#sLens1)" stroke="#1a1a1a" stroke-width="2.5"/>
    <rect x="42" y="168" width="92" height="52" rx="14" fill="url(#sSheen)" opacity="0.7"/>
    <!-- left lens gloss highlight -->
    <path d="M50 176 Q72 170 90 176" stroke="#fff" stroke-width="1.2" fill="none" opacity="0.15"/>
    <!-- right lens -->
    <rect x="166" y="168" width="92" height="52" rx="14" fill="url(#sLens2)" stroke="#1a1a1a" stroke-width="2.5"/>
    <rect x="166" y="168" width="92" height="52" rx="14" fill="url(#sSheen)" opacity="0.7"/>
    <!-- right lens gloss highlight -->
    <path d="M174 176 Q196 170 214 176" stroke="#fff" stroke-width="1.2" fill="none" opacity="0.15"/>
    <!-- bridge connecting piece -->
    <path d="M134 188 Q150 182 166 188" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- left temple arm -->
    <path d="M42 182 L12 178 L10 210 L14 212" stroke="#1e1e1e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- right temple arm -->
    <path d="M258 182 L288 178 L290 210 L286 212" stroke="#1e1e1e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- frame screws -->
    <circle cx="44" cy="182" r="2.5" fill="#2a2a2a" stroke="#333" stroke-width="0.5"/>
    <circle cx="256" cy="182" r="2.5" fill="#2a2a2a" stroke="#333" stroke-width="0.5"/>
    <!-- accent rim top edge -->
    <path d="M42 168 Q88 158 134 168" stroke="#3bdfff" stroke-width="1" fill="none" opacity="0.4"/>
    <path d="M166 168 Q212 158 258 168" stroke="#3bdfff" stroke-width="1" fill="none" opacity="0.4"/>
    <!-- VΛLT engraved on bridge -->
    <text x="150" y="200" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="8" fill="#3bdfff" opacity="0.6" letter-spacing="2">VΛLT</text>
    <!-- decorative lines above/below -->
    <line x1="60" y1="148" x2="240" y2="148" stroke="#1e1e1e" stroke-width="1" stroke-dasharray="3 6"/>
    <line x1="60" y1="238" x2="240" y2="238" stroke="#1e1e1e" stroke-width="1" stroke-dasharray="3 6"/>
    <!-- shadow cast below -->
    <ellipse cx="150" cy="248" rx="80" ry="7" fill="#000" opacity="0.4" filter="url(#sSoft)"/>
  </svg>`,

  // 4 — Crop Hoodie: hanging on invisible hanger, acid-wash texture
  hoodie_crop: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#111"/><stop offset="100%" stop-color="#1a1a1a"/></linearGradient>
      <linearGradient id="hFabric" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#303030"/><stop offset="30%" stop-color="#282828"/><stop offset="70%" stop-color="#222"/><stop offset="100%" stop-color="#1c1c1c"/></linearGradient>
      <filter id="hNoise" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise"/><feColorMatrix type="saturate" values="0" in="noise" result="grayNoise"/><feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" result="blend"/><feComposite in="blend" in2="SourceGraphic" operator="in"/></filter>
      <filter id="hSoft"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#hBg)"/>
    <ellipse cx="150" cy="355" rx="80" ry="9" fill="#000" opacity="0.5" filter="url(#hSoft)"/>
    <!-- hanger hook -->
    <path d="M150 40 Q165 28 172 36 Q178 44 162 52" stroke="#444" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <line x1="150" y1="40" x2="150" y2="62" stroke="#444" stroke-width="2.5"/>
    <path d="M110 62 Q150 55 190 62" stroke="#444" stroke-width="2" fill="none"/>
    <!-- body -->
    <path d="M80 110 L60 165 L35 158 L42 225 L72 222 L74 305 L226 305 L228 222 L258 225 L265 158 L240 165 L220 110 Q200 95 185 88 Q168 110 150 112 Q132 110 115 88 Q100 95 80 110Z" fill="url(#hFabric)" stroke="#2a2a2a" stroke-width="1" filter="url(#hNoise)"/>
    <!-- hood -->
    <path d="M115 88 Q132 68 150 65 Q168 68 185 88 Q175 72 165 68 Q150 62 135 68 Q125 72 115 88Z" fill="#2c2c2c" stroke="#333" stroke-width="1"/>
    <!-- hood drawstring -->
    <line x1="140" y1="82" x2="132" y2="105" stroke="#1a1a1a" stroke-width="1.5"/>
    <line x1="160" y1="82" x2="168" y2="105" stroke="#1a1a1a" stroke-width="1.5"/>
    <circle cx="130" cy="107" r="3" fill="#1a1a1a" stroke="#444" stroke-width="1"/>
    <circle cx="170" cy="107" r="3" fill="#1a1a1a" stroke="#444" stroke-width="1"/>
    <!-- sleeve creases left -->
    <path d="M80 110 L45 175" stroke="#1e1e1e" stroke-width="2.5" fill="none"/>
    <path d="M88 118 L55 180" stroke="#2e2e2e" stroke-width="1" fill="none"/>
    <!-- sleeve creases right -->
    <path d="M220 110 L255 175" stroke="#1e1e1e" stroke-width="2.5" fill="none"/>
    <path d="M212 118 L245 180" stroke="#2e2e2e" stroke-width="1" fill="none"/>
    <!-- kangaroo pocket -->
    <path d="M112 220 Q150 225 188 220 L190 265 Q150 270 110 265Z" stroke="#333" stroke-width="1.5" fill="#252525"/>
    <line x1="150" y1="220" x2="150" y2="265" stroke="#2a2a2a" stroke-width="1"/>
    <!-- ribbed hem -->
    <line x1="74" y1="295" x2="226" y2="295" stroke="#2e2e2e" stroke-width="1.5"/>
    <line x1="74" y1="300" x2="226" y2="300" stroke="#2a2a2a" stroke-width="1"/>
    <line x1="74" y1="305" x2="226" y2="305" stroke="#282828" stroke-width="1"/>
    <!-- VΛLT chest print -->
    <text x="150" y="185" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="16" fill="#3bdfff" opacity="0.5" letter-spacing="4">VΛLT</text>
  </svg>`,

  // 5 — Bomber Jacket: 3/4 angle, clean structured silhouette
  bomber: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0a0a0a"/><stop offset="100%" stop-color="#141414"/></linearGradient>
      <linearGradient id="bFabric" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#1e1e1e"/><stop offset="40%" stop-color="#181818"/><stop offset="100%" stop-color="#111"/></linearGradient>
      <linearGradient id="bRib" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#161616"/><stop offset="100%" stop-color="#111"/></linearGradient>
      <filter id="bSoft"><feGaussianBlur stdDeviation="2.5"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#bBg)"/>
    <ellipse cx="150" cy="358" rx="88" ry="10" fill="#000" opacity="0.55" filter="url(#bSoft)"/>
    <!-- main body -->
    <path d="M72 118 L48 172 L24 165 L30 248 L68 245 L70 318 L230 318 L232 245 L270 248 L276 165 L252 172 L228 118 Q208 100 190 93 Q170 120 150 120 Q130 120 110 93 Q92 100 72 118Z" fill="url(#bFabric)" stroke="#222" stroke-width="1.5"/>
    <!-- collar ribbed -->
    <path d="M110 93 Q130 108 150 110 Q170 108 190 93 Q183 80 165 76 Q150 72 135 76 Q117 80 110 93Z" fill="url(#bRib)" stroke="#1e1e1e" stroke-width="1"/>
    <!-- collar rib lines -->
    <path d="M120 96 Q150 103 180 96" stroke="#1a1a1a" stroke-width="1" fill="none"/>
    <path d="M116 100 Q150 108 184 100" stroke="#181818" stroke-width="1" fill="none"/>
    <!-- front zipper -->
    <line x1="150" y1="113" x2="150" y2="312" stroke="#222" stroke-width="2.5"/>
    <line x1="150" y1="113" x2="150" y2="312" stroke="#2a2a2a" stroke-width="1" stroke-dasharray="6 4"/>
    <!-- zipper pull -->
    <rect x="144" y="138" width="12" height="7" rx="2" fill="#1e1e1e" stroke="#333" stroke-width="1"/>
    <circle cx="150" cy="142" r="2" fill="#3bdfff" opacity="0.6"/>
    <!-- chest pocket left -->
    <rect x="88" y="148" width="42" height="28" rx="2" fill="#161616" stroke="#252525" stroke-width="1"/>
    <line x1="88" y1="157" x2="130" y2="157" stroke="#1e1e1e" stroke-width="1"/>
    <!-- sleeve cuffs ribbed -->
    <path d="M24 210 L30 248" stroke="#1a1a1a" stroke-width="6"/>
    <path d="M276 210 L270 248" stroke="#1a1a1a" stroke-width="6"/>
    <!-- rib lines on cuffs -->
    <line x1="25" y1="215" x2="29" y2="242" stroke="#222" stroke-width="1"/>
    <line x1="27" y1="215" x2="31" y2="242" stroke="#1e1e1e" stroke-width="1"/>
    <line x1="273" y1="215" x2="269" y2="242" stroke="#222" stroke-width="1"/>
    <line x1="271" y1="215" x2="267" y2="242" stroke="#1e1e1e" stroke-width="1"/>
    <!-- hem band ribbed -->
    <rect x="70" y="306" width="160" height="14" rx="0" fill="url(#bRib)" stroke="#1e1e1e" stroke-width="1"/>
    <line x1="70" y1="310" x2="230" y2="310" stroke="#1a1a1a" stroke-width="1"/>
    <line x1="70" y1="314" x2="230" y2="314" stroke="#181818" stroke-width="1"/>
    <!-- VΛLT back patch simulation (left chest area) -->
    <text x="109" y="188" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="11" fill="#3bdfff" opacity="0.55" letter-spacing="2">VΛLT</text>
    <!-- seam lines -->
    <path d="M72 118 L70 245" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 4"/>
    <path d="M228 118 L230 245" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="4 4"/>
  </svg>`,

  // 6 — Cargo Pants: flat lay from above with pockets visible
  cargo: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cgBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f0f0f"/><stop offset="100%" stop-color="#181818"/></linearGradient>
      <linearGradient id="cgFab" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0%" stop-color="#252525"/><stop offset="50%" stop-color="#1e1e1e"/><stop offset="100%" stop-color="#181818"/></linearGradient>
      <filter id="cgSoft"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#cgBg)"/>
    <ellipse cx="150" cy="358" rx="82" ry="9" fill="#000" opacity="0.45" filter="url(#cgSoft)"/>
    <!-- waistband -->
    <rect x="78" y="58" width="144" height="20" rx="2" fill="#1e1e1e" stroke="#2a2a2a" stroke-width="1"/>
    <line x1="150" y1="58" x2="150" y2="78" stroke="#2a2a2a" stroke-width="1"/>
    <!-- belt loops -->
    <rect x="94" y="54" width="6" height="12" rx="1" fill="#242424"/>
    <rect x="147" y="54" width="6" height="12" rx="1" fill="#242424"/>
    <rect x="200" y="54" width="6" height="12" rx="1" fill="#242424"/>
    <!-- left leg -->
    <path d="M78 78 L68 265 L84 345 L130 345 L148 185 L148 78Z" fill="url(#cgFab)" stroke="#222" stroke-width="1"/>
    <!-- right leg -->
    <path d="M222 78 L232 265 L216 345 L170 345 L152 185 L152 78Z" fill="url(#cgFab)" stroke="#222" stroke-width="1"/>
    <!-- left cargo pocket -->
    <rect x="70" y="155" width="50" height="60" rx="2" fill="#202020" stroke="#2a2a2a" stroke-width="1.5"/>
    <line x1="70" y1="168" x2="120" y2="168" stroke="#252525" stroke-width="1"/>
    <!-- left pocket velcro flap -->
    <rect x="70" y="155" width="50" height="14" rx="2" fill="#1e1e1e" stroke="#2a2a2a" stroke-width="1"/>
    <!-- right cargo pocket -->
    <rect x="180" y="155" width="50" height="60" rx="2" fill="#202020" stroke="#2a2a2a" stroke-width="1.5"/>
    <line x1="180" y1="168" x2="230" y2="168" stroke="#252525" stroke-width="1"/>
    <!-- right pocket velcro flap -->
    <rect x="180" y="155" width="50" height="14" rx="2" fill="#1e1e1e" stroke="#2a2a2a" stroke-width="1"/>
    <!-- center seam -->
    <line x1="150" y1="78" x2="150" y2="185" stroke="#1e1e1e" stroke-width="2"/>
    <!-- inseam stitching -->
    <path d="M148 185 L84 345" stroke="#222" stroke-width="1" stroke-dasharray="5 3"/>
    <path d="M152 185 L216 345" stroke="#222" stroke-width="1" stroke-dasharray="5 3"/>
    <!-- knee panelling line left -->
    <path d="M76 220 Q100 225 128 220" stroke="#252525" stroke-width="1.5" fill="none"/>
    <!-- knee panelling line right -->
    <path d="M224 220 Q200 225 172 220" stroke="#252525" stroke-width="1.5" fill="none"/>
    <!-- VΛLT waistband tag -->
    <text x="150" y="72" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="8" fill="#3bdfff" opacity="0.5" letter-spacing="2">VΛLT</text>
  </svg>`,

  // 7 — Graphic Tee: front facing, bold print design
  tee_graphic: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gtBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d0d0d"/><stop offset="100%" stop-color="#1a1a1a"/></linearGradient>
      <linearGradient id="gtFab" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stop-color="#f0f0f0"/><stop offset="50%" stop-color="#e8e8e8"/><stop offset="100%" stop-color="#d8d8d8"/></linearGradient>
      <linearGradient id="gtShad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#000" stop-opacity="0.12"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>
      <filter id="gtSoft"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#gtBg)"/>
    <ellipse cx="150" cy="355" rx="90" ry="10" fill="#000" opacity="0.45" filter="url(#gtSoft)"/>
    <!-- main body WHITE tee -->
    <path d="M70 110 L50 160 L30 155 L38 230 L68 228 L70 330 L230 330 L232 228 L262 230 L270 155 L250 160 L230 110 Q210 95 190 88 Q170 115 150 115 Q130 115 110 88 Q90 95 70 110Z" fill="url(#gtFab)" stroke="#ccc" stroke-width="1"/>
    <!-- collar -->
    <path d="M110 88 Q130 102 150 104 Q170 102 190 88 Q180 75 165 72 Q150 68 135 72 Q120 75 110 88Z" fill="#e0e0e0" stroke="#ccc" stroke-width="1"/>
    <!-- sleeve shadow -->
    <path d="M70 110 L50 160" stroke="url(#gtShad)" stroke-width="14" fill="none"/>
    <path d="M230 110 L250 160" stroke="url(#gtShad)" stroke-width="14" fill="none"/>
    <!-- graphic print: abstract arch design -->
    <path d="M115 155 Q150 130 185 155 Q185 195 150 205 Q115 195 115 155Z" fill="none" stroke="#111" stroke-width="2.5"/>
    <path d="M122 162 Q150 142 178 162 Q178 192 150 200 Q122 192 122 162Z" fill="#111" opacity="0.08"/>
    <!-- inner geometric -->
    <line x1="150" y1="135" x2="150" y2="200" stroke="#111" stroke-width="1.5"/>
    <line x1="118" y1="168" x2="182" y2="168" stroke="#111" stroke-width="1.5"/>
    <!-- VΛLT bold below arch -->
    <text x="150" y="230" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="26" fill="#111" opacity="0.85" letter-spacing="6">VΛLT</text>
    <!-- tiny sub text -->
    <text x="150" y="244" text-anchor="middle" font-family="'Barlow Condensed',sans-serif" font-size="7" fill="#333" opacity="0.6" letter-spacing="4">DARK LUXURY STREETWEAR</text>
    <!-- body fold lines -->
    <path d="M110 265 Q150 270 190 265" stroke="#ccc" stroke-width="1" fill="none"/>
    <!-- hem stitch -->
    <line x1="72" y1="325" x2="228" y2="325" stroke="#d0d0d0" stroke-width="0.8" stroke-dasharray="4 3"/>
  </svg>`,

  // 8 — Chain Set: dramatic product shot on dark velvet surface
  chains: `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="chBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#080808"/><stop offset="100%" stop-color="#101010"/></linearGradient>
      <linearGradient id="chGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c0a030"/><stop offset="40%" stop-color="#e8c84a"/><stop offset="70%" stop-color="#b89028"/><stop offset="100%" stop-color="#c8aa38"/></linearGradient>
      <linearGradient id="chSilver" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#888"/><stop offset="40%" stop-color="#bbb"/><stop offset="70%" stop-color="#777"/><stop offset="100%" stop-color="#999"/></linearGradient>
      <linearGradient id="chBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1a4060"/><stop offset="40%" stop-color="#3bdfff"/><stop offset="70%" stop-color="#1a4060"/><stop offset="100%" stop-color="#2a6080"/></linearGradient>
      <radialGradient id="chGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#3bdfff" stop-opacity="0.12"/><stop offset="100%" stop-color="transparent"/></radialGradient>
      <filter id="chSoft"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="chGlint"><feGaussianBlur stdDeviation="0.8"/></filter>
    </defs>
    <rect width="300" height="380" fill="url(#chBg)"/>
    <!-- velvet surface texture suggestion -->
    <rect width="300" height="380" fill="#0a0a0a" opacity="0.5"/>
    <!-- ambient glow -->
    <ellipse cx="150" cy="200" rx="130" ry="100" fill="url(#chGlow)"/>
    <!-- surface shadow -->
    <ellipse cx="150" cy="320" rx="110" ry="14" fill="#000" opacity="0.6" filter="url(#chSoft)"/>

    <!-- Chain 1: Gold rope chain (top, draping curve) -->
    <path d="M50 140 Q90 120 150 130 Q210 140 255 125" stroke="url(#chGold)" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M50 140 Q90 120 150 130 Q210 140 255 125" stroke="#e8c84a" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.4"/>
    <!-- chain link detail on gold -->
    <path d="M50 140 Q90 120 150 130 Q210 140 255 125" stroke="#b89028" stroke-width="5" fill="none" stroke-dasharray="8 4" stroke-linecap="round" opacity="0.5"/>

    <!-- Chain 2: Silver Cuban link (middle) -->
    <path d="M40 185 Q85 168 150 178 Q215 188 262 170" stroke="url(#chSilver)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M40 185 Q85 168 150 178 Q215 188 262 170" stroke="#ddd" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.35"/>
    <path d="M40 185 Q85 168 150 178 Q215 188 262 170" stroke="#555" stroke-width="7" fill="none" stroke-dasharray="10 5" stroke-linecap="round" opacity="0.4"/>
    <!-- Cuban link rectangles suggestion -->
    <path d="M78 175 L82 181" stroke="#ccc" stroke-width="2" opacity="0.5"/>
    <path d="M110 172 L114 178" stroke="#ccc" stroke-width="2" opacity="0.5"/>
    <path d="M150 176 L154 182" stroke="#ccc" stroke-width="2" opacity="0.5"/>
    <path d="M190 179 L194 185" stroke="#ccc" stroke-width="2" opacity="0.5"/>
    <path d="M225 174 L229 180" stroke="#ccc" stroke-width="2" opacity="0.5"/>

    <!-- Chain 3: Blue/electric thin chain (bottom) -->
    <path d="M55 225 Q100 208 150 218 Q200 228 248 212" stroke="url(#chBlue)" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M55 225 Q100 208 150 218 Q200 228 248 212" stroke="#3bdfff" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.5"/>

    <!-- Pendant on gold chain -->
    <ellipse cx="150" cy="135" rx="12" ry="14" fill="url(#chGold)" stroke="#c8a030" stroke-width="1"/>
    <text x="150" y="140" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="8" fill="#111" letter-spacing="1">VLT</text>

    <!-- Clasp on silver chain -->
    <rect x="258" y="166" width="10" height="8" rx="2" fill="#aaa" stroke="#999" stroke-width="1"/>

    <!-- Light glints -->
    <circle cx="108" cy="172" r="1.5" fill="#fff" opacity="0.6" filter="url(#chGlint)"/>
    <circle cx="195" cy="180" r="1.5" fill="#fff" opacity="0.5" filter="url(#chGlint)"/>
    <circle cx="152" cy="218" r="1" fill="#3bdfff" opacity="0.8" filter="url(#chGlint)"/>

    <!-- VΛLT label below -->
    <text x="150" y="280" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="13" fill="#3bdfff" opacity="0.4" letter-spacing="5">LAYERING SET</text>
  </svg>`,
};

// ===== PRODUCT DATA =====
const PRODUCTS = [
  { id: 1, name: "Oversized Urban Tee", category: "tshirts", price: 599, originalPrice: 999, badge: "NEW", icon: "👕", mockup: MOCKUPS.tee_oversize, description: "The ultimate oversized tee — heavy GSM cotton, dropped shoulders, and a fit that hits different. Made for the streets, designed to last.", sizes: ["XS","S","M","L","XL","XXL"], rating: 4.8, reviews: 342, popular: true },
  { id: 2, name: "Vintage Bootcut Denim", category: "jeans", price: 1299, originalPrice: 1799, badge: "TRENDING", icon: "👖", mockup: MOCKUPS.denim_bootcut, description: "Y2K-inspired bootcut silhouette with a modern wash. High-rise waist, vintage feel, and serious drip energy.", sizes: ["28","30","32","34","36"], rating: 4.9, reviews: 218, popular: true },
  { id: 3, name: "Y2K Retro Shades", category: "accessories", price: 299, originalPrice: 499, badge: "HOT", icon: "🕶️", mockup: MOCKUPS.shades_y2k, description: "Chunky frames, tinted lenses — the only sunglasses worth owning in 2025. UV400 protection. Style: ∞", sizes: ["One Size"], rating: 4.7, reviews: 567, popular: true },
  { id: 4, name: "Acid Wash Crop Hoodie", category: "tshirts", price: 849, originalPrice: 1299, badge: "SALE", icon: "🧥", mockup: MOCKUPS.hoodie_crop, description: "Street-ready acid wash hoodie with a cropped silhouette. Heavyweight fleece, kangaroo pocket, cozy vibes.", sizes: ["XS","S","M","L","XL"], rating: 4.6, reviews: 189, popular: false },
  { id: 5, name: "Bomber Street Jacket", category: "jackets", price: 1499, originalPrice: 2199, badge: "NEW", icon: "🧥", mockup: MOCKUPS.bomber, description: "Clean-lined bomber with ribbed cuffs and a silhouette that does all the talking. Goes with everything.", sizes: ["S","M","L","XL","XXL"], rating: 4.8, reviews: 124, popular: true },
  { id: 6, name: "Baggy Cargo Pants", category: "jeans", price: 1099, originalPrice: 1599, badge: "TRENDING", icon: "👖", mockup: MOCKUPS.cargo, description: "Six-pocket baggy cargos in a relaxed taper. The most versatile bottom in your wardrobe.", sizes: ["28","30","32","34","36"], rating: 4.5, reviews: 290, popular: false },
  { id: 7, name: "Graphic Print Tee", category: "tshirts", price: 449, originalPrice: 699, badge: "SALE", icon: "👕", mockup: MOCKUPS.tee_graphic, description: "Bold graphic print on premium 200 GSM cotton. Statement piece, daily driver.", sizes: ["XS","S","M","L","XL","XXL"], rating: 4.7, reviews: 415, popular: true },
  { id: 8, name: "Chain Layering Set", category: "accessories", price: 199, originalPrice: 399, badge: "HOT", icon: "📿", mockup: MOCKUPS.chains, description: "Three-piece layering chain set. Adjustable, rust-proof, and built for layering.", sizes: ["One Size"], rating: 4.4, reviews: 632, popular: false },
];

const TESTIMONIALS = [
  { text: "\"VΛLT is different. Everything is minimal, dark, and just looks expensive. The bomber arrived and I genuinely couldn't believe this was under ₹1500. Wearing it every day.\"", author: "Arjun M., Mumbai", stars: "★★★★★" },
  { text: "\"The Y2K shades hit different in person — way more premium than the price suggests. Got stopped twice asking where I got them. VΛLT is my answer every time.\"", author: "Priya K., Delhi", stars: "★★★★★" },
  { text: "\"Finally a brand that doesn't scream its name all over the fabric. VΛLT is understated and that's exactly what I wanted. The bootcut denim fits perfectly.\"", author: "Rahul S., Bengaluru", stars: "★★★★☆" },
  { text: "\"Ordered at midnight, delivered next evening. The packaging alone felt like luxury. These guys understand that the experience is part of the product. 10/10.\"", author: "Shruti N., Pune", stars: "★★★★★" },
];

const INSTA_THEMES = ["VAULT","DARK","COLD","NOIR","EDGE","VOID","MONO","BLCK","CTRL","RAW","MUTE","VΛLT"];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem("valt_cart") || "[]");
let currentFilter = "all";
let currentSort = "default";
let testimonialIndex = 0;
let modalProductId = null;
let modalQty = 1;
let modalSize = null;

// ===== DOM HELPERS =====
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    $("loader").classList.add("hidden");
    triggerHeroAnimations();
  }, 2000);
});

function triggerHeroAnimations() {
  $$(".fade-up, .fade-right").forEach((el, i) => {
    setTimeout(() => el.classList.add("visible"), i * 120);
  });
}

// ===== THEME TOGGLE =====
const themeToggle = $("theme-toggle");
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  localStorage.setItem("valt_theme", isDark ? "light" : "dark");
});
// Restore theme
const savedTheme = localStorage.getItem("valt_theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

// ===== NAVBAR =====
const navbar = $("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  updateActiveNavLink();
  checkRevealElements();
});

function updateActiveNavLink() {
  const sections = ["home","shop","about","contact"];
  let current = "home";
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 200) current = id;
  });
  $$(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

// ===== HAMBURGER =====
const hamburger = $("hamburger");
const navLinks = $("nav-links");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
$$(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// ===== SEARCH =====
$("search-toggle").addEventListener("click", () => {
  const bar = $("search-bar");
  bar.classList.toggle("open");
  if (bar.classList.contains("open")) $("search-input").focus();
});
$("search-close").addEventListener("click", () => {
  $("search-bar").classList.remove("open");
  $("search-input").value = "";
  renderProducts();
});
$("search-input").addEventListener("input", () => {
  renderProducts();
});

// ===== PRODUCT RENDER =====
function getFilteredProducts() {
  let products = [...PRODUCTS];
  // Filter by category
  if (currentFilter !== "all") {
    products = products.filter(p => p.category === currentFilter);
  }
  // Filter by search
  const query = $("search-input").value.toLowerCase().trim();
  if (query) {
    products = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
  }
  // Sort
  if (currentSort === "price-low") products.sort((a,b) => a.price - b.price);
  else if (currentSort === "price-high") products.sort((a,b) => b.price - a.price);
  else if (currentSort === "popular") products.sort((a,b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
  return products;
}

function renderProducts() {
  const grid = $("product-grid");
  const products = getFilteredProducts();
  if (!products.length) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:4rem 0; color:var(--fg-3); font-family:var(--font-condensed); font-size:1.2rem; letter-spacing:0.1em;">NO PRODUCTS FOUND</div>`;
    return;
  }
  grid.innerHTML = products.map(p => productCardHTML(p)).join("");
  // Click handlers
  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn")) return;
      openProductModal(parseInt(card.dataset.id));
    });
  });
  grid.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id, null, 1);
    });
  });
  // Reveal animation
  setTimeout(() => {
    grid.querySelectorAll(".product-card").forEach((el, i) => {
      setTimeout(() => el.classList.add("reveal","visible"), i * 60);
    });
  }, 50);
}

function productCardHTML(p) {
  const badgeClass = p.badge === "SALE" ? "sale" : "";
  const discount = Math.round((1 - p.price / p.originalPrice) * 100);
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img">
        <div class="product-mockup">${p.mockup}</div>
        ${p.badge ? `<span class="product-badge ${badgeClass}">${p.badge}</span>` : ""}
        <div class="product-actions">
          <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">${"★".repeat(Math.floor(p.rating))}${"☆".repeat(5-Math.floor(p.rating))} (${p.reviews})</div>
        <div class="product-price-row">
          <span class="product-price">₹${p.price.toLocaleString("en-IN")}</span>
          <span class="product-price-original">₹${p.originalPrice.toLocaleString("en-IN")}</span>
          <span style="font-size:0.75rem; color:var(--accent); font-family:var(--font-condensed); font-weight:700;">${discount}% OFF</span>
        </div>
      </div>
    </div>`;
}

// ===== FILTERS =====
$$(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});
$("sort-select").addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

// ===== TRENDING GRID =====
function renderTrending() {
  const trending = PRODUCTS.filter(p => p.popular).slice(0, 3);
  $("trending-grid").innerHTML = trending.map(p => `
    <div class="trending-card reveal" onclick="openProductModal(${p.id})">
      <div class="trending-card-bg trending-mockup">${p.mockup}</div>
      <div class="trending-overlay">
        <div class="trending-name">${p.name}</div>
        <div class="trending-price">₹${p.price.toLocaleString("en-IN")}</div>
        <button class="btn btn-white btn-sm trending-card-btn" onclick="event.stopPropagation(); addToCart(${p.id}, null, 1)">Quick Add</button>
      </div>
    </div>`).join("");
}

// ===== INSTAGRAM GRID =====
function renderInsta() {
  $("insta-grid").innerHTML = INSTA_THEMES.map((label, i) => `
    <div class="insta-item reveal" style="transition-delay:${i*50}ms">
      <div class="insta-item-inner"><span>${label}</span></div>
      <div class="insta-hover"><span class="insta-hover-icon">📸</span></div>
    </div>`).join("");
}

// ===== TESTIMONIALS =====
function renderTestimonials() {
  const track = $("testimonial-track");
  const dots = $("testimonial-dots");
  track.innerHTML = `<div class="testimonial-slide-wrap" id="testimonial-slides">
    ${TESTIMONIALS.map(t => `
      <div class="testimonial-card">
        <div class="testimonial-stars">${t.stars}</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">— ${t.author}</div>
      </div>`).join("")}
  </div>`;
  dots.innerHTML = TESTIMONIALS.map((_, i) => `<div class="dot ${i===0?"active":""}" onclick="goToTestimonial(${i})"></div>`).join("");
  autoSlideTestimonials();
}

function goToTestimonial(index) {
  testimonialIndex = index;
  const slides = $("testimonial-slides");
  if (slides) slides.style.transform = `translateX(-${index * 100}%)`;
  $$(".dot").forEach((d, i) => d.classList.toggle("active", i === index));
}

function autoSlideTestimonials() {
  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
    goToTestimonial(testimonialIndex);
  }, 4500);
}

// ===== STATS COUNTER =====
function animateCounters() {
  $$(".stat-num").forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString("en-IN") + (target >= 1000 ? "+" : "+");
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// ===== SCROLL REVEAL =====
function checkRevealElements() {
  $$(".reveal").forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) el.classList.add("visible");
  });
}

let countersAnimated = false;
window.addEventListener("scroll", () => {
  if (!countersAnimated) {
    const statsEl = document.querySelector(".hero-stats");
    if (statsEl) {
      const rect = statsEl.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        countersAnimated = true;
        animateCounters();
      }
    }
  }
  checkRevealElements();
});

// ===== PARALLAX =====
window.addEventListener("scroll", () => {
  const banner = $("parallax-banner");
  if (banner) {
    const rect = banner.getBoundingClientRect();
    const progress = -rect.top * 0.3;
    banner.style.backgroundPositionY = `${progress}px`;
  }
});

// ===== CART =====
function saveCart() {
  localStorage.setItem("valt_cart", JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = $("cart-count");
  countEl.textContent = count;
  countEl.classList.remove("bump");
  void countEl.offsetWidth;
  countEl.classList.add("bump");
}

function addToCart(productId, size, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const selectedSize = size || product.sizes[0];
  const key = `${productId}-${selectedSize}`;
  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, productId, size: selectedSize, name: product.name, price: product.price, icon: product.icon, qty });
  }
  saveCart();
  updateCartCount();
  renderCartItems();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);
  saveCart();
  updateCartCount();
  renderCartItems();
}

function updateCartQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartCount();
  renderCartItems();
}

function renderCartItems() {
  const itemsEl = $("cart-items");
  const footerEl = $("cart-footer");
  const emptyEl = $("cart-empty");
  if (!cart.length) {
    emptyEl.style.display = "flex";
    footerEl.style.display = "none";
    itemsEl.querySelectorAll(".cart-item").forEach(el => el.remove());
    return;
  }
  emptyEl.style.display = "none";
  footerEl.style.display = "block";
  const existing = itemsEl.querySelectorAll(".cart-item");
  existing.forEach(el => el.remove());
  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-img"><span>${item.icon}</span></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">Size: ${item.size}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateCartQty('${item.key}', -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.key}', 1)">+</button>
        </div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
        <div class="cart-item-remove" onclick="removeFromCart('${item.key}')">Remove</div>
      </div>`;
    itemsEl.appendChild(div);
  });
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  $("cart-total").textContent = `₹${total.toLocaleString("en-IN")}`;
}

// Cart toggle
$("cart-toggle").addEventListener("click", openCart);
$("cart-close").addEventListener("click", closeCart);
$("cart-overlay").addEventListener("click", closeCart);
$("shop-link")?.addEventListener("click", closeCart);

function openCart() {
  $("cart-drawer").classList.add("open");
  $("cart-overlay").classList.add("open");
}
function closeCart() {
  $("cart-drawer").classList.remove("open");
  $("cart-overlay").classList.remove("open");
}

$("checkout-btn").addEventListener("click", () => {
  closeCart();
  openCheckout();
});

// ===== PRODUCT MODAL =====
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  modalProductId = productId;
  modalQty = 1;
  modalSize = product.sizes[0];
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  $("modal-content").innerHTML = `
    <div class="modal-images">
      <div class="modal-image-main" id="modal-image-main">
        <div class="modal-mockup-wrap">${product.mockup}</div>
      </div>
      <div class="modal-image-thumbs">
        ${["FRONT","BACK","DETAIL","STYLE"].map((v,i) => `
          <div class="modal-thumb ${i===0?"active":""}" onclick="selectThumb(this)"
               style="display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed',sans-serif;font-size:0.7rem;font-weight:700;letter-spacing:0.1em;color:var(--fg-3);">
            ${v}
          </div>`).join("")}
      </div>
    </div>
    <div class="modal-details">
      ${product.badge ? `<span class="modal-badge">${product.badge} · ${discount}% OFF</span>` : ""}
      <h2 class="modal-name">${product.name}</h2>
      <div class="modal-rating">${"★".repeat(Math.floor(product.rating))} ${product.rating} · ${product.reviews} reviews</div>
      <div>
        <span class="modal-price">₹${product.price.toLocaleString("en-IN")}</span>
        <span class="modal-price-original">₹${product.originalPrice.toLocaleString("en-IN")}</span>
      </div>
      <p class="modal-desc">${product.description}</p>
      <div class="modal-sizes">
        <h4>Select Size</h4>
        <div class="size-grid">
          ${product.sizes.map((s, i) => `<button class="size-btn ${i===0?"active":""}" onclick="selectSize(this, '${s}')">${s}</button>`).join("")}
        </div>
      </div>
      <div class="modal-qty-wrap">
        <h4>Quantity</h4>
        <div class="modal-qty">
          <button class="qty-btn" onclick="changeModalQty(-1)">−</button>
          <span class="qty-val" id="modal-qty-val">1</span>
          <button class="qty-btn" onclick="changeModalQty(1)">+</button>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="addFromModal()">Add to Cart</button>
        <button class="btn btn-ghost" onclick="closeProductModal()">Close</button>
      </div>
    </div>`;
  $("modal-overlay").classList.add("open");
  $("product-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  $("modal-overlay").classList.remove("open");
  $("product-modal").classList.remove("open");
  document.body.style.overflow = "";
}

function selectThumb(el) {
  el.closest(".modal-image-thumbs").querySelectorAll(".modal-thumb").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
}
function selectSize(el, size) {
  el.closest(".size-grid").querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");
  modalSize = size;
}
function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  $("modal-qty-val").textContent = modalQty;
}
function addFromModal() {
  addToCart(modalProductId, modalSize, modalQty);
  closeProductModal();
  openCart();
}

$("modal-overlay").addEventListener("click", closeProductModal);
$("modal-close").addEventListener("click", closeProductModal);

// ===== CHECKOUT / PAYMENT =====
let currentStep = 1;
let selectedPayMethod = "upi";
let selectedUpiApp = "gpay";
let couponApplied = false;
let discountAmount = 0;

const COUPONS = { "VALT10": 10, "NEWVAULT": 15, "SAVE20": 20 };

function openCheckout() {
  if (!cart.length) { showToast("Your cart is empty!"); return; }
  $("checkout-modal").classList.add("open");
  $("order-success").style.display = "none";
  $("checkout-modal").querySelector(".co-steps").style.display = "flex";
  $("checkout-modal").querySelector(".co-body").style.display = "grid";
  document.body.style.overflow = "hidden";
  currentStep = 1;
  couponApplied = false;
  discountAmount = 0;
  renderCoSummary();
  goToStep(1, true);
}

function closeCheckout() {
  $("checkout-modal").classList.remove("open");
  document.body.style.overflow = "";
}
$("checkout-close").addEventListener("click", closeCheckout);

/* ---- Step navigation ---- */
function goToStep(step, silent) {
  // Validate step 1 before advancing
  if (!silent && step === 2 && currentStep === 1) {
    const name  = $("d-name").value.trim();
    const phone = $("d-phone").value.trim();
    const email = $("d-email").value.trim();
    const addr  = $("d-addr1").value.trim();
    const city  = $("d-city").value.trim();
    const state = $("d-state").value;
    const pin   = $("d-pin").value.trim();
    if (!name || !phone || !email || !addr || !city || !state || !pin) {
      showToast("Please fill in all required fields.");
      return;
    }
    if (!/^\d{6}$/.test(pin)) { showToast("Enter a valid 6-digit PIN code."); return; }
  }
  // Populate confirm screen before showing step 3
  if (step === 3) populateConfirm();

  currentStep = step;

  // Update panels
  $$(".co-panel").forEach(p => p.classList.remove("active"));
  $("co-step-" + step).classList.add("active");

  // Update step indicators
  $$(".co-step").forEach(s => {
    const n = parseInt(s.dataset.step);
    s.classList.remove("active", "done");
    if (n === step) s.classList.add("active");
    else if (n < step) s.classList.add("done");
  });

  // Update connector lines
  $$(".co-step-line").forEach((line, i) => {
    line.classList.toggle("done", i < step - 1);
  });

  // Scroll to top of modal
  $("checkout-modal").scrollTo({ top: 0, behavior: "smooth" });
}

/* ---- Render order summary sidebar ---- */
function renderCoSummary() {
  const itemsEl = $("co-summary-items");
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = sub >= 999 ? 0 : 99;
  const total = sub - discountAmount + shipping;

  itemsEl.innerHTML = cart.map(item => `
    <div class="co-sum-item">
      <div class="co-sum-icon">${item.icon}</div>
      <div style="flex:1; min-width:0;">
        <div class="co-sum-name">${item.name}</div>
        <div class="co-sum-qty">Size: ${item.size} &nbsp;·&nbsp; Qty: ${item.qty}</div>
      </div>
      <div class="co-sum-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
    </div>`).join("");

  $("co-sub").textContent  = "₹" + sub.toLocaleString("en-IN");
  $("co-ship").textContent = shipping === 0 ? "FREE" : "₹" + shipping;
  $("co-ship").className   = shipping === 0 ? "free-ship" : "";
  $("co-total").textContent = "₹" + total.toLocaleString("en-IN");

  const discRow = $("co-discount-row");
  if (discountAmount > 0) {
    discRow.style.display = "flex";
    $("co-discount").textContent = "-₹" + discountAmount.toLocaleString("en-IN");
  } else {
    discRow.style.display = "none";
  }
}

/* ---- Coupon ---- */
function applyCoupon() {
  const code = $("coupon-input").value.trim().toUpperCase();
  const statusEl = $("coupon-status");
  if (!code) { statusEl.textContent = "Enter a coupon code."; statusEl.className = "coupon-status err"; return; }
  if (couponApplied) { statusEl.textContent = "A coupon is already applied."; statusEl.className = "coupon-status err"; return; }
  if (COUPONS[code]) {
    const pct = COUPONS[code];
    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    discountAmount = Math.round(sub * pct / 100);
    couponApplied = true;
    statusEl.textContent = `✓ "${code}" applied — ${pct}% off (−₹${discountAmount.toLocaleString("en-IN")})`;
    statusEl.className = "coupon-status ok";
    renderCoSummary();
  } else {
    statusEl.textContent = "Invalid coupon code.";
    statusEl.className = "coupon-status err";
  }
}

/* ---- Payment method tabs ---- */
function selectPayMethod(method, btn) {
  selectedPayMethod = method;
  $$(".pay-method-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  $$(".pay-panel").forEach(p => p.classList.remove("active"));
  $("pay-" + method).classList.add("active");
}

/* ---- UPI ---- */
function selectUpiApp(btn, app) {
  selectedUpiApp = app;
  btn.closest(".upi-apps").querySelectorAll(".upi-app-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  $("upi-id").value = "";
  $("upi-verify-status").textContent = "";
  $("upi-verify-status").className = "upi-verify-status";
}

function verifyUPI() {
  const id = $("upi-id").value.trim();
  const statusEl = $("upi-verify-status");
  const btn = $("verify-upi-btn");
  if (!id) { statusEl.textContent = "Enter a UPI ID first."; statusEl.className = "upi-verify-status error"; return; }
  btn.textContent = "Verifying…";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Verify";
    btn.disabled = false;
    if (id.includes("@")) {
      statusEl.textContent = "✓ UPI ID verified successfully";
      statusEl.className = "upi-verify-status success";
    } else {
      statusEl.textContent = "✗ Invalid UPI ID format (e.g. name@upi)";
      statusEl.className = "upi-verify-status error";
    }
  }, 1400);
}

/* ---- Card formatting ---- */
function formatCardNumber(input) {
  let v = input.value.replace(/\D/g, "").substring(0, 16);
  input.value = v.replace(/(.{4})/g, "$1 ").trim();
  $("card-num-display").textContent = (input.value || "•••• •••• •••• ••••").padEnd(19, "•").replace(/[0-9]/g, (d, i) => i < 12 ? "•" : d) || "•••• •••• •••• ••••";
  // Show full number on card display
  const display = input.value.padEnd(19, "•").substring(0,19);
  $("card-num-display").textContent = display || "•••• •••• •••• ••••";
  // Detect card type
  const num = v;
  let brand = "VISA";
  if (/^4/.test(num)) brand = "VISA";
  else if (/^5[1-5]/.test(num)) brand = "MC";
  else if (/^6/.test(num)) brand = "RuPay";
  else if (/^3[47]/.test(num)) brand = "AMEX";
  $("card-brand-logo").textContent = brand;
  $("card-type-icon").textContent = num.length > 0 ? (brand === "VISA" ? "💳" : brand === "MC" ? "🟠" : brand === "RuPay" ? "🟢" : "🔵") : "";
}

function updateCardDisplay() {
  const name = $("card-name").value.trim().toUpperCase() || "YOUR NAME";
  $("card-name-display").textContent = name;
}

function formatExpiry(input) {
  let v = input.value.replace(/\D/g, "").substring(0, 4);
  if (v.length >= 3) v = v.substring(0, 2) + " / " + v.substring(2);
  input.value = v;
  $("card-exp-display").textContent = v || "MM/YY";
}

function updateCVVDisplay() {
  const v = $("card-cvv").value;
  $("card-cvv-display").textContent = v ? "•".repeat(v.length) : "•••";
}

function flipCard(toBack) {
  $("card-flip").classList.toggle("flipped", toBack);
}

/* ---- Net banking ---- */
function selectBank(btn) {
  btn.closest(".nb-banks").querySelectorAll(".nb-bank").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

/* ---- Wallets ---- */
function selectWallet(btn) {
  btn.closest(".wallet-grid").querySelectorAll(".wallet-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

/* ---- Confirm screen ---- */
function populateConfirm() {
  const name  = $("d-name").value.trim();
  const phone = $("d-phone").value.trim();
  const email = $("d-email").value.trim();
  const addr1 = $("d-addr1").value.trim();
  const addr2 = $("d-addr2").value.trim();
  const city  = $("d-city").value.trim();
  const state = $("d-state").value;
  const pin   = $("d-pin").value.trim();

  $("confirm-address").innerHTML = `
    <h4>📍 Delivery Address</h4>
    <p><strong>${name}</strong> &nbsp;·&nbsp; ${phone}<br>
    ${email}<br>
    ${addr1}${addr2 ? ", " + addr2 : ""}<br>
    ${city}, ${state} – ${pin}</p>`;

  // Payment method summary
  let payDesc = "";
  if (selectedPayMethod === "upi") {
    const upiId = $("upi-id").value.trim();
    const appNames = { gpay: "Google Pay", phonepe: "PhonePe", paytm: "Paytm", bhim: "BHIM" };
    payDesc = upiId ? `UPI ID: ${upiId}` : `${appNames[selectedUpiApp] || "UPI App"}`;
  } else if (selectedPayMethod === "card") {
    const num = $("card-number").value.replace(/\s/g, "");
    const last4 = num.length >= 4 ? num.slice(-4) : "••••";
    payDesc = `Card ending in ${last4}`;
  } else if (selectedPayMethod === "netbanking") {
    const sel = $("nb-select").value;
    const active = document.querySelector(".nb-bank.active span:last-child");
    payDesc = sel || (active ? active.textContent : "Net Banking");
  } else if (selectedPayMethod === "wallet") {
    const active = document.querySelector(".wallet-btn.active span:nth-child(2)");
    payDesc = active ? active.textContent : "Wallet";
  } else if (selectedPayMethod === "cod") {
    payDesc = "Cash on Delivery";
  }

  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = sub >= 999 ? 0 : 99;
  const total = sub - discountAmount + shipping;

  $("confirm-payment").innerHTML = `
    <h4>💳 Payment Method</h4>
    <p>${payDesc}</p>
    <p style="margin-top:0.75rem; font-size:0.85rem;">
      Subtotal: ₹${sub.toLocaleString("en-IN")} &nbsp;·&nbsp;
      ${discountAmount > 0 ? `Discount: −₹${discountAmount.toLocaleString("en-IN")} &nbsp;·&nbsp; ` : ""}
      Shipping: ${shipping === 0 ? "FREE" : "₹" + shipping}<br>
      <strong style="color:var(--accent); font-size:1rem;">Total: ₹${total.toLocaleString("en-IN")}</strong>
    </p>`;
}

/* ---- Place order ---- */
function placeOrder() {
  if (!$("terms-check").checked) {
    showToast("Please agree to the Terms & Conditions.");
    return;
  }
  // Show processing overlay
  const overlay = $("processing-overlay");
  overlay.style.display = "flex";
  const messages = ["Processing your payment...", "Verifying details...", "Securing transaction...", "Confirming order..."];
  let mi = 0;
  const interval = setInterval(() => {
    mi++;
    if (mi < messages.length) $("processing-text").textContent = messages[mi];
  }, 700);

  setTimeout(() => {
    clearInterval(interval);
    overlay.style.display = "none";

    // Generate order ID
    const orderId = "VLT" + Date.now().toString().slice(-8).toUpperCase();
    $("order-id-val").textContent = orderId;

    // Hide main checkout UI, show success
    $("checkout-modal").querySelector(".co-steps").style.display = "none";
    $("checkout-modal").querySelector(".co-body").style.display = "none";
    $("order-success").style.display = "flex";
    $("checkout-modal").scrollTo({ top: 0, behavior: "smooth" });

    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
  }, 3200);
}

// ===== TOAST =====
function showToast(message) {
  const container = $("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

// ===== NEWSLETTER =====
$("newsletter-btn").addEventListener("click", () => {
  const email = $("newsletter-email").value.trim();
  if (!email || !email.includes("@")) {
    showToast("Please enter a valid email.");
    return;
  }
  $("newsletter-email").value = "";
  showToast("✅ You're on the VΛLT insider list!");
});

// ===== CONTACT FORM =====
$("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("✅ Message sent! We'll get back to you soon.");
  e.target.reset();
});

// ===== SMOOTH SCROLL FOR NAV =====
$$("a[href^='#']").forEach(link => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ===== INIT =====
function init() {
  renderProducts();
  renderTrending();
  renderInsta();
  renderTestimonials();
  renderCartItems();
  updateCartCount();
  // Initial reveal
  setTimeout(checkRevealElements, 2200);
  // Initial counter
  setTimeout(() => {
    if (!countersAnimated) {
      countersAnimated = true;
      animateCounters();
    }
  }, 2800);
}

init();
