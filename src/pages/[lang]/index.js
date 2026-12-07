import Head from 'next/head'
import React from 'react'
import { getAllLanguageSlugs, getLanguage } from '../../lib/lang';
import LanguageMenu from '../../components/LanguageMenu';
import SiteLogo from '../../components/SiteLogo';
import ThemeToggle from '../../components/ThemeToggle';
import HeroIllustration from '../../components/HeroIllustration';
import { FocusEnvironmentIcon, WastedTimeIcon, RealtimeReportIcon } from '../../components/FeatureIcons';
import { BlockHarmfulIllustration, CleanStudyIllustration } from '../../components/FeatureIllustrations';
import { reCaptchaScript } from '../../lib/googleRecaptcha'
import ENV from '../../../env.json'

function IndexPage({ language, homeData, externalUrls, buildYear }) {
    const adminLang = language !== "vi" ? "en" : "vi";
    const [currentYear, setCurrentYear] = React.useState(buildYear || 2026);

    React.useEffect(() => {
        document.body.classList.remove('single', 'is-preload');
        setCurrentYear(new Date().getFullYear());
        reCaptchaScript();

        var aoScript = document.createElement('script');
        aoScript.type = 'text/javascript';
        aoScript.src = "/static/js/aos.js";
    
        document.head.appendChild(aoScript);
        aoScript.onload = () => {
            if (window.AOS) {
                window.AOS.init({});
            }
        };

        const renderFormAlert = (className, text) => {
            const formEl = document.querySelector("form");
            if (!formEl) return;
            const alertDiv = document.createElement("div");
            alertDiv.className = className;
            alertDiv.textContent = text;
            formEl.replaceChildren(alertDiv);
        };

        const submitBtn = document.getElementById("gocontact");
        const handleContactClick = (e) => {
            e.preventDefault();
            if (!window.grecaptcha) return;

            window.grecaptcha.ready(function() {
                window.grecaptcha.execute(ENV.RECAPTCHA_KEY, {action: 'contact'}).then(function(token) {
                    const formData = {
                        fullname: document.getElementById("name")?.value || "",
                        email: document.getElementById("email")?.value || "",
                        message: document.getElementById("message")?.value || "",
                        token: token,
                    };
                    fetch("/api/v1/website/contact/submit", {
                        method: "POST",
                        headers: { "Content-Type": "application/json; charset=utf-8" },
                        body: JSON.stringify(formData),
                    })
                    .then((res) => {
                        if (!res.ok) throw new Error("Request failed");
                        return res.json();
                    })
                    .then((data) => {
                        if (data.error == 0) {
                            renderFormAlert("alert alert-success", data.message || "");
                        } else {
                            renderFormAlert("alert alert-danger", data.message || "");
                        }
                    })
                    .catch(() => {
                        renderFormAlert("alert alert-danger", "Could not reach server, please try again later.");
                    });
                });
            });
        };

        if (submitBtn) {
            submitBtn.addEventListener("click", handleContactClick);
        }

        return () => {
            if (submitBtn) {
                submitBtn.removeEventListener("click", handleContactClick);
            }
        };
    }, [])

    const stylingImg1 = {
        width: "250px",
        height: "250px",
    }

    const stylingImg2 = {
        width: "250px",
        height: "350px",
    }
    
    return (
      <div className="home-page">
        <Head>
            <meta charSet="UTF-8" />
            <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
            <title>{homeData.title}</title>

            <meta name="description" content={homeData.meta.description} />
    
            <meta itemProp="name" content={homeData.title}/>
            <meta itemProp="description" content={homeData.meta.description}/>
            <meta itemProp="image" content={ENV.BASE_URL + homeData.meta.image}/>

            <meta property="og:type" content="website"/>
            <meta property="og:url" content={ENV.BASE_URL + "/" + language + "/"}/>
            <meta property="og:title" content={homeData.title}/>
            <meta property="og:description" content={homeData.meta.description}/>
            <meta property="og:image" content={ENV.BASE_URL + homeData.meta.image}/>

            <meta property="twitter:card" content="summary_large_image"/>
            <meta property="twitter:url" content={ENV.BASE_URL + "/" + language + "/"}/>
            <meta property="twitter:title" content={homeData.title}/>
            <meta property="twitter:description" content={homeData.meta.description}/>
            <meta property="twitter:image" content={ENV.BASE_URL + homeData.meta.image}/>
            
            <link rel="icon" href="/favicon.ico" sizes="32x32" type="image/png"/>
            <link rel="stylesheet" href="/static/css/custom.css"/>
            <link rel="stylesheet" href="/static/css/bootstrap.min.css"/>
            {/* <link rel="stylesheet" href="/static/font-awesome-4.7.0/css/font-awesome.min.css"/> */}
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg==" crossorigin="anonymous" referrerpolicy="no-referrer" />
            <link rel="stylesheet" href="/static/css/aos.css"></link>
            <script type="text/javascript" src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
        </Head>

    <div className="top-lighthouse">
    <header className="px-3 px-md-5 py-2">
        <div className="home-header-inner">
            <div className="logo-img">
                <SiteLogo href={"/" + language + "/"} />
            </div>
            <div className="auth-actions">
                <a href={externalUrls.SignUp + "?lang=" + adminLang} className="btn my-2 font-weight-bold atlas-cta cta-blue menu-item signUp">{homeData.header.button2}</a>
                <a href={externalUrls.SignIn + "?lang=" + adminLang} className="btn my-2 font-weight-bold atlas-cta cta-white menu-item signIn">{homeData.header.button1}</a>
            </div>
            <div className="header-lang">
                <ThemeToggle lang={language} />
                <div className="btn font-weight-bold language-link menu-item"><LanguageMenu/></div>
            </div>
        </div>
    </header>
    </div>
    <div className="jumbotron jumbotron-fluid" id="banner">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-7 text-center text-lg-left">
                    <h1 data-aos="fade" data-aos-easing="linear" data-aos-duration="1000" data-aos-once="true" className="display-3 text-white font-weight-bold my-4">
                        {homeData.header.part1}<br/>{homeData.header.part2}
                    </h1>
                    <p data-aos="fade" data-aos-easing="linear" data-aos-duration="1000" data-aos-once="true" className="lead text-white my-4 hero-lead">
                        {homeData.header.part3}<br/> {homeData.header.part4}
                    </p>
                    <a href={"/" + language + "/download"} target="_blank" data-aos="fade" data-aos-easing="linear" data-aos-duration="1000" data-aos-once="true" className="btn my-4 font-weight-bold atlas-cta cta-green">{homeData.header.button3}</a>
                </div>
                <div className="col-lg-5 mt-4 mt-lg-0" data-aos="fade-left" data-aos-duration="1000" data-aos-once="true">
                    <HeroIllustration />
                </div>
            </div>
        </div>
    </div>
    <style jsx>{`
    .home-page {
        width: 100%;
        overflow-x: hidden;
    }
    #banner {
        position: relative;
        overflow: hidden;
        background-color: #131d33;
        background-image:
            radial-gradient(ellipse 60% 55% at 82% 45%, rgba(0, 255, 173, 0.14), transparent 70%),
            radial-gradient(ellipse 50% 50% at 15% 80%, rgba(56, 189, 248, 0.12), transparent 68%),
            radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px),
            linear-gradient(135deg, #1b2844 0%, #131d33 55%, #0d1526 100%);
        background-size: 100% 100%, 100% 100%, 28px 28px, 100% 100%;
        background-position: center, center, 0 0, center;
    }
    :global(html[data-theme="dark"]) #banner {
        background-color: #0b1220;
        background-image:
            radial-gradient(ellipse 60% 55% at 82% 45%, rgba(0, 255, 173, 0.12), transparent 70%),
            radial-gradient(ellipse 50% 50% at 15% 80%, rgba(56, 189, 248, 0.1), transparent 68%),
            radial-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px),
            linear-gradient(135deg, #0f172a 0%, #0d1629 55%, #09101d 100%);
    }
    #banner h1 {
        font-size: clamp(2.1rem, 3.6vw, 3.4rem);
        line-height: 1.22;
        letter-spacing: -0.015em;
    }
    #banner .hero-lead {
        color: rgba(226, 232, 240, 0.9) !important;
        line-height: 1.65;
        max-width: 560px;
    }
    @media (max-width: 991.98px) {
        #banner .hero-lead {
            margin-left: auto;
            margin-right: auto;
        }
    }
    @media (min-width: 768px) {
        #banner {
            display: flex;
            align-items: center;
            min-height: calc(100vh - 76px);
            min-height: calc(100dvh - 76px);
            padding-top: 3rem;
            padding-bottom: 4rem;
        }
        #banner h1 {
            margin-top: 0 !important;
        }
    }
    .top-lighthouse {
        background: var(--sw-header-bg, #26314a);
    }
    .home-header-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: nowrap;
        gap: 0.75rem;
    }
    .logo-img {
        display: flex;
        align-items: center;
        margin-right: auto;
        order: 1;
    }
    .auth-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        order: 2;
    }
    .header-lang {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        order: 3;
    }
    .header-lang > :global(.language-link) {
        padding: 0;
        border: 0;
    }
    @media screen and (max-width: 991.98px) and (min-width: 768px) {
        .auth-actions :global(.atlas-cta) {
            padding: 8px 18px !important;
            font-size: 0.9rem;
        }
    }
    @media screen and (max-width: 767.98px) {
        .home-header-inner {
            flex-wrap: wrap;
            row-gap: 0.6rem;
        }
        .header-lang {
            order: 2;
        }
        .auth-actions {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: 0.75rem;
            padding-top: 0.5rem;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .auth-actions :global(.menu-item) {
            flex: 1 1 0;
            max-width: 165px;
            margin: 0 !important;
            padding: 9px 14px !important;
            text-align: center;
        }
        .auth-actions :global(.signIn) {
            border: 1px solid rgba(255, 255, 255, 0.22);
        }
    }
    `}</style>

    <div className="container my-5 py-2">
        <h2 className="text-center font-weight-bold my-5">{homeData.topic.head}</h2>
        <div className="row">
            <div data-aos="fade-up" data-aos-delay="0" data-aos-duration="1000" data-aos-once="true" className="col-md-4 text-center mb-4 mb-md-0">
                <div className="about-img">
                    <FocusEnvironmentIcon />
                </div>
                <h4>{homeData.topic.part1}</h4>
                <p>{homeData.topic.message1}</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000" data-aos-once="true" className="col-md-4 text-center mb-4 mb-md-0">
                <div className="about-img">
                    <WastedTimeIcon />
                </div>
                <h4>{homeData.topic.part2}</h4>
                <p>{homeData.topic.message2}</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="400" data-aos-duration="1000" data-aos-once="true" className="col-md-4 text-center">
                <div className="about-img">
                    <RealtimeReportIcon />
                </div>
                <h4>{homeData.topic.part3}</h4>
                <p>{homeData.topic.message3}</p>
            </div>
        </div>
    </div>

    <div className="jumbotron jumbotron-fluid feature" id="feature-begin">
        <div className="container my-5">
            <div className="row justify-content-between text-center text-md-left">
                <div data-aos="fade-right" data-aos-duration="1000" data-aos-once="true" className="col-md-6">
                    <h2 className="font-weight-bold">{homeData.feature.part1.head}</h2>
                    <p className="my-4">{homeData.feature.part1.message}<br/>{homeData.feature.part1.detail}</p>
                    <a href={"/" + language + "/" + homeData.feature.part1.url} className="btn my-4 font-weight-bold atlas-cta cta-blue">{homeData.feature.part1.button}</a>
                </div>
                <div data-aos="fade-left" data-aos-duration="1000" data-aos-once="true" className="col-md-6 align-self-center mt-4 mt-md-0">
                    <BlockHarmfulIllustration />
                </div>
            </div>
        </div>
    </div>

    <div className="jumbotron jumbotron-fluid feature" id="feature-mid">
        <div className="container">
            <div className="row justify-content-between text-center text-md-left">
                <div data-aos="fade-left" data-aos-duration="1000" data-aos-once="true" className="col-md-6 flex-md-last">
                    <h2 className="font-weight-bold">{homeData.feature.part2.head}</h2>
                    <p className="my-4">{homeData.feature.part2.message}<br/>{homeData.feature.part2.detail}</p>
                    <a href={"/" + language + "/" + homeData.feature.part2.url} className="btn my-4 font-weight-bold atlas-cta cta-blue">{homeData.feature.part2.button}</a>
                </div>
                <div data-aos="fade-right" data-aos-duration="1000" data-aos-once="true" className="col-md-6 align-self-center flex-md-first mt-4 mt-md-0">
                    <CleanStudyIllustration />
                </div>
            </div>
        </div>
    </div>

    <div className="container my-5 py-2" id="price-table">
        <h2 className="text-center font-weight-bold d-block mb-3"><a href="#price-table">{homeData.payment.title}</a></h2>
        {/* <div className="toggle d-flex justify-content-center">
            <div className="toggle-main d-flex align-items-center">
                <div><span id="monthly">{homeData.payment.monthly}</span> </div>
                <div className="toggle-btn ml-3 mr-3 mt-3">
                    <input type="checkbox" className="switch" id="checkbox" />
                    <label className="sub" id="sub" htmlFor="checkbox">
                    <div className="circle"></div>
                    </label>
                </div>
                <div> <span id="yearly">{homeData.payment.yearly}</span></div>
            </div>
        </div> */}
        <div className="row">
            <div data-aos="fade-right" data-aos-delay="200" data-aos-duration="1000" data-aos-once="true" className="col-md-4 text-center py-4 mt-5">
                <h4 className="my-4">{homeData.payment.free.type}</h4>
                <p className="font-weight-bold"><span className="display-4 font-weight-bold">{homeData.payment.free.price}</span></p>
                <p className='font-weight-bold'>(<span id='free-period'>{homeData.payment.monthly}</span>)</p>
                <ul className="list-unstyled">
                    <li>{homeData.payment.free.service1}</li>
                    <li>{homeData.payment.free.service2}</li>
                    <li>{homeData.payment.free.service3}</li>
                    <li>{homeData.payment.free.service4}</li>
                    <li>{homeData.payment.free.service5}</li>
                    <li>{homeData.payment.free.service6}</li>
                </ul>
                <a href={externalUrls.SignUp} className="btn my-4 font-weight-bold atlas-cta cta-ghost">{homeData.payment.free.button}</a>
            </div>
            <div data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" className="col-md-4 text-center py-4 mt-5 rounded" id="price-table__premium">
            <h4 className="my-4">{homeData.payment.standard.type}</h4>
                <p className="font-weight-bold"><span id="standard-price" className="display-4 font-weight-bold">{homeData.payment.standard.price}</span></p>
                <p className='font-weight-bold'>(<span id='standard-period'>{homeData.payment.monthly}</span>)</p>
                <ul className="list-unstyled">
                    <li>{homeData.payment.standard.service1}</li>
                    <li>{homeData.payment.standard.service2}</li>
                    <li>{homeData.payment.standard.service3}</li>
                    <li>{homeData.payment.standard.service4}</li>
                    <li>{homeData.payment.standard.service5}</li>
                    <li>{homeData.payment.standard.service6}</li>
                </ul>
                <a href={externalUrls.SignUp} target="_blank" className="btn my-4 font-weight-bold atlas-cta cta-green">{homeData.payment.standard.button}</a>
            </div>
            <div data-aos="fade-left" data-aos-delay="200" data-aos-duration="1000" data-aos-once="true" className="col-md-4 text-center py-4 mt-5">
            <h4 className="my-4">{homeData.payment.premium.type}</h4>
                <p className="font-weight-bold"><span id="preminum-price" className="display-4 font-weight-bold">{homeData.payment.premium.price}</span></p>
                <p className='font-weight-bold'>(<span id='preminum-period'>{homeData.payment.monthly}</span>)</p>
                <ul className="list-unstyled">
                    <li>{homeData.payment.premium.service1}</li>
                    <li>{homeData.payment.premium.service2}</li>
                    <li>{homeData.payment.premium.service3}</li>
                    <li>{homeData.payment.premium.service4}</li>
                    <li>{homeData.payment.premium.service5}</li>
                    <li>{homeData.payment.premium.service6}</li>
                </ul>
                <a href={externalUrls.SignUp} target="_blank" className="btn my-4 font-weight-bold atlas-cta cta-ghost">{homeData.payment.premium.button}</a>
            </div>
        </div>
    </div>

    <div className="jumbotron jumbotron-fluid" id="contact">
        <div className="container my-5">
            <div className="row justify-content-between">
                <div className="col-md-6 text-white">
                    <h2 className="font-weight-bold">{homeData.footer.title}</h2>
                    <p className="my-4">
                        {homeData.footer.part1}<br/>{homeData.footer.part2}
                    </p>
                    <ul className="list-unstyled">
                        <li>{homeData.footer.part3} : {homeData.footer.company}</li>
                        <li>{homeData.footer.part4} : {homeData.footer.taxcode}</li>
                        <li>{homeData.footer.part5} : {homeData.footer.address}</li>
                        <li>{homeData.footer.part6} : {homeData.footer.email}</li>
                    </ul>
                </div>
                <div className="col-md-6">
                    <form>
                    	<div className="row">
	                        <div className="form-group col-md-6">
	                            <label htmlFor="name">{homeData.submit.name}</label>
	                            <input type="text" className="form-control" id="name" />
	                        </div>
	                        <div className="form-group col-md-6">
	                            <label htmlFor="email">{homeData.submit.email}</label>
	                            <input type="email" className="form-control" id="email" />
	                        </div>
	                    </div>
	                    <div className="form-group">
	                        <label htmlFor="message">{homeData.submit.message}</label>
	                        <textarea className="form-control" id="message" rows="3"></textarea>
	                    </div>
                        <button type="submit" className="btn font-weight-bold atlas-cta atlas-cta-wide cta-green my-3" id="gocontact">{homeData.submit.button}</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
    <style jsx>{`
    #contact {
        position: relative;
        overflow: hidden;
        background-color: #131d33;
        background-image:
            radial-gradient(ellipse 55% 60% at 15% 25%, rgba(0, 255, 173, 0.12), transparent 68%),
            radial-gradient(ellipse 50% 60% at 88% 75%, rgba(56, 189, 248, 0.12), transparent 70%),
            linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px),
            linear-gradient(145deg, #1b2844 0%, #131d33 55%, #0e1628 100%);
        background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px, 100% 100%;
        background-position: center;
        border-top: 1px solid rgba(148, 163, 184, 0.14);
    }
    :global(html[data-theme="dark"]) #contact {
        background-color: #0b1220;
        background-image:
            radial-gradient(ellipse 55% 60% at 15% 25%, rgba(0, 255, 173, 0.1), transparent 68%),
            radial-gradient(ellipse 50% 60% at 88% 75%, rgba(56, 189, 248, 0.1), transparent 70%),
            linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px),
            linear-gradient(145deg, #0f172a 0%, #0d1629 55%, #09101d 100%);
    }
    #contact :global(.form-control) {
        background: rgba(15, 23, 42, 0.45);
        border: 1px solid rgba(0, 255, 173, 0.45);
        border-radius: 8px;
        color: #f8fafc;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
    }
    #contact :global(.form-control:focus) {
        background: rgba(15, 23, 42, 0.72);
        border-color: #00ffad;
        box-shadow: 0 0 0 3px rgba(0, 255, 173, 0.18);
        color: #ffffff;
    }
    `}</style>

    <div className="jumbotron jumbotron-fluid" id="copyright">
        <div className="container">
            <div className="row justify-content-between">
            	<div className="col-md-6 text-white align-self-center text-center text-md-left my-2">
                    Copyright © 2021-{currentYear} SafeWeb.
                    <br/>
                    <a href={"/" + language + "/privacy-policy/"}>Privacy Policy</a>, <a href={"/" + language + "/eula/"}>EULA</a>
                </div>
                <div className="col-md-6 align-self-center text-center text-md-right my-2" id="social-media">
                    <a href="https://www.facebook.com/groups/safewebapp" className="d-inline-block text-center ml-2">
                        <i className="fa-solid fa-user-group"></i>
                    </a>
                    <a href="https://www.facebook.com/safeweb.app.vn" className="d-inline-block text-center ml-2">
                        <i className="fa-brands fa-facebook-f"></i>
                    </a>
                    <a href="https://x.com/SafeWeb_app" className="d-inline-block text-center ml-2">
                        <i className="fa-brands fa-x-twitter"></i>
                    </a>
                    <a href="https://www.youtube.com/channel/UC9t4hpAS5jSzPfD2JIIEvrw" className="d-inline-block text-center ml-2">
                        <i className="fa-brands fa-youtube"></i>
                    </a>
                    <a href="mailto:qa@safeweb.app" className="d-inline-block text-center ml-2">
                        <i className="fa-solid fa-envelope"></i>
                    </a>
                </div>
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

    const filepath = path.join(process.cwd(),"src", "locales", lang, "index.md");
    const text = fs.readFileSync(filepath, "utf8");
    const homepageData = matter(text);
    
    const ENV = require('../../../env.json');
    const externalUrls = {
        "SignIn": ENV.SIGN_IN_URL,
        "SignUp": ENV.SIGN_UP_URL
    };

    return {
		props: {
            language: lang,
            homeData: homepageData.data,
            externalUrls: externalUrls,
            buildYear: new Date().getFullYear(),
		},
	};
}

export default IndexPage


