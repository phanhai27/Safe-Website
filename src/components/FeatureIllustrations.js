import React from 'react';

function ShowcaseFrame({ children }) {
    return (
        <div className="sw-showcase-visual" aria-hidden="true">
            {children}
            <style jsx>{`
                .sw-showcase-visual {
                    width: 100%;
                    max-width: 480px;
                    margin: 0 auto;
                    --sw-ill-card: #ffffff;
                    --sw-ill-card-alt: #f8fafc;
                    --sw-ill-panel: #f1f5f9;
                    --sw-ill-border: #cbd5e1;
                    --sw-ill-border-soft: #e2e8f0;
                    --sw-ill-ink: #0f172a;
                    --sw-ill-muted: #64748b;
                    --sw-ill-line: #94a3b8;
                    --sw-ill-accent: #059669;
                    --sw-ill-accent-bright: #00d992;
                    --sw-ill-accent-soft: rgba(5, 150, 105, 0.12);
                    --sw-ill-blue: #0284c7;
                    --sw-ill-blue-soft: rgba(2, 132, 199, 0.12);
                    --sw-ill-red: #dc2626;
                    --sw-ill-red-soft: rgba(220, 38, 38, 0.12);
                    --sw-ill-shadow: 0 20px 44px rgba(15, 23, 42, 0.12);
                }
                :global(html[data-theme="dark"]) .sw-showcase-visual {
                    --sw-ill-card: #131e36;
                    --sw-ill-card-alt: #0f172a;
                    --sw-ill-panel: #1a2847;
                    --sw-ill-border: rgba(148, 163, 184, 0.24);
                    --sw-ill-border-soft: rgba(148, 163, 184, 0.14);
                    --sw-ill-ink: #f8fafc;
                    --sw-ill-muted: #94a3b8;
                    --sw-ill-line: #475569;
                    --sw-ill-accent: #00ffad;
                    --sw-ill-accent-bright: #00ffad;
                    --sw-ill-accent-soft: rgba(0, 255, 173, 0.14);
                    --sw-ill-blue: #38bdf8;
                    --sw-ill-blue-soft: rgba(56, 189, 248, 0.14);
                    --sw-ill-red: #f87171;
                    --sw-ill-red-soft: rgba(239, 68, 68, 0.16);
                    --sw-ill-shadow: 0 24px 52px rgba(2, 6, 23, 0.55);
                }
                .sw-showcase-visual :global(svg) {
                    width: 100%;
                    height: auto;
                    display: block;
                    filter: drop-shadow(var(--sw-ill-shadow));
                }
            `}</style>
        </div>
    );
}

/**
 * Illustration 1: "Chặn các trang web nguy hiểm, độc hại"
 * Real-time web/app monitor + parent's phone blocking harmful content instantly.
 */
