import Head from 'next/head'
import React from 'react'
import { getAllLanguageSlugs, getLanguage } from '../../lib/lang';
import LanguageMenu from '../../components/LanguageMenu';
import ThemeToggle from '../../components/ThemeToggle';
import ENV from '../../../env.json'

function DownloadPage({ language, downloadData, htmlMeta }) {
    React.useEffect(() => {
        document.body.classList.remove('single', 'is-preload');
        var checkversion = document.createElement('script');
        checkversion.type = 'text/javascript';
        checkversion.src = '/static/js/checkversion.js'
        document.head.appendChild(checkversion);
        checkversion.onload = () => { };
    }, [])

    return (
        <div className="download-page">
            <Head>
                <meta charSet="UTF-8" />
                <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                <title>{downloadData.title}</title>

                <meta name="description" content={htmlMeta.meta.description} />

                <meta itemProp="name" content={downloadData.title} />
                <meta itemProp="description" content={htmlMeta.meta.description} />
                <meta itemProp="image" content={htmlMeta.meta.image} />

                <meta property="og:type" content="website" />
                <meta property="og:url" content={htmlMeta.meta.url} />
                <meta property="og:title" content={downloadData.title} />
                <meta property="og:description" content={htmlMeta.meta.description} />
                <meta property="og:image" content={htmlMeta.meta.image} />

                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content={htmlMeta.meta.url} />
                <meta property="twitter:title" content={downloadData.title} />
                <meta property="twitter:description" content={htmlMeta.meta.description} />
                <meta property="twitter:image" content={htmlMeta.meta.image} />

                <link rel="icon" href="/favicon.ico" sizes="32x32" type="image/png" />
                <link rel="stylesheet" href="/static/css/bootstrap.min.css" />
                <link rel="stylesheet" href="/static/css/download.css" />
            </Head>
            <div className="top-lighthouse">
                <header className="download-header-inner">
                    <div className="logo-img">
                        <a className="download-logo-link" href={"/" + language + "/"} aria-label="SafeWeb Home">
                            <img src="/static/img/icon.png" alt="SafeWeb" width="30" height="30" />
                        </a>
                    </div>
                    <div className="menu-main">
                        <ThemeToggle lang={language} />
                        <div className="btn font-weight-bold language-link menu-item"><LanguageMenu/></div>
                    </div>
                </header>
            </div>
            <main className="download-main">
                <section className="download-card">
                    <div className="os-badge">
                        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M3 5.5L10.5 4.4v6.9H3V5.5zm0 13L10.5 19.6v-6.9H3v5.8zm8.6-14.3L21 2.8v8.5h-9.4V4.2zm0 15.6L21 21.2v-8.5h-9.4v7.1z" />
                        </svg>
                        <span>{downloadData.windows.supports}</span>
                    </div>

                    <h1 className="download-title">{downloadData.heading}</h1>
                    <p className="download-subtitle">{downloadData.message}</p>

                    <div className="download-actions">
                        <a
                            id="dlink"
                            href={ENV.BASE_URL + "/download/SafeWeb-setup.exe"}
                            className="dl-primary-btn"
                        >
                            <svg className="dl-primary-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M3 5.5L10.5 4.4v6.9H3V5.5zm0 13L10.5 19.6v-6.9H3v5.8zm8.6-14.3L21 2.8v8.5h-9.4V4.2zm0 15.6L21 21.2v-8.5h-9.4v7.1z" />
                            </svg>
                            <span className="dl-primary-text">
                                <span className="dl-primary-label">Download</span>
                                <small className="dl-primary-version">{downloadData.windows.version}</small>
                            </span>
                        </a>

                        <a
                            id="help"
                            href={"/" + language + downloadData.instruction.url}
                            className="dl-secondary-btn"
                        >
                            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                <line x1="12" y1="17" x2="12.01" y2="17" />
                            </svg>
                            <span>{downloadData.instruction.message1}</span>
                        </a>
                    </div>

                    <div className="download-divider" />

                    <div className="browser-section">
                        <p className="browser-label">{downloadData.browser.message1}</p>
                        <div className="browser-list">
                            <span className="browser-chip">
                                <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10c0-1.93-.55-3.73-1.5-5.26-.25 1.1-.88 1.95-1.76 2.38.48-1.54.15-3.36-.98-4.74-.62-.76-1.44-1.32-2.34-1.64.55 1.15.64 2.45.22 3.58-.96-.93-2.35-1.41-3.83-1.22-1.88.24-3.42 1.62-3.81 3.47-.42 1.97.45 3.99 2.13 5.01 1.48.9 3.41.76 4.74-.34.34-.28.61-.63.81-1.01-.46 2.14-2.41 3.68-4.63 3.55-2.5-.15-4.47-2.22-4.47-4.72 0-2.16 1.46-3.98 3.44-4.53C8.08 4.46 9.95 3.12 12 2z" />
                                </svg>
                                <span>{downloadData.firefox.version}</span>
                            </span>
                            <span className="browser-chip">
                                <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M21 11.4c0-4.9-4-8.9-9-8.9-4.5 0-8.2 3.3-8.9 7.6 1.7-1.6 4.1-2.5 6.8-2.3 3.3.2 5.9 2.4 6.2 5.2H8.9c.3 2.1 2 3.7 4.4 3.7 1.7 0 3.3-.6 4.6-1.6-.9 3.7-4.1 6.4-8.1 6.4-4.7 0-8.5-3.8-8.5-8.5C1.3 7.3 5.8 2.5 11.9 2.5c5.4 0 9.8 4.1 9.8 9.2 0 .9-.2 1.8-.5 2.6-.1-.9-.2-1.9-.2-2.9z" />
                                </svg>
                                <span>{downloadData.edge.version}</span>
                            </span>
                            <span className="browser-chip">
                                <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <circle cx="12" cy="12" r="4" />
                                    <path d="M12 2a10 10 0 0 0-8.66 5l4.33 7.5A5.5 5.5 0 0 1 12 6.5h9.54A10 10 0 0 0 12 2zm9.82 6.5H15.2a5.5 5.5 0 0 1 1.56 6.25L12.43 22A10 10 0 0 0 21.82 8.5zM8.3 15.8L4 8.35A10 10 0 0 0 10.67 21.9l3.33-5.77A5.5 5.5 0 0 1 8.3 15.8z" />
                                </svg>
                                <span>{downloadData.chrome.version}</span>
                            </span>
                            <span className="browser-chip">
                                <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.9 6.7c.5.85.46 1.9-.05 2.75l-3.4 5.8c-.45.76-1.22 1.2-2.05 1.2s-1.6-.44-2.05-1.2L5.9 11.45c-.48-.82-.2-1.88.62-2.36.82-.48 1.88-.2 2.36.62l2.52 4.3 2.52-4.3c.32-.55.88-.88 1.48-.88.58 0 1.15.3 1.5.87z"/>
                                </svg>
                                <span>Vivaldi</span>
                            </span>
                            <span className="browser-chip">
                                <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                                    <path d="M19.8 6.2l.7-1.9-2-.7-1.4.8C15.7 3.5 13.9 3 12 3s-3.7.5-5.1 1.4l-1.4-.8-2 .7.7 1.9C3.4 7.6 3 9.2 3 11c0 4.5 3.6 8.5 8.1 10.6.6.3 1.2.3 1.8 0C17.4 19.5 21 15.5 21 11c0-1.8-.4-3.4-1.2-4.8zM12 6.2c1.8 0 3.3.7 4.4 1.8l-1.2 1.4-2.1-.6L12 10.2l-1.1-1.4-2.1.6-1.2-1.4C8.7 6.9 10.2 6.2 12 6.2zm-3.8 4.4l2.2.7-.8 1.6-1.9-.6.5-1.7zm7.6 0l.5 1.7-1.9.6-.8-1.6 2.2-.7zM12 13.4l1.5 1.1-.6 1.8h-1.8l-.6-1.8 1.5-1.1zm0 3.7l1.8.8-1.8 1.5-1.8-1.5 1.8-.8z"/>
                                </svg>
                                <span>Brave</span>
                            </span>
                        </div>
                    </div>
                </section>
            </main>
            <style jsx>{`
                .download-page {
                    min-height: 100vh;
                    width: 100%;
                    overflow-x: hidden;
                    display: flex;
                    flex-direction: column;
                    background: var(--sw-download-bg, #152242);
                    color: var(--sw-text-primary, #e2e8f0);
                    transition: background-color 0.2s ease, color 0.2s ease;
                }
                .download-page,
                .download-page :global(*) {
                    box-sizing: border-box;
                }
                .top-lighthouse {
                    background: var(--sw-header-bg, #26314a);
                    border-bottom: 1px solid var(--sw-header-border, rgba(255, 255, 255, 0.06));
                }
                .download-header-inner {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 0.75rem;
                    padding: 0.5rem 1rem;
                    width: 100%;
                }
                @media (min-width: 768px) {
                    .download-header-inner {
                        padding: 0.5rem 3rem;
                    }
                }
                .download-logo-link {
                    display: inline-flex;
                    align-items: center;
                    flex-shrink: 0;
                }
                .menu-main {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 0.5rem;
                    min-width: 0;
                }
                .download-main {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    padding: clamp(2.5rem, 9vh, 6rem) 1.25rem 3.5rem;
                }
                .download-card {
                    width: 100%;
                    max-width: 560px;
                    background: var(--sw-download-card-bg, rgba(38, 49, 74, 0.72));
                    border: 1px solid var(--sw-download-card-border, rgba(255, 255, 255, 0.09));
                    border-radius: 18px;
                    padding: 2.75rem 2.5rem 2.25rem;
                    text-align: center;
                    box-shadow: var(--sw-download-card-shadow, 0 20px 50px rgba(8, 14, 30, 0.45));
                }
                .os-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.45rem;
                    padding: 0.35rem 0.9rem;
                    border-radius: 999px;
                    background: var(--sw-download-badge-bg, rgba(0, 255, 173, 0.1));
                    border: 1px solid var(--sw-download-badge-border, rgba(0, 255, 173, 0.25));
                    color: var(--sw-download-badge-text, #00ffad);
                    font-size: 0.85rem;
                    font-weight: 600;
                    margin-bottom: 1.25rem;
                }
                .download-title {
                    color: var(--sw-text-heading, #ffffff);
                    font-size: 2.125rem;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    line-height: 1.25;
                    margin: 0 0 0.65rem;
                }
                .download-subtitle {
                    color: var(--sw-text-secondary, #b4c0d8);
                    font-size: 1.05rem;
                    line-height: 1.6;
                    margin: 0 auto 2rem;
                    max-width: 440px;
                }
                .download-actions {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.85rem;
                }
                .dl-primary-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.9rem;
                    width: 100%;
                    max-width: 320px;
                    padding: 0.9rem 1.75rem;
                    border-radius: 12px;
                    background: var(--sw-accent, #00ffad);
                    color: var(--sw-accent-ink, #152242);
                    text-decoration: none;
                    font-weight: 700;
                    box-shadow: 0 10px 24px rgba(0, 255, 173, 0.22);
                    transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
                }
                .dl-primary-btn:hover,
                .dl-primary-btn:focus {
                    background: var(--sw-accent-hover, #20ffb8);
                    color: var(--sw-accent-ink, #152242);
                    text-decoration: none;
                    transform: translateY(-2px);
                    box-shadow: 0 14px 28px rgba(0, 255, 173, 0.3);
                }
                .dl-primary-icon {
                    font-size: 1.75rem;
                    line-height: 1;
                }
                .dl-primary-text {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    line-height: 1.2;
                }
                .dl-primary-label {
                    font-size: 1.1rem;
                    letter-spacing: 0.03em;
                    text-transform: uppercase;
                }
                .dl-primary-version {
                    font-size: 0.82rem;
                    font-weight: 600;
                    opacity: 0.8;
                    margin-top: 2px;
                }
                .dl-secondary-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.55rem;
                    width: 100%;
                    max-width: 320px;
                    padding: 0.7rem 1.5rem;
                    border-radius: 12px;
                    background: var(--sw-download-secondary-bg, rgba(255, 255, 255, 0.04));
                    border: 1px solid var(--sw-download-secondary-border, rgba(255, 255, 255, 0.16));
                    color: var(--sw-download-secondary-text, #e2e8f5);
                    font-size: 0.95rem;
                    font-weight: 600;
                    text-decoration: none;
                    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
                }
                .dl-secondary-btn:hover,
                .dl-secondary-btn:focus {
                    background: var(--sw-download-secondary-hover-bg, rgba(255, 255, 255, 0.1));
                    border-color: var(--sw-download-secondary-hover-border, rgba(255, 255, 255, 0.32));
                    color: var(--sw-text-heading, #ffffff);
                    text-decoration: none;
                }
                .dl-secondary-btn svg {
                    font-size: 1.15rem;
                    color: var(--sw-download-secondary-icon, #00ffad);
                }
                .download-divider {
                    height: 1px;
                    background: var(--sw-border, rgba(255, 255, 255, 0.08));
                    margin: 2rem 0 1.5rem;
                }
                .browser-label {
                    color: var(--sw-text-muted, #8f9db8);
                    font-size: 0.85rem;
                    font-weight: 500;
                    margin: 0 0 0.85rem;
                }
                .browser-list {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 0.5rem;
                }
                .browser-chip {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    padding: 0.38rem 0.8rem;
                    border-radius: 999px;
                    background: var(--sw-download-chip-bg, rgba(21, 34, 66, 0.7));
                    border: 1px solid var(--sw-download-chip-border, rgba(255, 255, 255, 0.08));
                    color: var(--sw-download-chip-text, #d6dfef);
                    font-size: 0.85rem;
                    font-weight: 500;
                }
                @media (max-width: 575.98px) {
                    .download-main {
                        padding: 1.75rem 1rem 2.5rem;
                    }
                    .download-card {
                        padding: 2rem 1.35rem 1.75rem;
                        border-radius: 14px;
                    }
                    .download-title {
                        font-size: 1.6rem;
                    }
                    .download-subtitle {
                        font-size: 0.95rem;
                        margin-bottom: 1.5rem;
                    }
                    .dl-primary-btn,
                    .dl-secondary-btn {
                        max-width: 100%;
                    }
                    .download-divider {
                        margin: 1.5rem 0 1.25rem;
                    }
                }
            `}</style>
        </div>
    )
}

export async function getStaticPaths() {
    const paths = getAllLanguageSlugs();
    return {
        paths,
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    const fs = require('fs');
    const path = require('path');
    const matter = require("gray-matter");

    const lang = getLanguage(params.lang);

    const filepath = path.join(process.cwd(),"src", "locales", lang, "download.md");
    const text = fs.readFileSync(filepath, "utf8");
    const downloadData = matter(text);

    const indexFilePath = path.join(process.cwd(),"src", "locales", lang, "index.md");
    const indexText = fs.readFileSync(indexFilePath, "utf8");
    const metadata = matter(indexText);


    return {
        props: {
            language: lang,
            downloadData: downloadData.data,
            htmlMeta: metadata.data,
		},
	};
}

export default DownloadPage