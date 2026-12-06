import Head from 'next/head';
import React, { useEffect, useState } from 'react';
import { languages } from '../../i18n/config';
import { getLanguage } from '../../lib/lang';

function sanitizeBlockedUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') {
        return null;
    }

    const trimmed = rawUrl.trim();
    if (!trimmed) {
        return null;
    }

    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.href;
        }
        return null;
    } catch (e) {
        // Allow plain hostnames like "microsoftedge.microsoft.com" without a scheme,
        // while strictly rejecting anything with another scheme (e.g. javascript:, data:).
        if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) || trimmed.startsWith('//')) {
            return null;
        }
        try {
            const withHttps = new URL('https://' + trimmed);
            if (withHttps.hostname && withHttps.hostname.includes('.')) {
                return withHttps.href;
            }
        } catch (err) {
            return null;
        }
        return null;
    }
}

export default function BlockedPage() {
    const [blockedUrl, setBlockedUrl] = useState(null);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }
        const params = new URLSearchParams(window.location.search);
        const rawUrl = params.get('url');
        setBlockedUrl(sanitizeBlockedUrl(rawUrl));
    }, []);

    return (
        <div className="blocked-wrapper">
            <Head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                <meta name="robots" content="noindex, nofollow" />
                <title>This Page Is Blocked - SafeWeb.app</title>
                <link rel="icon" href="/favicon.ico" sizes="32x32" type="image/png" />
            </Head>

            <main className="blocked-card">
                <img className="blocked-logo" src="/static/img/icon.png" alt="SafeWeb.app" width={100} height={100} />
                <h1 className="blocked-title">This Page Is Blocked</h1>
                <p className="blocked-subtitle">Please contact your administrator.</p>

                {blockedUrl && (
                    <div className="blocked-url-box">
                        <span className="blocked-url-label">Blocked URL:</span>
                        <a className="blocked-url-link" href={blockedUrl} rel="noopener noreferrer">
                            {blockedUrl}
                        </a>
                    </div>
                )}

                <p className="blocked-footer">
                    <a href="https://www.safeweb.app" rel="noopener noreferrer">
                        www.safeweb.app
                    </a>
                </p>
            </main>

            <style jsx global>{`
                html,
                body,
                #__next {
                    margin: 0;
                    padding: 0;
                    height: 100%;
                }
            `}</style>
            <style jsx>{`
                .blocked-wrapper {
                    box-sizing: border-box;
                    min-height: 100vh;
                    min-height: 100dvh;
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--sw-blocked-bg, #f8fafc);
                    padding: 24px;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                    color: var(--sw-text-primary, #1e293b);
                    transition: background-color 0.2s ease, color 0.2s ease;
                }
                .blocked-card {
                    max-width: 600px;
                    width: 100%;
                    text-align: center;
                    background: var(--sw-blocked-card-bg, #ffffff);
                    border: 1px solid var(--sw-blocked-card-border, #e2e8f0);
                    border-radius: 12px;
                    padding: 48px 32px;
                    box-shadow: var(--sw-card-shadow, 0 4px 20px rgba(15, 23, 42, 0.06));
                }
                .blocked-logo {
                    display: block;
                    margin: 0 auto 24px;
                }
                .blocked-title {
                    font-size: 36px;
                    font-weight: 700;
                    margin: 0 0 12px;
                    color: var(--sw-text-heading, #0f172a);
                }
                .blocked-subtitle {
                    font-size: 18px;
                    color: var(--sw-text-secondary, #475569);
                    margin: 0 0 24px;
                }
                .blocked-url-box {
                    background: var(--sw-blocked-url-bg, #f1f5f9);
                    border: 1px solid var(--sw-blocked-url-border, #cbd5e1);
                    border-radius: 8px;
                    padding: 14px 16px;
                    margin: 0 0 24px;
                    word-break: break-all;
                }
                .blocked-url-label {
                    display: block;
                    font-size: 13px;
                    font-weight: 600;
                    color: var(--sw-text-muted, #64748b);
                    margin-bottom: 6px;
                }
                .blocked-url-link {
                    color: var(--sw-link, #2563eb);
                    font-size: 15px;
                    text-decoration: underline;
                }
                .blocked-url-link:hover {
                    color: var(--sw-link-hover, #1d4ed8);
                }
                .blocked-footer {
                    margin: 0;
                    font-size: 14px;
                    color: var(--sw-text-muted, #64748b);
                }
                .blocked-footer a {
                    color: var(--sw-text-muted, #64748b);
                    text-decoration: none;
                }
                .blocked-footer a:hover {
                    text-decoration: underline;
                }
            `}</style>
        </div>
    );
}

export async function getStaticPaths() {
    return {
        paths: languages.map((lang) => ({ params: { lang } })),
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    return {
        props: {
            language: getLanguage(params.lang),
        },
    };
}