export function BlockHarmfulIllustration() {
    return (
        <ShowcaseFrame>
            <svg viewBox="0 0 480 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="swBlockGlowRed" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="swBlockGlowMint" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00FFAD" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#00FFAD" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Subtle ambient halos */}
                <circle cx="170" cy="175" r="135" fill="url(#swBlockGlowRed)" />
                <circle cx="375" cy="190" r="110" fill="url(#swBlockGlowMint)" />

                {/* Main Real-time Activity Monitor Window */}
                <rect x="20" y="34" width="322" height="248" rx="18" fill="var(--sw-ill-card)" stroke="var(--sw-ill-border)" strokeWidth="1.6" />

                {/* Window Header Bar */}
                <rect x="20" y="34" width="322" height="40" rx="18" fill="var(--sw-ill-card-alt)" />
                <rect x="20" y="56" width="322" height="18" fill="var(--sw-ill-card-alt)" />
                <line x1="20" y1="74" x2="342" y2="74" stroke="var(--sw-ill-border-soft)" strokeWidth="1" />
                <circle cx="42" cy="54" r="4.5" fill="#F87171" />
                <circle cx="57" cy="54" r="4.5" fill="#FBBF24" />
                <circle cx="72" cy="54" r="4.5" fill="#34D399" />
                {/* Live badge pill in top bar */}
                <rect x="248" y="45" width="76" height="18" rx="9" fill="var(--sw-ill-accent-soft)" stroke="var(--sw-ill-accent)" strokeOpacity="0.4" strokeWidth="1" />
                <circle cx="261" cy="54" r="3.5" fill="var(--sw-ill-accent)" />
                <rect x="270" y="51.5" width="42" height="5" rx="2.5" fill="var(--sw-ill-accent)" fillOpacity="0.85" />

                {/* Row 1: Harmful / 18+ site -> BLOCKED */}
                <rect x="36" y="90" width="290" height="56" rx="12" fill="var(--sw-ill-red-soft)" stroke="var(--sw-ill-red)" strokeOpacity="0.45" strokeWidth="1.4" />
                {/* Red shield with prohibition slash */}
                <circle cx="64" cy="118" r="16" fill="var(--sw-ill-red)" fillOpacity="0.2" stroke="var(--sw-ill-red)" strokeWidth="1.8" />
                <line x1="54" y1="128" x2="74" y2="108" stroke="var(--sw-ill-red)" strokeWidth="2.4" strokeLinecap="round" />
                {/* Danger URL skeleton + strikethrough */}
                <rect x="92" y="107" width="112" height="7" rx="3.5" fill="var(--sw-ill-ink)" fillOpacity="0.75" />
                <line x1="90" y1="110.5" x2="208" y2="110.5" stroke="var(--sw-ill-red)" strokeWidth="1.8" />
                <rect x="92" y="122" width="74" height="5.5" rx="2.75" fill="var(--sw-ill-red)" fillOpacity="0.75" />
                {/* Blocked Lock Pill */}
                <rect x="256" y="104" width="56" height="28" rx="14" fill="var(--sw-ill-red)" />
                <rect x="276" y="116" width="16" height="11" rx="2.5" fill="#FFFFFF" />
                <path d="M279.5 116 V113 C279.5 110.5 281.5 109 284 109 C286.5 109 288.5 110.5 288.5 113 V116" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

                {/* Row 2: Game / Social Distraction -> BLOCKED */}
                <rect x="36" y="156" width="290" height="52" rx="12" fill="var(--sw-ill-panel)" stroke="var(--sw-ill-border-soft)" strokeWidth="1.2" />
                <circle cx="64" cy="182" r="15" fill="var(--sw-ill-red-soft)" />
                {/* Mini gamepad icon */}
                <rect x="55" y="177" width="18" height="10" rx="4.5" stroke="var(--sw-ill-red)" strokeWidth="1.8" />
                <circle cx="60" cy="182" r="1.5" fill="var(--sw-ill-red)" />
                <circle cx="68" cy="182" r="1.5" fill="var(--sw-ill-red)" />
                <rect x="92" y="172" width="96" height="6.5" rx="3.25" fill="var(--sw-ill-ink)" fillOpacity="0.7" />
                <rect x="92" y="185" width="60" height="5" rx="2.5" fill="var(--sw-ill-muted)" fillOpacity="0.6" />
                {/* Toggle OFF */}
                <rect x="268" y="171" width="42" height="22" rx="11" fill="var(--sw-ill-card-alt)" stroke="var(--sw-ill-red)" strokeOpacity="0.6" strokeWidth="1.4" />
                <circle cx="279" cy="182" r="7" fill="var(--sw-ill-red)" />

                {/* Row 3: Safe Learning Site -> ALLOWED */}
                <rect x="36" y="218" width="290" height="48" rx="12" fill="var(--sw-ill-panel)" stroke="var(--sw-ill-accent)" strokeOpacity="0.3" strokeWidth="1.2" />
                <circle cx="64" cy="242" r="14" fill="var(--sw-ill-accent-soft)" />
                <path d="M58 242 L62 246 L70 238" stroke="var(--sw-ill-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="92" y="233" width="126" height="6.5" rx="3.25" fill="var(--sw-ill-ink)" fillOpacity="0.8" />
                <rect x="92" y="246" width="84" height="5" rx="2.5" fill="var(--sw-ill-accent)" fillOpacity="0.7" />
                {/* Toggle ON */}
                <rect x="268" y="231" width="42" height="22" rx="11" fill="var(--sw-ill-accent)" />
                <circle cx="299" cy="242" r="7" fill="#0F172A" />

                {/* Connection wave from Parent Phone to Row 1 */}
                <path
                    d="M352 178 C338 158, 336 135, 318 122"
                    stroke="var(--sw-ill-accent)"
                    strokeWidth="2.2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                />

                {/* Overlapping Parent Smartphone (Right) */}
                <g>
                    <rect x="348" y="102" width="112" height="204" rx="22" fill="var(--sw-ill-card-alt)" stroke="var(--sw-ill-border)" strokeWidth="2.2" />
                    <rect x="357" y="114" width="94" height="180" rx="14" fill="var(--sw-ill-card)" />
                    {/* Notch */}
                    <rect x="387" y="119" width="34" height="5" rx="2.5" fill="var(--sw-ill-line)" fillOpacity="0.5" />

                    {/* Big SafeWeb Shield Icon on Phone */}
                    <circle cx="404" cy="170" r="30" fill="var(--sw-ill-accent-soft)" />
                    <path
                        d="M404 146 L424 154 V168 C424 180 415.5 189 404 193 C392.5 189 384 180 384 168 V154 L404 146 Z"
                        fill="var(--sw-ill-accent)"
                    />
                    <path
                        d="M396.5 169.5 L401.5 174.5 L412 163.5"
                        stroke="#0F172A"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Instant Block Button on Phone */}
                    <rect x="371" y="216" width="66" height="26" rx="13" fill="var(--sw-ill-red)" />
                    <circle cx="386" cy="229" r="6" stroke="#FFFFFF" strokeWidth="1.8" />
                    <line x1="382" y1="233" x2="390" y2="225" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <rect x="397" y="226.5" width="28" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.92" />

                    {/* Secondary status bars */}
                    <rect x="375" y="254" width="58" height="6" rx="3" fill="var(--sw-ill-panel)" />
                    <rect x="385" y="266" width="38" height="5" rx="2.5" fill="var(--sw-ill-panel)" />
                </g>
            </svg>
        </ShowcaseFrame>
    );
}

