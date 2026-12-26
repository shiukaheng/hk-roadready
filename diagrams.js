window.HK_DIAGRAMS = {
  'road-priority': `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Give way from a minor road to a vehicle on the major road" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <rect y="35" width="360" height="105" fill="#66716b"/>
      <path d="M128 220V112H232V220Z" fill="#66716b"/>
      <path d="M0 87H125M235 87H360" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="14 10"/>
      <path d="M136 145H224" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="11 7"/>
      <path d="M169 158L180 169L191 158Z" fill="none" stroke="#ffffff" stroke-width="3"/>
      <text x="16" y="24" font-size="12" fill="#26332d">MAJOR ROAD</text>
      <text x="180" y="132" font-size="12" fill="#ffffff" text-anchor="middle">GIVE WAY</text>
      <text x="246" y="204" font-size="12" fill="#26332d">MINOR ROAD</text>
      <g transform="translate(0 38)">
        <rect x="215" y="57" width="62" height="36" rx="9" fill="#176b45"/>
        <path d="M230 60H257L267 70H222Z" fill="#f1f4ef" opacity=".85"/>
        <circle cx="229" cy="93" r="5" fill="#26332d"/>
        <circle cx="264" cy="93" r="5" fill="#26332d"/>
      </g>
      <path d="M286 113H340M328 103L340 113L328 123" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g>
        <rect x="149" y="174" width="40" height="40" rx="9" fill="#f4c951"/>
        <path d="M155 181H183L180 193H158Z" fill="#f1f4ef"/>
        <path d="M153 207H185" stroke="#c73b32" stroke-width="4"/>
      </g>
    </svg>`,

  signs: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Common prohibitory mandatory warning guide Stop and Give Way signs" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <circle cx="48" cy="57" r="29" fill="#ffffff" stroke="#c73b32" stroke-width="6"/>
      <text x="48" y="66" font-size="25" fill="#26332d" text-anchor="middle">50</text>
      <text x="48" y="103" font-size="11" fill="#26332d" text-anchor="middle">PROHIBITORY</text>
      <text x="48" y="117" font-size="11" fill="#26332d" text-anchor="middle">Speed limit</text>
      <circle cx="124" cy="57" r="29" fill="#27689b"/>
      <path d="M124 73V41M112 53L124 41L136 53" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="124" y="103" font-size="11" fill="#26332d" text-anchor="middle">MANDATORY</text>
      <text x="124" y="117" font-size="11" fill="#26332d" text-anchor="middle">Ahead only</text>
      <path d="M196 26L165 86H227Z" fill="#ffffff" stroke="#c73b32" stroke-width="5" stroke-linejoin="round"/>
      <path d="M190 74C211 65 181 55 204 42" fill="none" stroke="#26332d" stroke-width="4" stroke-linecap="round"/>
      <text x="196" y="103" font-size="11" fill="#26332d" text-anchor="middle">WARNING</text>
      <text x="196" y="117" font-size="11" fill="#26332d" text-anchor="middle">Bend ahead</text>
      <rect x="250" y="35" width="88" height="46" rx="3" fill="#27689b"/>
      <text x="294" y="54" font-size="12" fill="#ffffff" text-anchor="middle">TOWN</text>
      <path d="M272 67H316M306 59L316 67L306 75" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="294" y="103" font-size="11" fill="#26332d" text-anchor="middle">GUIDE</text>
      <text x="294" y="117" font-size="11" fill="#26332d" text-anchor="middle">Direction</text>
      <path d="M69 132H101L113 144V166L101 178H69L57 166V144Z" fill="#c73b32"/>
      <text x="85" y="160" font-size="13" fill="#ffffff" text-anchor="middle">STOP</text>
      <text x="85" y="202" font-size="11" fill="#26332d" text-anchor="middle">Stop completely</text>
      <path d="M194 133H256L225 181Z" fill="#ffffff" stroke="#c73b32" stroke-width="5" stroke-linejoin="round"/>
      <text x="225" y="202" font-size="11" fill="#26332d" text-anchor="middle">GIVE WAY</text>
    </svg>`,

  markings: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Double white lines with nearest solid or broken and double yellow no-stopping lines" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="65" y="18" font-size="11" fill="#26332d" text-anchor="middle">NEAREST SOLID</text>
      <rect x="15" y="28" width="100" height="145" fill="#66716b"/>
      <path d="M67 32V169" stroke="#ffffff" stroke-width="4"/>
      <path d="M77 32V169" stroke="#ffffff" stroke-width="4" stroke-dasharray="13 9"/>
      <rect x="28" y="91" width="28" height="48" rx="7" fill="#f4c951"/>
      <path d="M42 84V47M34 57L42 47L50 57" fill="none" stroke="#176b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="65" y="189" font-size="11" fill="#c73b32" text-anchor="middle">Do not cross</text>
      <text x="65" y="204" font-size="11" fill="#26332d" text-anchor="middle">to overtake</text>
      <text x="180" y="18" font-size="11" fill="#26332d" text-anchor="middle">NEAREST BROKEN</text>
      <rect x="130" y="28" width="100" height="145" fill="#66716b"/>
      <path d="M182 32V169" stroke="#ffffff" stroke-width="4" stroke-dasharray="13 9"/>
      <path d="M192 32V169" stroke="#ffffff" stroke-width="4"/>
      <rect x="141" y="105" width="27" height="43" rx="7" fill="#176b45"/>
      <path d="M153 97C158 75 182 77 207 55M196 55H207V66" fill="none" stroke="#176b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="180" y="189" font-size="11" fill="#176b45" text-anchor="middle">Cross only</text>
      <text x="180" y="204" font-size="11" fill="#26332d" text-anchor="middle">if safe</text>
      <text x="295" y="18" font-size="11" fill="#26332d" text-anchor="middle">DOUBLE YELLOW</text>
      <rect x="245" y="28" width="100" height="145" fill="#66716b"/>
      <path d="M254 30V171M264 30V171" stroke="#f4c951" stroke-width="4"/>
      <rect x="282" y="69" width="38" height="59" rx="8" fill="#f1f4ef" opacity=".75"/>
      <circle cx="301" cy="99" r="28" fill="none" stroke="#c73b32" stroke-width="5"/>
      <path d="M282 80L320 118" stroke="#c73b32" stroke-width="5" stroke-linecap="round"/>
      <text x="295" y="189" font-size="11" fill="#c73b32" text-anchor="middle">NO STOPPING</text>
      <text x="295" y="204" font-size="11" fill="#26332d" text-anchor="middle">at any time</text>
    </svg>`,

  signals: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Traffic signals showing red red and amber amber and green with driver actions" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <g>
        <rect x="24" y="20" width="42" height="108" rx="10" fill="#26332d"/>
        <circle cx="45" cy="43" r="11" fill="#c73b32"/>
        <circle cx="45" cy="74" r="11" fill="#66716b"/>
        <circle cx="45" cy="105" r="11" fill="#66716b"/>
        <text x="45" y="151" font-size="12" fill="#c73b32" text-anchor="middle">RED</text>
        <text x="45" y="168" font-size="11" fill="#26332d" text-anchor="middle">STOP</text>
      </g>
      <g>
        <rect x="114" y="20" width="42" height="108" rx="10" fill="#26332d"/>
        <circle cx="135" cy="43" r="11" fill="#c73b32"/>
        <circle cx="135" cy="74" r="11" fill="#f4c951"/>
        <circle cx="135" cy="105" r="11" fill="#66716b"/>
        <text x="135" y="151" font-size="12" fill="#c73b32" text-anchor="middle">RED + AMBER</text>
        <text x="135" y="168" font-size="11" fill="#26332d" text-anchor="middle">STAY STOPPED</text>
      </g>
      <g>
        <rect x="204" y="20" width="42" height="108" rx="10" fill="#26332d"/>
        <circle cx="225" cy="43" r="11" fill="#66716b"/>
        <circle cx="225" cy="74" r="11" fill="#f4c951"/>
        <circle cx="225" cy="105" r="11" fill="#66716b"/>
        <text x="225" y="151" font-size="12" fill="#26332d" text-anchor="middle">AMBER</text>
        <text x="225" y="168" font-size="11" fill="#26332d" text-anchor="middle">STOP unless</text>
        <text x="225" y="183" font-size="11" fill="#26332d" text-anchor="middle">too close</text>
      </g>
      <g>
        <rect x="294" y="20" width="42" height="108" rx="10" fill="#26332d"/>
        <circle cx="315" cy="43" r="11" fill="#66716b"/>
        <circle cx="315" cy="74" r="11" fill="#66716b"/>
        <circle cx="315" cy="105" r="11" fill="#176b45"/>
        <text x="315" y="151" font-size="12" fill="#176b45" text-anchor="middle">GREEN</text>
        <text x="315" y="168" font-size="11" fill="#26332d" text-anchor="middle">GO if clear</text>
      </g>
      <path d="M30 202H330" stroke="#66716b" stroke-width="2" opacity=".35"/>
      <text x="180" y="211" font-size="11" fill="#26332d" text-anchor="middle">Obey the signal facing your direction</text>
    </svg>`,

  controls: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Labelled steering wheel pedals gear selector handbrake and dashboard" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="180" y="18" font-size="12" fill="#26332d" text-anchor="middle">DASHBOARD</text>
      <rect x="18" y="25" width="324" height="55" rx="11" fill="#66716b"/>
      <circle cx="78" cy="51" r="16" fill="#f1f4ef" stroke="#26332d" stroke-width="3"/>
      <path d="M78 51L87 42" stroke="#c73b32" stroke-width="3" stroke-linecap="round"/>
      <circle cx="180" cy="51" r="12" fill="#f1f4ef"/>
      <path d="M174 52L179 57L188 44" fill="none" stroke="#176b45" stroke-width="3" stroke-linecap="round"/>
      <rect x="263" y="39" width="50" height="24" rx="4" fill="#f1f4ef"/>
      <path d="M271 55L280 47L288 53L303 43" fill="none" stroke="#176b45" stroke-width="3"/>
      <path d="M78 77V88" stroke="#26332d" stroke-width="7"/>
      <circle cx="78" cy="113" r="30" fill="none" stroke="#26332d" stroke-width="6"/>
      <circle cx="78" cy="113" r="7" fill="#66716b"/>
      <path d="M78 106V88M72 116L53 125M84 116L103 125" stroke="#26332d" stroke-width="5" stroke-linecap="round"/>
      <text x="78" y="153" font-size="11" fill="#26332d" text-anchor="middle">STEERING WHEEL</text>
      <path d="M44 158V172M81 158V172M118 158V172" stroke="#66716b" stroke-width="4"/>
      <rect x="32" y="171" width="24" height="27" rx="4" fill="#66716b"/>
      <rect x="69" y="171" width="24" height="27" rx="4" fill="#66716b"/>
      <rect x="106" y="171" width="24" height="27" rx="4" fill="#f4c951"/>
      <text x="44" y="213" font-size="11" fill="#26332d" text-anchor="middle">CLUTCH</text>
      <text x="81" y="213" font-size="11" fill="#26332d" text-anchor="middle">BRAKE</text>
      <text x="118" y="213" font-size="11" fill="#26332d" text-anchor="middle">GAS</text>
      <path d="M190 103H230M190 151H230M190 103V151M230 103V151M210 103V151" fill="none" stroke="#66716b" stroke-width="3"/>
      <path d="M210 127L224 110" stroke="#26332d" stroke-width="6" stroke-linecap="round"/>
      <circle cx="226" cy="107" r="10" fill="#176b45"/>
      <text x="210" y="177" font-size="11" fill="#26332d" text-anchor="middle">GEAR</text>
      <text x="210" y="192" font-size="11" fill="#26332d" text-anchor="middle">SELECTOR</text>
      <rect x="278" y="161" width="48" height="14" rx="6" fill="#66716b"/>
      <path d="M302 162L289 108" stroke="#26332d" stroke-width="8" stroke-linecap="round"/>
      <circle cx="288" cy="103" r="8" fill="#f4c951"/>
      <text x="300" y="195" font-size="11" fill="#26332d" text-anchor="middle">HANDBRAKE</text>
    </svg>`,

  mirrors: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Top-down car showing mirror views blind spots and shoulder checks" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="180" y="20" font-size="14" fill="#26332d" text-anchor="middle">MIRRORS + SHOULDER CHECK</text>
      <path d="M141 84L27 116L44 184L142 111Z" fill="#f4c951" opacity=".3" stroke="#f4c951" stroke-width="2"/>
      <path d="M219 84L333 116L316 184L218 111Z" fill="#f4c951" opacity=".3" stroke="#f4c951" stroke-width="2"/>
      <path d="M139 112L75 128L88 169L140 145Z" fill="#c73b32" opacity=".3"/>
      <path d="M221 112L285 128L272 169L220 145Z" fill="#c73b32" opacity=".3"/>
      <text x="22" y="63" font-size="11" fill="#c73b32">BLIND SPOT</text>
      <path d="M74 67L91 125" stroke="#c73b32" stroke-width="2"/>
      <text x="338" y="63" font-size="11" fill="#c73b32" text-anchor="end">BLIND SPOT</text>
      <path d="M286 67L269 125" stroke="#c73b32" stroke-width="2"/>
      <rect x="140" y="40" width="80" height="137" rx="21" fill="#66716b" stroke="#26332d" stroke-width="2"/>
      <path d="M151 62Q180 51 209 62L205 91H155Z" fill="#f1f4ef" opacity=".85"/>
      <path d="M154 130H206L202 156Q180 165 158 156Z" fill="#f1f4ef" opacity=".7"/>
      <rect x="131" y="81" width="12" height="24" rx="4" fill="#f4c951"/>
      <rect x="217" y="81" width="12" height="24" rx="4" fill="#f4c951"/>
      <circle cx="180" cy="108" r="10" fill="#f4c951"/>
      <path d="M172 111C148 107 126 117 119 139M126 131L119 139L130 142" fill="none" stroke="#176b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M188 111C212 107 234 117 241 139M230 142L241 139L234 131" fill="none" stroke="#176b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="43" y="201" font-size="11" fill="#26332d" text-anchor="middle">MIRROR VIEW</text>
      <text x="317" y="201" font-size="11" fill="#26332d" text-anchor="middle">MIRROR VIEW</text>
      <text x="180" y="213" font-size="11" fill="#176b45" text-anchor="middle">Check before changing direction</text>
    </svg>`,

  'hill-start': `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Controlled uphill start using handbrake first gear and clutch control without rollback" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="18" y="23" font-size="14" fill="#26332d">HILL START</text>
      <text x="341" y="23" font-size="12" fill="#176b45" text-anchor="end">UPHILL</text>
      <path d="M-20 172L380 45" stroke="#66716b" stroke-width="54"/>
      <path d="M-20 172L380 45" stroke="#ffffff" stroke-width="2" stroke-dasharray="15 12"/>
      <g transform="translate(174 99) rotate(-18)">
        <path d="M-58 8L-50-14L-22-20L-2-37H28L48-17L58-10V15H-58Z" fill="#176b45" stroke="#26332d" stroke-width="2"/>
        <path d="M-15-19L1-32H12V-18ZM18-32H27L41-18H18Z" fill="#f1f4ef"/>
        <circle cx="-35" cy="17" r="12" fill="#26332d"/>
        <circle cx="36" cy="17" r="12" fill="#26332d"/>
        <circle cx="-35" cy="17" r="5" fill="#f1f4ef"/>
        <circle cx="36" cy="17" r="5" fill="#f1f4ef"/>
        <circle cx="55" cy="-4" r="4" fill="#f4c951"/>
      </g>
      <text x="18" y="116" font-size="12" fill="#c73b32">ROLLBACK</text>
      <text x="18" y="131" font-size="11" fill="#c73b32">RISK</text>
      <path d="M133 139L73 162M83 151L73 162L88 164" fill="none" stroke="#c73b32" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g>
        <rect x="8" y="174" width="108" height="38" rx="5" fill="#ffffff" stroke="#f4c951" stroke-width="2"/>
        <text x="62" y="189" font-size="11" fill="#26332d" text-anchor="middle">1 HANDBRAKE</text>
        <text x="62" y="204" font-size="11" fill="#26332d" text-anchor="middle">ON</text>
        <rect x="126" y="174" width="108" height="38" rx="5" fill="#ffffff" stroke="#f4c951" stroke-width="2"/>
        <text x="180" y="189" font-size="11" fill="#26332d" text-anchor="middle">2 GEAR 1 + BITE</text>
        <text x="180" y="204" font-size="11" fill="#26332d" text-anchor="middle">CLUTCH CONTROL</text>
        <rect x="244" y="174" width="108" height="38" rx="5" fill="#ffffff" stroke="#176b45" stroke-width="2"/>
        <text x="298" y="189" font-size="11" fill="#176b45" text-anchor="middle">3 RELEASE</text>
        <text x="298" y="204" font-size="11" fill="#176b45" text-anchor="middle">AND MOVE OFF</text>
      </g>
    </svg>`,

  'parking-parallel': `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Reverse parallel parking into a bay beside the kerb" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <rect y="34" width="360" height="186" fill="#66716b"/>
      <path d="M0 34H360" stroke="#ffffff" stroke-width="4"/>
      <text x="16" y="22" font-size="12" fill="#26332d">KERB</text>
      <path d="M96 41V106H216V41" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 6"/>
      <g fill="#f1f4ef" opacity=".72" stroke="#26332d" stroke-width="2">
        <rect x="15" y="50" width="70" height="37" rx="9"/>
        <rect x="227" y="50" width="70" height="37" rx="9"/>
      </g>
      <path d="M26 56H73L66 70H32ZM238 56H285L278 70H244Z" fill="#66716b"/>
      <rect x="112" y="51" width="89" height="39" rx="9" fill="#176b45"/>
      <path d="M130 55H181L173 70H137Z" fill="#f1f4ef" opacity=".85"/>
      <circle cx="131" cy="90" r="5" fill="#26332d"/>
      <circle cx="181" cy="90" r="5" fill="#26332d"/>
      <text x="156" y="120" font-size="11" fill="#ffffff" text-anchor="middle">BAY</text>
      <rect x="231" y="132" width="80" height="37" rx="9" fill="#f4c951"/>
      <path d="M247 136H293L286 150H253Z" fill="#f1f4ef"/>
      <path d="M272 126C272 105 240 111 216 94C207 88 202 82 194 78M207 74L194 78L201 90" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="276" y="190" font-size="12" fill="#ffffff" text-anchor="middle">REVERSE</text>
      <text x="276" y="206" font-size="11" fill="#ffffff" text-anchor="middle">slowly + observe</text>
      <path d="M15 188H191" stroke="#ffffff" stroke-width="3" stroke-dasharray="15 11"/>
    </svg>`,

  'parking-angle': `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Reversing along a curved path into an angled parking bay" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <rect y="26" width="360" height="194" fill="#66716b"/>
      <path d="M0 26H360" stroke="#ffffff" stroke-width="4"/>
      <text x="15" y="18" font-size="12" fill="#26332d">KERB</text>
      <path d="M25 31L85 112M85 31L145 112M145 31L205 112M205 31L265 112M265 31L325 112" fill="none" stroke="#ffffff" stroke-width="3"/>
      <path d="M85 112H325" stroke="#ffffff" stroke-width="3" stroke-dasharray="11 7"/>
      <path d="M147 33L204 109M207 33L264 109" stroke="#f4c951" stroke-width="5"/>
      <g transform="translate(205 70) rotate(-36)">
        <rect x="-17" y="-29" width="34" height="58" rx="8" fill="#176b45"/>
        <path d="M-12-20H12L10-5H-10Z" fill="#f1f4ef"/>
        <path d="M-11 11H11L9 22H-9Z" fill="#f1f4ef" opacity=".75"/>
      </g>
      <rect x="254" y="146" width="72" height="35" rx="8" fill="#f4c951"/>
      <path d="M268 150H310L303 162H273Z" fill="#f1f4ef"/>
      <path d="M290 140C286 121 250 122 229 105L216 93M228 89L216 93L221 105" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="135" y="143" font-size="12" fill="#ffffff" text-anchor="middle">ANGLED BAY</text>
      <text x="245" y="204" font-size="12" fill="#ffffff" text-anchor="middle">REVERSE INTO BAY</text>
    </svg>`,

  'parking-bay': `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Reversing along a curved path into a perpendicular parking bay" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <rect y="26" width="360" height="194" fill="#66716b"/>
      <path d="M0 26H360" stroke="#ffffff" stroke-width="4"/>
      <text x="15" y="18" font-size="12" fill="#26332d">KERB</text>
      <path d="M50 31V112H110V31M110 112H170V31M170 112H230V31M230 112H290V31" fill="none" stroke="#ffffff" stroke-width="3"/>
      <path d="M170 31V112H230V31" fill="none" stroke="#f4c951" stroke-width="5"/>
      <rect x="183" y="42" width="34" height="59" rx="8" fill="#176b45"/>
      <path d="M188 49H212L210 65H190Z" fill="#f1f4ef"/>
      <path d="M189 79H211L209 94H191Z" fill="#f1f4ef" opacity=".75"/>
      <rect x="250" y="146" width="72" height="35" rx="8" fill="#f4c951"/>
      <path d="M264 150H306L299 162H269Z" fill="#f1f4ef"/>
      <path d="M286 140C282 120 239 125 218 109L205 99M217 94L205 99L212 110" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="115" y="144" font-size="12" fill="#ffffff" text-anchor="middle">PERPENDICULAR BAY</text>
      <text x="266" y="202" font-size="12" fill="#ffffff" text-anchor="middle">REVERSE + OBSERVE</text>
    </svg>`,

  reversing: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Reverse from a main road into a side road with observation and never reverse back into the main road" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <rect y="20" width="360" height="90" fill="#66716b"/>
      <path d="M20 110H120V220H20Z" fill="#66716b"/>
      <path d="M0 65H360" stroke="#ffffff" stroke-width="3" stroke-dasharray="14 10"/>
      <path d="M20 115V220M120 115V220" stroke="#ffffff" stroke-width="2"/>
      <text x="356" y="15" font-size="11" fill="#26332d" text-anchor="end">MAIN ROAD</text>
      <rect x="210" y="43" width="64" height="36" rx="9" fill="#f4c951"/>
      <path d="M221 47H258L251 60H226Z" fill="#f1f4ef"/>
      <rect x="52" y="151" width="36" height="59" rx="8" fill="#176b45" opacity=".85"/>
      <path d="M57 158H83L81 174H59Z" fill="#f1f4ef"/>
      <path d="M213 82C169 84 124 75 94 103C78 118 72 133 70 149M60 137L70 149L81 138" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="116" cy="106" r="38" fill="#f4c951" opacity=".13" stroke="#f4c951" stroke-width="3" stroke-dasharray="5 5"/>
      <path d="M118 107L153 119L137 145Z" fill="#f4c951" opacity=".35"/>
      <text x="137" y="127" font-size="11" fill="#26332d">ALL-ROUND</text>
      <text x="137" y="142" font-size="11" fill="#26332d">OBSERVATION</text>
      <text x="31" y="127" font-size="11" fill="#ffffff">SIDE</text>
      <text x="31" y="141" font-size="11" fill="#ffffff">ROAD</text>
      <circle cx="187" cy="169" r="24" fill="#ffffff" stroke="#c73b32" stroke-width="5"/>
      <path d="M187 181V155M178 164L187 155L196 164" fill="none" stroke="#66716b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M171 153L203 185" stroke="#c73b32" stroke-width="5" stroke-linecap="round"/>
      <text x="222" y="157" font-size="11" fill="#c73b32">DO NOT REVERSE</text>
      <text x="222" y="173" font-size="11" fill="#26332d">SIDE ROAD TO</text>
      <text x="222" y="189" font-size="11" fill="#26332d">MAIN ROAD</text>
    </svg>`,

  turning: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Correct left and right turn paths with a right turn yielding to oncoming traffic" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <path d="M135 0H225V220H135Z" fill="#66716b"/>
      <path d="M0 65H360V160H0Z" fill="#66716b"/>
      <path d="M180 0V65M180 160V220M0 112H135M225 112H360" stroke="#ffffff" stroke-width="3" stroke-dasharray="13 9"/>
      <rect x="192" y="15" width="33" height="45" rx="8" fill="#f4c951"/>
      <path d="M197 42H220L218 54H199Z" fill="#f1f4ef"/>
      <path d="M208 62V101M200 91L208 101L216 91" fill="none" stroke="#f4c951" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="143" y="180" width="32" height="36" rx="8" fill="#176b45"/>
      <rect x="194" y="180" width="32" height="36" rx="8" fill="#176b45"/>
      <path d="M159 178V151C159 135 147 126 125 126H55M67 117L55 126L67 135" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M210 178V139C210 113 225 94 248 94H310M298 85L310 94L298 103" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="210" cy="128" r="8" fill="#f4c951" stroke="#ffffff" stroke-width="2"/>
      <text x="237" y="34" font-size="12" fill="#26332d">RIGHT TURN:</text>
      <text x="237" y="50" font-size="11" fill="#26332d">yield to oncoming</text>
      <path d="M253 55L220 79" stroke="#f4c951" stroke-width="2"/>
      <text x="43" y="150" font-size="11" fill="#ffffff">LEFT</text>
      <text x="287" y="126" font-size="11" fill="#ffffff">RIGHT</text>
    </svg>`,

  roundabout: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Clockwise left-hand roundabout giving way to immediate-right traffic and signalling left to exit" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <path d="M145 0H215V42H145ZM145 174H215V220H145Z" fill="#66716b"/>
      <path d="M0 70H109V150H0ZM251 70H360V150H251Z" fill="#66716b"/>
      <circle cx="180" cy="110" r="78" fill="#66716b"/>
      <circle cx="180" cy="110" r="57" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 8"/>
      <circle cx="180" cy="110" r="37" fill="#f1f4ef" stroke="#ffffff" stroke-width="3"/>
      <text x="180" y="106" font-size="12" fill="#26332d" text-anchor="middle">CLOCKWISE</text>
      <text x="180" y="122" font-size="11" fill="#26332d" text-anchor="middle">LEFT-HAND</text>
      <path d="M153 57Q180 45 207 58M196 51L207 58L199 68" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M242 83Q254 110 241 137M233 127L241 137L249 127" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M146 177H214" stroke="#ffffff" stroke-width="4" stroke-dasharray="9 6"/>
      <rect x="151" y="188" width="32" height="29" rx="7" fill="#f4c951"/>
      <path d="M167 187V176C167 158 151 150 133 139C111 125 91 112 59 112M71 103L59 112L71 121" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="272" y="87" width="34" height="52" rx="8" fill="#f4c951"/>
      <path d="M277 117H301L298 132H280Z" fill="#f1f4ef"/>
      <text x="270" y="165" font-size="12" fill="#c73b32" text-anchor="middle">GIVE WAY TO</text>
      <text x="270" y="181" font-size="11" fill="#26332d" text-anchor="middle">IMMEDIATE RIGHT</text>
      <text x="52" y="168" font-size="12" fill="#176b45" text-anchor="middle">LEFT SIGNAL</text>
      <text x="52" y="184" font-size="11" fill="#26332d" text-anchor="middle">before exit</text>
      <path d="M91 154L108 132" stroke="#176b45" stroke-width="2"/>
    </svg>`,

  junction: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Stop and Give Way lines plus a box junction entered only with a clear exit" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="85" y="19" font-size="12" fill="#26332d" text-anchor="middle">STOP / GIVE WAY</text>
      <path d="M0 32H170V102H0Z" fill="#66716b"/>
      <path d="M50 102H120V181H50Z" fill="#66716b"/>
      <path d="M0 67H170" stroke="#ffffff" stroke-width="3" stroke-dasharray="12 8"/>
      <path d="M54 119H116" stroke="#ffffff" stroke-width="5"/>
      <path d="M54 141H116" stroke="#ffffff" stroke-width="4" stroke-dasharray="9 6"/>
      <rect x="68" y="151" width="34" height="28" rx="7" fill="#f4c951"/>
      <text x="85" y="199" font-size="11" fill="#26332d" text-anchor="middle">STOP: solid line</text>
      <text x="85" y="214" font-size="11" fill="#26332d" text-anchor="middle">GIVE WAY: broken</text>
      <text x="265" y="19" font-size="12" fill="#26332d" text-anchor="middle">BOX JUNCTION</text>
      <path d="M245 28H315V181H245Z" fill="#66716b"/>
      <path d="M180 62H360V137H180Z" fill="#66716b"/>
      <rect x="245" y="62" width="70" height="75" fill="#f4c951" opacity=".22" stroke="#f4c951" stroke-width="3"/>
      <path d="M245 62L315 137M315 62L245 137M245 87L290 137M270 62L315 107M315 87L270 137M290 62L245 107" stroke="#f4c951" stroke-width="2"/>
      <rect x="263" y="148" width="34" height="31" rx="7" fill="#176b45"/>
      <path d="M280 145V37M271 48L280 37L289 48" fill="none" stroke="#176b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="265" y="200" font-size="11" fill="#26332d" text-anchor="middle">Enter only if your</text>
      <text x="265" y="214" font-size="11" fill="#176b45" text-anchor="middle">exit is clear</text>
    </svg>`,

  crossing: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="A stopped car yielding to a pedestrian on a zebra crossing" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="180" y="20" font-size="14" fill="#26332d" text-anchor="middle">ZEBRA CROSSING</text>
      <rect x="75" y="30" width="210" height="190" fill="#66716b"/>
      <path d="M75 30V220M285 30V220" stroke="#ffffff" stroke-width="2"/>
      <g fill="#ffffff">
        <rect x="89" y="80" width="17" height="44"/>
        <rect x="117" y="80" width="17" height="44"/>
        <rect x="145" y="80" width="17" height="44"/>
        <rect x="173" y="80" width="17" height="44"/>
        <rect x="201" y="80" width="17" height="44"/>
        <rect x="229" y="80" width="17" height="44"/>
        <rect x="257" y="80" width="17" height="44"/>
      </g>
      <path d="M82 140H278" stroke="#ffffff" stroke-width="5"/>
      <path d="M103 102H246M234 94L246 102L234 110" fill="none" stroke="#176b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="183" cy="87" r="7" fill="#f4c951"/>
      <path d="M183 96V111M183 100L172 105M183 100L194 104M183 111L175 121M183 111L192 121" stroke="#176b45" stroke-width="4" stroke-linecap="round"/>
      <rect x="145" y="151" width="70" height="51" rx="12" fill="#f4c951"/>
      <path d="M155 158H205L200 175H160Z" fill="#f1f4ef"/>
      <path d="M154 194H165M195 194H206" stroke="#c73b32" stroke-width="5" stroke-linecap="round"/>
      <path d="M68 77V128M292 77V128" stroke="#26332d" stroke-width="3"/>
      <circle cx="68" cy="73" r="7" fill="#f4c951"/>
      <circle cx="292" cy="73" r="7" fill="#f4c951"/>
      <text x="322" y="93" font-size="11" fill="#26332d" text-anchor="middle">PEDESTRIAN</text>
      <text x="180" y="215" font-size="12" fill="#ffffff" text-anchor="middle">STOP / YIELD</text>
    </svg>`,

  'vulnerable-road-users': `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Safe space for cyclists yielding to pedestrians and keeping out of tram-only lanes" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="75" y="20" font-size="12" fill="#26332d" text-anchor="middle">CYCLIST</text>
      <text x="192" y="20" font-size="12" fill="#26332d" text-anchor="middle">PEDESTRIAN</text>
      <text x="300" y="20" font-size="12" fill="#26332d" text-anchor="middle">TRAM</text>
      <rect y="34" width="360" height="141" fill="#66716b"/>
      <rect x="150" y="34" width="90" height="141" fill="#f1f4ef"/>
      <path d="M245 34V175" stroke="#f4c951" stroke-width="3" stroke-dasharray="10 7"/>
      <path d="M278 34V175M326 34V175" stroke="#ffffff" stroke-width="3"/>
      <rect x="14" y="78" width="45" height="69" rx="10" fill="#f1f4ef"/>
      <path d="M21 88H52L49 108H24Z" fill="#66716b"/>
      <circle cx="93" cy="119" r="16" fill="none" stroke="#176b45" stroke-width="3"/>
      <circle cx="129" cy="119" r="16" fill="none" stroke="#176b45" stroke-width="3"/>
      <path d="M93 119L105 94L116 119H93L108 103H129M105 94H97M116 119L123 91M118 91H128" fill="none" stroke="#176b45" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="108" cy="79" r="7" fill="#f4c951"/>
      <path d="M107 87L103 99L117 103" stroke="#176b45" stroke-width="4" stroke-linecap="round"/>
      <path d="M64 153H77M64 148V158M77 148V158" stroke="#f4c951" stroke-width="3"/>
      <text x="75" y="169" font-size="11" fill="#ffffff" text-anchor="middle">SAFE SPACE</text>
      <circle cx="194" cy="67" r="10" fill="#f4c951"/>
      <path d="M194 80V116M194 88L176 101M194 88L212 101M194 116L179 145M194 116L209 145" stroke="#176b45" stroke-width="6" stroke-linecap="round"/>
      <path d="M161 153H225" stroke="#66716b" stroke-width="3" stroke-dasharray="7 5"/>
      <rect x="283" y="47" width="39" height="91" rx="7" fill="#f4c951" stroke="#26332d" stroke-width="2"/>
      <rect x="288" y="56" width="29" height="31" fill="#f1f4ef"/>
      <path d="M288 99H317M291 138L285 151M314 138L320 151" stroke="#26332d" stroke-width="3"/>
      <circle cx="291" cy="105" r="4" fill="#ffffff"/>
      <circle cx="314" cy="105" r="4" fill="#ffffff"/>
      <circle cx="301" cy="151" r="15" fill="#ffffff" stroke="#c73b32" stroke-width="4"/>
      <path d="M291 141L311 161" stroke="#c73b32" stroke-width="4"/>
      <text x="75" y="194" font-size="11" fill="#176b45" text-anchor="middle">LEAVE SAFE SPACE</text>
      <text x="193" y="194" font-size="11" fill="#176b45" text-anchor="middle">SLOW + YIELD</text>
      <text x="301" y="190" font-size="11" fill="#c73b32" text-anchor="middle">KEEP OUT OF</text>
      <text x="301" y="205" font-size="11" fill="#26332d" text-anchor="middle">TRAM-ONLY LANE</text>
    </svg>`,

  night: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Dipped headlamp beams and stopping within the visible distance at night" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="18" y="23" font-size="14" fill="#26332d">DIPPED HEADLAMPS</text>
      <rect y="42" width="360" height="130" fill="#66716b"/>
      <path d="M0 105H360" stroke="#ffffff" stroke-width="2" stroke-dasharray="15 12" opacity=".65"/>
      <path d="M94 94L315 117V139L94 103Z" fill="#f4c951" opacity=".27"/>
      <path d="M94 104L315 137V160L94 112Z" fill="#f4c951" opacity=".35"/>
      <path d="M95 95L315 118M95 111L315 159" stroke="#f4c951" stroke-width="2"/>
      <path d="M21 100L29 78H70L88 91H98V119H18V108Z" fill="#176b45" stroke="#26332d" stroke-width="2"/>
      <path d="M37 82H65L78 93H31Z" fill="#f1f4ef"/>
      <circle cx="38" cy="120" r="11" fill="#26332d"/>
      <circle cx="79" cy="120" r="11" fill="#26332d"/>
      <circle cx="96" cy="101" r="5" fill="#f4c951"/>
      <rect x="267" y="120" width="22" height="37" rx="3" fill="#c73b32"/>
      <text x="278" y="114" font-size="11" fill="#ffffff" text-anchor="middle">HAZARD</text>
      <path d="M230 110V162" stroke="#176b45" stroke-width="4"/>
      <text x="230" y="98" font-size="11" fill="#ffffff" text-anchor="middle">STOP HERE</text>
      <path d="M100 183H230M100 177V189M230 177V189" stroke="#176b45" stroke-width="3"/>
      <text x="165" y="173" font-size="11" fill="#176b45" text-anchor="middle">VISIBLE DISTANCE</text>
      <text x="180" y="207" font-size="12" fill="#26332d" text-anchor="middle">STOP WITHIN THE ROAD YOU CAN SEE</text>
    </svg>`,

  'rain-fog': `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Wet foggy road with doubled braking distance and a four-second following gap" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="180" y="20" font-size="14" fill="#26332d" text-anchor="middle">RAIN / FOG: SLOW DOWN</text>
      <rect y="35" width="360" height="119" fill="#66716b"/>
      <g stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".65">
        <path d="M30 39L23 53M72 36L65 50M126 40L119 54M204 36L197 50M277 40L270 54M334 36L327 50"/>
        <path d="M15 64C61 52 91 73 137 61S226 71 271 59S330 64 352 58"/>
        <path d="M8 94C54 82 96 103 141 91S229 101 276 89S330 96 355 87"/>
      </g>
      <path d="M126 45H214M148 110H224M16 143H97M266 42H337" stroke="#ffffff" stroke-width="3" opacity=".3" stroke-linecap="round"/>
      <rect x="44" y="64" width="64" height="38" rx="9" fill="#f4c951"/>
      <path d="M58 68H91L100 80H53Z" fill="#f1f4ef"/>
      <circle cx="57" cy="102" r="5" fill="#26332d"/>
      <circle cx="94" cy="102" r="5" fill="#26332d"/>
      <rect x="247" y="64" width="64" height="38" rx="9" fill="#f1f4ef" stroke="#26332d" stroke-width="2"/>
      <path d="M261 68H294L303 80H256Z" fill="#66716b"/>
      <path d="M117 125H237M117 118V132M237 118V132" stroke="#176b45" stroke-width="4"/>
      <text x="177" y="146" font-size="12" fill="#ffffff" text-anchor="middle">4-SECOND GAP</text>
      <path d="M25 171H95M25 165V177M95 165V177" stroke="#66716b" stroke-width="3"/>
      <text x="105" y="176" font-size="11" fill="#26332d">Normal braking</text>
      <path d="M25 200H165M25 194V206M165 194V206" stroke="#c73b32" stroke-width="3"/>
      <text x="175" y="205" font-size="11" fill="#c73b32">Wet: 2× braking distance</text>
    </svg>`,

  speed: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="A 50 kilometre per hour speed limit sign and a two-second following gap" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <path d="M75 123V177" stroke="#66716b" stroke-width="7"/>
      <circle cx="75" cy="78" r="49" fill="#ffffff" stroke="#c73b32" stroke-width="7"/>
      <text x="75" y="91" font-size="39" fill="#26332d" text-anchor="middle">50</text>
      <text x="75" y="150" font-size="13" fill="#26332d" text-anchor="middle">50 km/h</text>
      <text x="75" y="169" font-size="11" fill="#26332d" text-anchor="middle">SPEED LIMIT</text>
      <rect x="150" y="35" width="210" height="135" fill="#66716b"/>
      <path d="M158 55H352M158 151H352" stroke="#ffffff" stroke-width="2" opacity=".55"/>
      <rect x="169" y="74" width="50" height="34" rx="8" fill="#f4c951"/>
      <path d="M178 78H207L213 88H174Z" fill="#f1f4ef"/>
      <rect x="286" y="74" width="50" height="34" rx="8" fill="#176b45"/>
      <path d="M295 78H324L330 88H291Z" fill="#f1f4ef"/>
      <path d="M226 125H279M226 118V132M279 118V132" stroke="#f4c951" stroke-width="4"/>
      <text x="252" y="148" font-size="12" fill="#ffffff" text-anchor="middle">2 SECONDS</text>
      <text x="252" y="192" font-size="12" fill="#176b45" text-anchor="middle">Keep a 2-second gap</text>
      <text x="252" y="208" font-size="11" fill="#26332d" text-anchor="middle">from the vehicle ahead</text>
    </svg>`,

  impairment: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="No handheld phone alcohol or drugs and at most two mounted visible devices with screens up to 19 centimetres" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <path d="M120 15V205M240 15V205" stroke="#66716b" stroke-width="1" opacity=".3"/>
      <text x="60" y="24" font-size="12" fill="#c73b32" text-anchor="middle">NO HANDHELD</text>
      <text x="60" y="40" font-size="11" fill="#26332d" text-anchor="middle">PHONE</text>
      <circle cx="60" cy="101" r="45" fill="none" stroke="#c73b32" stroke-width="5"/>
      <g transform="rotate(-18 60 101)">
        <rect x="47" y="70" width="26" height="59" rx="5" fill="#66716b"/>
        <rect x="51" y="77" width="18" height="40" fill="#f1f4ef"/>
        <circle cx="60" cy="123" r="3" fill="#f4c951"/>
      </g>
      <path d="M29 70L91 132" stroke="#c73b32" stroke-width="6" stroke-linecap="round"/>
      <text x="60" y="174" font-size="11" fill="#26332d" text-anchor="middle">Keep both hands</text>
      <text x="60" y="190" font-size="11" fill="#26332d" text-anchor="middle">available to drive</text>
      <text x="180" y="24" font-size="12" fill="#c73b32" text-anchor="middle">NO ALCOHOL</text>
      <text x="180" y="40" font-size="11" fill="#26332d" text-anchor="middle">OR DRUGS</text>
      <circle cx="180" cy="101" r="45" fill="none" stroke="#c73b32" stroke-width="5"/>
      <path d="M157 72H170V82L175 90V126H151V90L157 82Z" fill="#66716b"/>
      <path d="M154 103H172V122H154Z" fill="#f4c951"/>
      <g transform="rotate(-35 197 107)">
        <rect x="184" y="99" width="28" height="15" rx="8" fill="#ffffff" stroke="#66716b" stroke-width="2"/>
        <path d="M198 100V113" stroke="#66716b" stroke-width="2"/>
        <path d="M198 100A7 7 0 0 1 205 107A7 7 0 0 1 198 114Z" fill="#c73b32"/>
      </g>
      <path d="M149 70L211 132" stroke="#c73b32" stroke-width="6" stroke-linecap="round"/>
      <text x="180" y="183" font-size="11" fill="#c73b32" text-anchor="middle">NEVER DRIVE IMPAIRED</text>
      <text x="300" y="24" font-size="12" fill="#176b45" text-anchor="middle">MOUNTED</text>
      <text x="300" y="40" font-size="11" fill="#26332d" text-anchor="middle">DEVICES</text>
      <rect x="259" y="59" width="33" height="41" rx="3" fill="#ffffff" stroke="#66716b" stroke-width="3"/>
      <rect x="308" y="59" width="33" height="41" rx="3" fill="#ffffff" stroke="#66716b" stroke-width="3"/>
      <path d="M275 100V116M324 100V116M264 117H286M313 117H335" stroke="#66716b" stroke-width="4" stroke-linecap="round"/>
      <path d="M285 127L296 137L316 119" fill="none" stroke="#176b45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="300" y="153" font-size="11" fill="#26332d" text-anchor="middle">MAX 2 VISIBLE</text>
      <text x="300" y="171" font-size="11" fill="#26332d" text-anchor="middle">SCREENS ≤ 19 cm</text>
      <text x="300" y="193" font-size="11" fill="#176b45" text-anchor="middle">Securely mounted</text>
      <text x="300" y="208" font-size="11" fill="#26332d" text-anchor="middle">not handheld</text>
    </svg>`,

  seatbelts: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Belted adult and an approved child restraint for a child under eight who is shorter than 1.35 metres" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <text x="100" y="24" font-size="12" fill="#26332d" text-anchor="middle">BELTED ADULT</text>
      <text x="265" y="24" font-size="12" fill="#26332d" text-anchor="middle">CHILD RESTRAINT</text>
      <path d="M43 60Q43 45 58 45H67Q79 45 79 60V139H143V157H58Q43 157 43 142Z" fill="#66716b"/>
      <circle cx="106" cy="60" r="16" fill="#f4c951"/>
      <path d="M88 85Q105 74 122 85L137 136H79Z" fill="#f1f4ef" stroke="#26332d" stroke-width="2"/>
      <path d="M89 82L128 133M80 133H139" fill="none" stroke="#176b45" stroke-width="7" stroke-linecap="round"/>
      <rect x="126" y="123" width="10" height="15" rx="2" fill="#f4c951"/>
      <path d="M55 157V169M133 157V169" stroke="#26332d" stroke-width="5"/>
      <text x="100" y="188" font-size="11" fill="#176b45" text-anchor="middle">Shoulder + lap belt</text>
      <text x="100" y="205" font-size="11" fill="#26332d" text-anchor="middle">Belt low over the hips</text>
      <path d="M218 72Q218 55 234 55H248V137H305V156H232Q218 156 218 142Z" fill="#66716b"/>
      <path d="M234 72Q234 64 244 64H252V137H292" fill="none" stroke="#176b45" stroke-width="5" stroke-linecap="round"/>
      <circle cx="270" cy="89" r="12" fill="#f4c951"/>
      <path d="M254 108Q269 99 283 109L290 137H248Z" fill="#f1f4ef" stroke="#26332d" stroke-width="2"/>
      <path d="M257 106L266 131M280 106L273 131M254 129H287" stroke="#176b45" stroke-width="5" stroke-linecap="round"/>
      <circle cx="270" cy="129" r="5" fill="#f4c951"/>
      <text x="265" y="174" font-size="11" fill="#26332d" text-anchor="middle">UNDER 8 + SHORTER</text>
      <text x="265" y="190" font-size="11" fill="#26332d" text-anchor="middle">THAN 1.35 m</text>
      <text x="265" y="208" font-size="11" fill="#176b45" text-anchor="middle">Approved CRD required</text>
    </svg>`,

  licensing: `
    <svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="Learner L plates instructor supervision TD82 and TD555 documents minimum age 18 and twelve-month licence" font-family="system-ui, sans-serif">
      <rect width="360" height="220" fill="#f1f4ef"/>
      <rect x="22" y="43" width="68" height="68" rx="3" fill="#ffffff" stroke="#66716b" stroke-width="2"/>
      <text x="56" y="98" font-size="49" fill="#c73b32" text-anchor="middle">L</text>
      <text x="56" y="132" font-size="11" fill="#26332d" text-anchor="middle">DISPLAY L PLATES</text>
      <rect x="124" y="56" width="87" height="60" rx="13" fill="#176b45"/>
      <path d="M139 64H196L201 88H134Z" fill="#f1f4ef"/>
      <circle cx="151" cy="79" r="8" fill="#f4c951"/>
      <circle cx="181" cy="79" r="8" fill="#f4c951"/>
      <circle cx="141" cy="106" r="5" fill="#ffffff"/>
      <circle cx="194" cy="106" r="5" fill="#ffffff"/>
      <path d="M133 116V124M202 116V124" stroke="#26332d" stroke-width="6"/>
      <text x="168" y="137" font-size="11" fill="#26332d" text-anchor="middle">INSTRUCTOR</text>
      <text x="168" y="152" font-size="11" fill="#26332d" text-anchor="middle">SUPERVISION</text>
      <path d="M231 39H267L279 51V111H231Z" fill="#ffffff" stroke="#66716b" stroke-width="2"/>
      <path d="M267 39V52H279" fill="none" stroke="#66716b" stroke-width="2"/>
      <text x="255" y="75" font-size="12" fill="#26332d" text-anchor="middle">TD82</text>
      <path d="M240 86H269M240 94H264" stroke="#66716b" stroke-width="2"/>
      <path d="M282 49H318L330 61V121H282Z" fill="#ffffff" stroke="#66716b" stroke-width="2"/>
      <path d="M318 49V62H330" fill="none" stroke="#66716b" stroke-width="2"/>
      <text x="306" y="85" font-size="11" fill="#26332d" text-anchor="middle">TD555</text>
      <path d="M291 96H320M291 104H315" stroke="#66716b" stroke-width="2"/>
      <text x="281" y="143" font-size="11" fill="#26332d" text-anchor="middle">TD82 / TD555</text>
      <text x="281" y="157" font-size="11" fill="#26332d" text-anchor="middle">DOCUMENTS</text>
      <path d="M18 168H342" stroke="#66716b" stroke-width="2" opacity=".35"/>
      <text x="96" y="189" font-size="13" fill="#176b45" text-anchor="middle">18+ TO APPLY</text>
      <text x="96" y="207" font-size="11" fill="#26332d" text-anchor="middle">Minimum age</text>
      <text x="249" y="189" font-size="13" fill="#176b45" text-anchor="middle">12-MONTH</text>
      <text x="249" y="207" font-size="11" fill="#26332d" text-anchor="middle">Learner licence validity</text>
    </svg>`
};
