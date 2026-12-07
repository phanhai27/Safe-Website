import React from 'react';

function IconBadge({ children }) {
    return (
        <div className="sw-feature-icon" aria-hidden="true">
            {children}
            <style jsx>{`
                .sw-feature-icon {
                    width: 72px;
                    height: 72px;
                    margin: 0 auto 1.25rem;
                    border-radius: 20px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    background: linear-gradient(145deg, rgba(0, 200, 138, 0.12) 0%, rgba(56, 189, 248, 0.08) 100%);
                    border: 1px solid rgba(0, 184, 128, 0.28);
                    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.07);
                    color: #192440;
                    --sw-icon-accent: #059669;
                    --sw-icon-accent-soft: rgba(5, 150, 105, 0.18);
                    --sw-icon-secondary: #0284c7;
                    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
                }
                .sw-feature-icon:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 14px 28px rgba(0, 184, 128, 0.16);
                    border-color: rgba(0, 184, 128, 0.5);
                }
                :global(html[data-theme="dark"]) .sw-feature-icon {
                    background: linear-gradient(145deg, rgba(0, 255, 173, 0.12) 0%, rgba(56, 189, 248, 0.08) 100%);
                    border: 1px solid rgba(0, 255, 173, 0.28);
                    box-shadow: 0 12px 28px rgba(2, 6, 23, 0.45);
                    color: #f1f5f9;
                    --sw-icon-accent: #00ffad;
                    --sw-icon-accent-soft: rgba(0, 255, 173, 0.2);
                    --sw-icon-secondary: #38bdf8;
                }
                :global(html[data-theme="dark"]) .sw-feature-icon:hover {
                    box-shadow: 0 16px 32px rgba(0, 255, 173, 0.18);
                    border-color: rgba(0, 255, 173, 0.55);
                }
                .sw-feature-icon :global(svg) {
                    width: 40px;
                    height: 40px;
                    display: block;
                }
            `}</style>
        </div>
    );
}

/** 1. Tạo môi trường tập trung (Target bullseye + focus arrow) */
export function FocusEnvironmentIcon() {
    return (
        <IconBadge>
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer target ring */}
                <circle cx="19" cy="21" r="13" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.9" />
                {/* Middle target ring */}
                <circle cx="19" cy="21" r="8" fill="var(--sw-icon-accent-soft)" stroke="var(--sw-icon-accent)" strokeWidth="2" />
                {/* Bullseye dot */}
                <circle cx="19" cy="21" r="3" fill="var(--sw-icon-accent)" />
                {/* Arrow hitting bullseye */}
                <path
                    d="M32 8 L21.5 18.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                />
                <path
                    d="M27.5 8 H32 V12.5"
                    stroke="var(--sw-icon-accent)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M32 8 L35 5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                />
            </svg>
        </IconBadge>
    );
}

/** 2. Liệt kê thời gian bị lãng phí (Laptop + Stopwatch with tracked wedge) */
export function WastedTimeIcon() {
    return (
        <IconBadge>
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Laptop screen behind */}
                <path
                    d="M7 27 V14 C7 12.343 8.343 11 10 11 H14 M26 11 H30 C31.657 11 33 12.343 33 14 V27"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                />
                {/* Laptop base */}
                <path
                    d="M4 29 H36 L34.2 31.8 C33.8 32.5 33.1 33 32.3 33 H7.7 C6.9 33 6.2 32.5 5.8 31.8 L4 29 Z"
                    fill="var(--sw-icon-accent-soft)"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                {/* Stopwatch top button */}
                <path d="M17.5 6.5 H22.5" stroke="var(--sw-icon-accent)" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M20 6.5 V9.5" stroke="var(--sw-icon-accent)" strokeWidth="2.2" strokeLinecap="round" />
                {/* Stopwatch circle */}
                <circle cx="20" cy="18.5" r="8.5" fill="var(--sw-icon-accent-soft)" stroke="currentColor" strokeWidth="2.1" />
                {/* Tracked time slice arc */}
                <path
                    d="M20 18.5 V13.5 A5 5 0 0 1 24.5 20.8 Z"
                    fill="var(--sw-icon-accent)"
                />
                {/* Clock hands */}
                <path
                    d="M20 14.5 V18.5 L23 20.2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </IconBadge>
    );
}

/** 3. Báo cáo thời gian thực (Analytics Dashboard + Bar Chart + Live pulse) */
export function RealtimeReportIcon() {
    return (
        <IconBadge>
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Dashboard window */}
                <rect x="5" y="8" width="30" height="24" rx="4.5" stroke="currentColor" strokeWidth="2.1" />
                {/* Top bar divider */}
                <path d="M5 14 H35" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.65" />
                {/* Window dots */}
                <circle cx="9.5" cy="11" r="1.2" fill="var(--sw-icon-accent)" />
                <circle cx="13.5" cy="11" r="1.2" fill="var(--sw-icon-secondary)" />
                {/* Live pulse dot on top right */}
                <circle cx="30" cy="11" r="2" fill="var(--sw-icon-accent)" />
                {/* Ascending chart bars */}
                <rect x="10" y="23" width="4" height="5.5" rx="1.2" fill="var(--sw-icon-secondary)" fillOpacity="0.85" />
                <rect x="16.5" y="20" width="4" height="8.5" rx="1.2" fill="var(--sw-icon-accent)" fillOpacity="0.75" />
                <rect x="23" y="17.5" width="4" height="11" rx="1.2" fill="var(--sw-icon-accent)" />
                {/* Trend line / real-time spike */}
                <path
                    d="M10.5 21 L17 17.5 L22.5 19 L29.5 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle cx="29.5" cy="16" r="1.8" fill="var(--sw-icon-accent)" />
            </svg>
        </IconBadge>
    );
}