/**
 * Illustration 2: "Tạo môi trường sạch để tập trung học hành"
 * Whitelist Mode + Scheduled Study Timer + Allowed Study Apps vs Paused Distractions.
 */
export function CleanStudyIllustration() {
    return (
        <ShowcaseFrame>
            <svg viewBox="0 0 480 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="swStudyGlowMint" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00FFAD" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#00FFAD" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="swStudyGlowBlue" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Ambient glows */}
                <circle cx="240" cy="160" r="155" fill="url(#swStudyGlowMint)" />
                <circle cx="370" cy="95" r="95" fill="url(#swStudyGlowBlue)" />

                {/* Main Whitelist / Focus Environment Card */}
                <rect x="32" y="26" width="416" height="288" rx="20" fill="var(--sw-ill-card)" stroke="var(--sw-ill-border)" strokeWidth="1.6" />

                {/* Top Header: Whitelist Toggle + Schedule Pill */}
                <rect x="32" y="26" width="416" height="62" rx="20" fill="var(--sw-ill-card-alt)" />
                <rect x="32" y="64" width="416" height="24" fill="var(--sw-ill-card-alt)" />
                <line x1="32" y1="88" x2="448" y2="88" stroke="var(--sw-ill-border-soft)" strokeWidth="1" />

                {/* Shield + Star icon on top left */}
                <rect x="52" y="40" width="34" height="34" rx="10" fill="var(--sw-ill-accent-soft)" stroke="var(--sw-ill-accent)" strokeOpacity="0.45" strokeWidth="1.2" />
                <path
                    d="M69 47 L78 51 V57.5 C78 63 74.2 67 69 69 C63.8 67 60 63 60 57.5 V51 L69 47 Z"
                    fill="var(--sw-ill-accent)"
                />

                {/* Title skeleton lines */}
                <rect x="98" y="47" width="110" height="8" rx="4" fill="var(--sw-ill-ink)" fillOpacity="0.88" />
                <rect x="98" y="61" width="76" height="5.5" rx="2.75" fill="var(--sw-ill-accent)" fillOpacity="0.8" />

                {/* Scheduled Timer Pill (19:00 - 21:00) */}
                <rect x="242" y="43" width="124" height="28" rx="14" fill="var(--sw-ill-blue-soft)" stroke="var(--sw-ill-blue)" strokeOpacity="0.45" strokeWidth="1.2" />
                <circle cx="258" cy="57" r="7" stroke="var(--sw-ill-blue)" strokeWidth="1.8" />
                <path d="M258 53.5 V57 L260.5 58.5" stroke="var(--sw-ill-blue)" strokeWidth="1.6" strokeLinecap="round" />
                <text x="272" y="61.5" fill="var(--sw-ill-ink)" fontSize="11.5" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif">
                    19:00 – 21:00
                </text>

                {/* Master Whitelist Switch ON */}
                <rect x="378" y="45" width="48" height="24" rx="12" fill="var(--sw-ill-accent)" />
                <circle cx="414" cy="57" r="8" fill="#0F172A" />

                {/* Section 1: 3 Allowed Study App Tiles (Whitelist) */}
                {/* Tile 1: Online Class / Video Lesson */}
                <rect x="52" y="108" width="116" height="106" rx="14" fill="var(--sw-ill-panel)" stroke="var(--sw-ill-accent)" strokeOpacity="0.42" strokeWidth="1.4" />
                {/* Green check badge */}
                <circle cx="152" cy="124" r="9" fill="var(--sw-ill-accent)" />
                <path d="M148.5 124 L151 126.5 L155.5 121.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                {/* Graduation / Video Lesson icon */}
                <rect x="78" y="132" width="64" height="44" rx="10" fill="var(--sw-ill-blue-soft)" />
                <polygon points="104,145 104,163 120,154" fill="var(--sw-ill-blue)" />
                <rect x="76" y="188" width="68" height="6" rx="3" fill="var(--sw-ill-ink)" fillOpacity="0.8" />
                <rect x="88" y="199" width="44" height="4.5" rx="2.25" fill="var(--sw-ill-accent)" fillOpacity="0.75" />

                {/* Tile 2: E-Book / Homework */}
                <rect x="182" y="108" width="116" height="106" rx="14" fill="var(--sw-ill-panel)" stroke="var(--sw-ill-accent)" strokeOpacity="0.42" strokeWidth="1.4" />
                <circle cx="282" cy="124" r="9" fill="var(--sw-ill-accent)" />
                <path d="M278.5 124 L281 126.5 L285.5 121.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                {/* Open book icon */}
                <rect x="208" y="132" width="64" height="44" rx="10" fill="var(--sw-ill-accent-soft)" />
                <path d="M222 146 C228 142, 235 142, 240 146 L240 164 C235 161, 228 161, 222 164 Z" fill="var(--sw-ill-blue)" />
                <path d="M258 146 C252 142, 245 142, 240 146 L240 164 C245 161, 252 161, 258 164 Z" fill="var(--sw-ill-accent)" />
                <rect x="206" y="188" width="68" height="6" rx="3" fill="var(--sw-ill-ink)" fillOpacity="0.8" />
                <rect x="218" y="199" width="44" height="4.5" rx="2.25" fill="var(--sw-ill-accent)" fillOpacity="0.75" />

                {/* Tile 3: Math / Practice */}
                <rect x="312" y="108" width="116" height="106" rx="14" fill="var(--sw-ill-panel)" stroke="var(--sw-ill-accent)" strokeOpacity="0.42" strokeWidth="1.4" />
                <circle cx="412" cy="124" r="9" fill="var(--sw-ill-accent)" />
                <path d="M408.5 124 L411 126.5 L415.5 121.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                {/* STEM / Atom-Grid icon */}
                <rect x="338" y="132" width="64" height="44" rx="10" fill="var(--sw-ill-blue-soft)" />
                <rect x="354" y="142" width="32" height="24" rx="5" stroke="var(--sw-ill-ink)" strokeWidth="1.8" />
                <path d="M361 151 H367 M364 148 V154" stroke="var(--sw-ill-accent)" strokeWidth="2" strokeLinecap="round" />
                <path d="M373 151 H379" stroke="var(--sw-ill-blue)" strokeWidth="2" strokeLinecap="round" />
                <path d="M361 159 H379" stroke="var(--sw-ill-muted)" strokeWidth="2" strokeLinecap="round" />
                <rect x="336" y="188" width="68" height="6" rx="3" fill="var(--sw-ill-ink)" fillOpacity="0.8" />
                <rect x="348" y="199" width="44" height="4.5" rx="2.25" fill="var(--sw-ill-accent)" fillOpacity="0.75" />

                {/* Section 2: Paused Distractions Bar (Games & Social locked until after study) */}
                <rect x="52" y="232" width="376" height="62" rx="14" fill="var(--sw-ill-card-alt)" stroke="var(--sw-ill-border-soft)" strokeWidth="1.2" strokeDasharray="5 4" />

                {/* Locked Game App pill */}
                <rect x="68" y="245" width="158" height="36" rx="10" fill="var(--sw-ill-panel)" opacity="0.85" />
                <rect x="80" y="257" width="18" height="12" rx="4" stroke="var(--sw-ill-muted)" strokeWidth="1.8" />
                <rect x="108" y="260" width="70" height="6" rx="3" fill="var(--sw-ill-muted)" fillOpacity="0.65" />
                {/* Small lock icon */}
                <rect x="196" y="261" width="14" height="10" rx="2" fill="var(--sw-ill-red)" fillOpacity="0.85" />
                <path d="M199 261 V258.5 C199 256.5 200.8 255 203 255 C205.2 255 207 256.5 207 258.5 V261" stroke="var(--sw-ill-red)" strokeWidth="1.8" strokeLinecap="round" />

                {/* Locked Social App pill */}
                <rect x="242" y="245" width="170" height="36" rx="10" fill="var(--sw-ill-panel)" opacity="0.85" />
                <circle cx="262" cy="263" r="8" stroke="var(--sw-ill-muted)" strokeWidth="1.8" />
                <circle cx="262" cy="263" r="2.5" fill="var(--sw-ill-muted)" />
                <rect x="280" y="260" width="84" height="6" rx="3" fill="var(--sw-ill-muted)" fillOpacity="0.65" />
                {/* Small lock icon */}
                <rect x="382" y="261" width="14" height="10" rx="2" fill="var(--sw-ill-red)" fillOpacity="0.85" />
                <path d="M385 261 V258.5 C385 256.5 386.8 255 389 255 C391.2 255 393 256.5 393 258.5 V261" stroke="var(--sw-ill-red)" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        </ShowcaseFrame>
    );
}
