import React from 'react';

export default function HeroIllustration() {
    return (
        <div className="hero-visual" aria-hidden="true">
            <svg
                className="hero-svg"
                viewBox="0 0 480 420"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <radialGradient id="swGlowMint" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00FFAD" stopOpacity="0.28" />
                        <stop offset="65%" stopColor="#00FFAD" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#00FFAD" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="swGlowBlue" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="swScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1E2D4D" />
                        <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>
                    <linearGradient id="swShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00FFAD" />
                        <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient id="swCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1E293B" stopOpacity="0.96" />
                        <stop offset="100%" stopColor="#0F172A" stopOpacity="0.96" />
                    </linearGradient>
                </defs>

                {/* Ambient soft glows */}
                <circle cx="250" cy="210" r="185" fill="url(#swGlowMint)" />
                <circle cx="355" cy="125" r="110" fill="url(#swGlowBlue)" />

                {/* Protective radar rings */}
                <circle cx="250" cy="210" r="158" stroke="#00FFAD" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="6 8" />
                <circle cx="250" cy="210" r="122" stroke="#38BDF8" strokeOpacity="0.14" strokeWidth="1" />

                {/* Cloud connection arc from phone to laptop shield */}
                <path
                    d="M116 286 C135 230, 175 205, 226 196"
                    stroke="#00FFAD"
                    strokeOpacity="0.55"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                />

                {/* Main Computer / Study Screen */}
                <g className="hero-laptop">
                    {/* Screen frame */}
                    <rect x="115" y="102" width="270" height="184" rx="16" fill="#0B1220" stroke="#334155" strokeWidth="2.5" />
                    <rect x="125" y="112" width="250" height="164" rx="10" fill="url(#swScreenGrad)" />

                    {/* Browser top bar */}
                    <rect x="125" y="112" width="250" height="24" rx="10" fill="#172542" />
                    <rect x="125" y="126" width="250" height="10" fill="#172542" />
                    <circle cx="141" cy="124" r="3.5" fill="#F87171" />
                    <circle cx="153" cy="124" r="3.5" fill="#FBBF24" />
                    <circle cx="165" cy="124" r="3.5" fill="#34D399" />
                    <rect x="180" y="119" width="120" height="10" rx="5" fill="#0F172A" />

                    {/* Safe study content inside screen */}
                    {/* Study book / lesson card */}
                    <rect x="142" y="150" width="112" height="62" rx="8" fill="#16233E" stroke="#2A3C63" strokeWidth="1.2" />
                    {/* Open book icon */}
                    <path d="M161 174 C168 170, 176 170, 181 174 L181 193 C176 190, 168 190, 161 193 Z" fill="#38BDF8" fillOpacity="0.85" />
                    <path d="M201 174 C194 170, 186 170, 181 174 L181 193 C186 190, 194 190, 201 193 Z" fill="#00FFAD" fillOpacity="0.85" />
                    <rect x="210" y="172" width="32" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.7" />
                    <rect x="210" y="182" width="24" height="5" rx="2.5" fill="#64748B" fillOpacity="0.6" />
                    <rect x="210" y="192" width="28" height="5" rx="2.5" fill="#00FFAD" fillOpacity="0.55" />

                    {/* Focus progress bars on right side of screen */}
                    <rect x="264" y="150" width="94" height="62" rx="8" fill="#16233E" stroke="#2A3C63" strokeWidth="1.2" />
                    <rect x="276" y="164" width="54" height="6" rx="3" fill="#CBD5E1" fillOpacity="0.75" />
                    <rect x="276" y="178" width="70" height="7" rx="3.5" fill="#0F172A" />
                    <rect x="276" y="178" width="52" height="7" rx="3.5" fill="#00FFAD" />
                    <rect x="276" y="193" width="70" height="7" rx="3.5" fill="#0F172A" />
                    <rect x="276" y="193" width="38" height="7" rx="3.5" fill="#38BDF8" />

                    {/* Bottom focus status strip inside screen */}
                    <rect x="142" y="224" width="216" height="36" rx="8" fill="#111C33" stroke="#00FFAD" strokeOpacity="0.28" strokeWidth="1.2" />
                    <circle cx="162" cy="242" r="9" fill="#00FFAD" fillOpacity="0.18" />
                    <path d="M158 242 L161 245 L167 239" stroke="#00FFAD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="180" y="236" width="96" height="5.5" rx="2.75" fill="#E2E8F0" fillOpacity="0.85" />
                    <rect x="180" y="246" width="62" height="4.5" rx="2.25" fill="#64748B" fillOpacity="0.75" />
                    {/* Active pill indicator */}
                    <rect x="308" y="234" width="38" height="16" rx="8" fill="#00FFAD" fillOpacity="0.2" stroke="#00FFAD" strokeWidth="1" />
                    <circle cx="337" cy="242" r="5" fill="#00FFAD" />

                    {/* Laptop base */}
                    <path d="M84 290 H416 L402 306 C399 309, 394 311, 389 311 H111 C106 311, 101 309, 98 306 L84 290 Z" fill="#1E293B" stroke="#334155" strokeWidth="1.8" />
                    <rect x="218" y="294" width="64" height="5" rx="2.5" fill="#475569" />
                </g>

                {/* Floating Shield Badge (Top Left) */}
                <g className="hero-float-slow">
                    <rect x="64" y="68" width="84" height="84" rx="22" fill="url(#swCardGrad)" stroke="#00FFAD" strokeOpacity="0.45" strokeWidth="1.6" />
                    <path
                        d="M106 86 L128 95 V111 C128 125 118.5 135.5 106 140 C93.5 135.5 84 125 84 111 V95 L106 86 Z"
                        fill="url(#swShieldGrad)"
                    />
                    <path
                        d="M97.5 112.5 L103.5 118.5 L115.5 105.5"
                        stroke="#0F172A"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>

                {/* Floating Blocked Distractions Card (Top Right) */}
                <g className="hero-float-alt">
                    <rect x="340" y="60" width="112" height="74" rx="16" fill="url(#swCardGrad)" stroke="#EF4444" strokeOpacity="0.45" strokeWidth="1.5" />
                    {/* Red shield/prohibition circle */}
                    <circle cx="372" cy="97" r="18" fill="#EF4444" fillOpacity="0.16" stroke="#EF4444" strokeWidth="2" />
                    {/* Small game controller / distraction dot + slash */}
                    <rect x="364" y="92" width="16" height="10" rx="4" fill="#F87171" fillOpacity="0.85" />
                    <line x1="360" y1="109" x2="384" y2="85" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
                    {/* Abstract label lines */}
                    <rect x="399" y="87" width="38" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.85" />
                    <rect x="399" y="99" width="28" height="5" rx="2.5" fill="#F87171" fillOpacity="0.8" />
                </g>

                {/* Floating Parent Phone Control Card (Bottom Left) */}
                <g className="hero-float-med">
                    <rect x="44" y="252" width="108" height="114" rx="18" fill="url(#swCardGrad)" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
                    {/* Phone outline */}
                    <rect x="74" y="268" width="48" height="82" rx="10" fill="#0B1220" stroke="#475569" strokeWidth="2" />
                    <rect x="91" y="273" width="14" height="3" rx="1.5" fill="#475569" />
                    {/* Cloud icon on phone */}
                    <path
                        d="M90 298 H108 C111.5 298 114 295.5 114 292.5 C114 289.8 112 287.6 109.4 287.2 C108.5 283.6 105.2 281 101.3 281 C97.2 281 93.8 284 93.1 287.9 C90.2 288.4 88 290.8 88 293.6 C88 296.2 89 298 90 298 Z"
                        fill="#38BDF8"
                    />
                    {/* Focus ON toggle on phone */}
                    <rect x="83" y="309" width="30" height="16" rx="8" fill="#00FFAD" />
                    <circle cx="105" cy="317" r="5.5" fill="#0F172A" />
                    <rect x="86" y="333" width="24" height="4" rx="2" fill="#64748B" />
                </g>

                {/* Floating Real-time Report Mini Chart (Bottom Right) */}
                <g className="hero-float-slow">
                    <rect x="342" y="294" width="104" height="68" rx="15" fill="url(#swCardGrad)" stroke="#00FFAD" strokeOpacity="0.32" strokeWidth="1.4" />
                    <rect x="358" y="334" width="10" height="14" rx="3" fill="#38BDF8" fillOpacity="0.6" />
                    <rect x="374" y="324" width="10" height="24" rx="3" fill="#38BDF8" fillOpacity="0.8" />
                    <rect x="390" y="315" width="10" height="33" rx="3" fill="#00FFAD" fillOpacity="0.75" />
                    <rect x="406" y="308" width="10" height="40" rx="3" fill="#00FFAD" />
                    <circle cx="428" cy="312" r="4" fill="#00FFAD" />
                </g>
            </svg>

            <style jsx>{`
                .hero-visual {
                    width: 100%;
                    max-width: 480px;
                    margin: 0 auto;
                    position: relative;
                }
                .hero-svg {
                    width: 100%;
                    height: auto;
                    display: block;
                    filter: drop-shadow(0 24px 48px rgba(2, 6, 23, 0.45));
                }
                .hero-float-slow {
                    animation: swFloatSlow 6s ease-in-out infinite;
                }
                .hero-float-med {
                    animation: swFloatMed 5.2s ease-in-out infinite;
                }
                .hero-float-alt {
                    animation: swFloatAlt 5.8s ease-in-out infinite;
                }
                @keyframes swFloatSlow {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-7px); }
                }
                @keyframes swFloatMed {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(6px); }
                }
                @keyframes swFloatAlt {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-5px); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .hero-float-slow,
                    .hero-float-med,
                    .hero-float-alt {
                        animation: none;
                    }
                }
            `}</style>
        </div>
    );
}
