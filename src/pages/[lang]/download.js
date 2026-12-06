import Head from 'next/head'
import React from 'react'
import { getAllLanguageSlugs, getLanguage } from '../../lib/lang';
import JQueryLib from '../../components/jquery-lib';
import BootstrapLib from '../../components/bootstrap-lib';
import LanguageMenu from '../../components/LanguageMenu';
import ENV from '../../../env.json'

function DownloadPage({ language, downloadData, htmlMeta }) {
    React.useEffect(() => {
        var checkversion = document.createElement('script');
        checkversion.type = 'text/javascript';
        checkversion.src = '/static/js/checkversion.js'
        document.head.appendChild(checkversion);
        checkversion.onload = () => { };
    }, [])

    const stylingUp = {
        visibility: "visible",
        animationDuration: "2s",
        animationDelay: "0.2s",
        animationName: "fadeInUp"
    }
    const stylingLeft = {
        visibility: "visible",
        animationDuration: "2s",
        animationDelay: "0.2s",
        animationName: "fadeInLeft"
    }

    const stylingLogo = {
        width: "100%",
        maxWidth: "50px"
    }

    return (
        <div>
            <Head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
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
                <link rel="stylesheet" href="/static/font-awesome-4.7.0/css/font-awesome.min.css" />
                <link rel="stylesheet" href="/static/css/download.css" />
                <JQueryLib />
                <BootstrapLib />
            </Head>
            <div className="row justify-content-between">
                <div className="col-2 logo-img d-flex align-items-center pl-5">
                </div>
                <div className="col-6 text-right menu-main">
                    <div className="btn font-weight-bold language-link menu-item"><LanguageMenu/></div>
                </div>
            </div>
            <div className="row mt-4">
                <div style={{ width: "100%", maxWidth: "350px", margin: "auto", }}><a className="d-block text-center" href={"/" + language}><img src="/static/img/icon.png" alt="logo" style={stylingLogo} /></a></div>

                <div className="col-md-12 mt-3">
                    <div className="wow fadeInUp animated" data-wow-duration="2s" data-wow-delay="0.2s" style={stylingUp}>
                        <h2>{downloadData.heading}</h2>
                        <p> {downloadData.message} </p>
                    </div>
                    <div className="buttons">
                        <a id="dlink" href={ENV.BASE_URL + "/download/SafeWeb-setup.exe"} className="btn btn-info btn-lg" data-wow-duration="2s" data-wow-delay="0.2s" style={stylingLeft}><i className="fa fa-windows fa-2x"></i> Download<br /> <small>{downloadData.windows.version}</small></a>
                    </div>
                    <br/>
                    <div className="wow fadeInUp animated" data-wow-duration="2s" data-wow-delay="0.2s" style={stylingUp}>
                        <p>{downloadData.windows.supports}</p>
                        <p> {downloadData.browser.message1}:
                        &nbsp;<i className="fa fa-firefox"></i> <small>{downloadData.firefox.version}</small>,
                        &nbsp;<i className="fa fa-edge"></i> <small>{downloadData.edge.version}</small>,
                        &nbsp;<i className="fa fa-chrome"></i> <small>{downloadData.chrome.version}</small>,
                        &nbsp;<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" style={{ verticalAlign: '-0.125em', display: 'inline-block' }}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.9 6.7c.5.85.46 1.9-.05 2.75l-3.4 5.8c-.45.76-1.22 1.2-2.05 1.2s-1.6-.44-2.05-1.2L5.9 11.45c-.48-.82-.2-1.88.62-2.36.82-.48 1.88-.2 2.36.62l2.52 4.3 2.52-4.3c.32-.55.88-.88 1.48-.88.58 0 1.15.3 1.5.87z"/></svg> <small>Vivaldi</small>,
                        &nbsp;<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" style={{ verticalAlign: '-0.125em', display: 'inline-block' }}><path d="M19.8 6.2l.7-1.9-2-.7-1.4.8C15.7 3.5 13.9 3 12 3s-3.7.5-5.1 1.4l-1.4-.8-2 .7.7 1.9C3.4 7.6 3 9.2 3 11c0 4.5 3.6 8.5 8.1 10.6.6.3 1.2.3 1.8 0C17.4 19.5 21 15.5 21 11c0-1.8-.4-3.4-1.2-4.8zM12 6.2c1.8 0 3.3.7 4.4 1.8l-1.2 1.4-2.1-.6L12 10.2l-1.1-1.4-2.1.6-1.2-1.4C8.7 6.9 10.2 6.2 12 6.2zm-3.8 4.4l2.2.7-.8 1.6-1.9-.6.5-1.7zm7.6 0l.5 1.7-1.9.6-.8-1.6 2.2-.7zM12 13.4l1.5 1.1-.6 1.8h-1.8l-.6-1.8 1.5-1.1zm0 3.7l1.8.8-1.8 1.5-1.8-1.5 1.8-.8z"/></svg> <small>Brave</small>
                        </p>
                    </div>
                    <div className="buttons">
                        <a id="help" href={ENV.BASE_URL + "/" + language + downloadData.instruction.url} className="btn btn-outline-warning" data-wow-duration="2s" data-wow-delay="0.2s" style={stylingLeft}><i className="fa fa-question-circle fa-2x"></i> {downloadData.instruction.message1}</a>
                    </div>
                </div>
            </div>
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