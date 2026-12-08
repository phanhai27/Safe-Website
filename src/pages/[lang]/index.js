import Head from 'next/head'
import React from 'react'
import { getAllLanguageSlugs, getLanguage } from '../../lib/lang';
import LanguageMenu from '../../components/LanguageMenu';
import SiteLogo from '../../components/SiteLogo';
import ThemeToggle from '../../components/ThemeToggle';
import { FocusEnvironmentIcon, WastedTimeIcon, RealtimeReportIcon } from '../../components/FeatureIcons';
import { reCaptchaScript } from '../../lib/googleRecaptcha'
import ENV from '../../../env.json'

const CONTACT_MESSAGES = {
    vi: {
        nameRequired: "Vui lòng nhập họ và tên.",
        emailRequired: "Vui lòng nhập địa chỉ email.",
        emailInvalid: "Địa chỉ email không đúng định dạng.",
        messageRequired: "Vui lòng nhập nội dung.",
        recaptchaError: "Không thể xác thực bảo mật, vui lòng tải lại trang và thử lại.",
        networkError: "Không thể kết nối máy chủ, vui lòng thử lại sau.",
        sending: "Đang gửi...",
        recaptchaNoticePrefix: "Trang web được bảo vệ bởi reCAPTCHA và tuân theo ",
        privacyPolicy: "Chính sách quyền riêng tư",
        recaptchaNoticeAnd: " cùng ",
        termsOfService: "Điều khoản dịch vụ",
        recaptchaNoticeSuffix: " của Google.",
    },
    en: {
        nameRequired: "Please enter your name.",
        emailRequired: "Please enter your email address.",
        emailInvalid: "Please enter a valid email address.",
        messageRequired: "Please enter your message.",
        recaptchaError: "Security verification unavailable. Please reload and try again.",
        networkError: "Could not reach server, please try again later.",
        sending: "Sending...",
        recaptchaNoticePrefix: "This site is protected by reCAPTCHA and the Google ",
        privacyPolicy: "Privacy Policy",
        recaptchaNoticeAnd: " and ",
        termsOfService: "Terms of Service",
        recaptchaNoticeSuffix: " apply.",
    },
    zh: {
        nameRequired: "请输入您的姓名。",
        emailRequired: "请输入您的电子邮箱地址。",
        emailInvalid: "电子邮箱格式不正确。",
        messageRequired: "请输入留言内容。",
        recaptchaError: "安全验证暂不可用，请刷新页面后重试。",
        networkError: "无法连接服务器，请稍后再试。",
        sending: "发送中...",
        recaptchaNoticePrefix: "本网站受 reCAPTCHA 保护，适用 Google 的",
        privacyPolicy: "隐私政策",
        recaptchaNoticeAnd: "和",
        termsOfService: "服务条款",
        recaptchaNoticeSuffix: "。",
    },
    ja: {
        nameRequired: "お名前を入力してください。",
        emailRequired: "メールアドレスを入力してください。",
        emailInvalid: "正しいメールアドレス形式で入力してください。",
        messageRequired: "お問い合わせ内容を入力してください。",
        recaptchaError: "セキュリティ認証が利用できません。ページを再読み込みして再試行してください。",
        networkError: "サーバーに接続できませんでした。しばらくしてからもう一度お試しください。",
        sending: "送信中...",
        recaptchaNoticePrefix: "このサイトは reCAPTCHA によって保護されており、Google の",
        privacyPolicy: "プライバシーポリシー",
        recaptchaNoticeAnd: "および",
        termsOfService: "利用規約",
        recaptchaNoticeSuffix: "が適用されます。",
    },
};

const OG_LOCALES = {
    en: "en_US",
    vi: "vi_VN",
    zh: "zh_CN",
    ja: "ja_JP",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function IndexPage({ language, homeData, externalUrls, buildYear }) {
    const adminLang = language !== "vi" ? "en" : "vi";
    const pageRef = React.useRef(null);
    const headerRef = React.useRef(null);
    const [currentYear, setCurrentYear] = React.useState(buildYear || 2026);
    const [contactForm, setContactForm] = React.useState({ name: "", email: "", message: "" });
    const [contactErrors, setContactErrors] = React.useState({ name: "", email: "", message: "" });
    const [contactStatus, setContactStatus] = React.useState({ type: null, message: "" });
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const validationMsg = CONTACT_MESSAGES[language] || CONTACT_MESSAGES.en;

    const validateField = (field, value) => {
        const trimmed = value.trim();
        if (field === "name") {
            return trimmed ? "" : validationMsg.nameRequired;
        }
        if (field === "email") {
            if (!trimmed) return validationMsg.emailRequired;
            return EMAIL_REGEX.test(trimmed) ? "" : validationMsg.emailInvalid;
        }
        if (field === "message") {
            return trimmed ? "" : validationMsg.messageRequired;
        }
        return "";
    };

    const handleFieldChange = (field) => (e) => {
        const value = e.target.value;
        setContactForm((prev) => ({ ...prev, [field]: value }));
        if (contactErrors[field]) {
            setContactErrors((prev) => ({ ...prev, [field]: "" }));
        }
        if (contactStatus.type === "error") {
            setContactStatus({ type: null, message: "" });
        }
    };

    const handleFieldBlur = (field) => (e) => {
        const error = validateField(field, e.target.value);
        setContactErrors((prev) => ({ ...prev, [field]: error }));
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        const nextErrors = {
            name: validateField("name", contactForm.name),
            email: validateField("email", contactForm.email),
            message: validateField("message", contactForm.message),
        };
        setContactErrors(nextErrors);

        const firstInvalidField = ["name", "email", "message"].find((field) => nextErrors[field]);
        if (firstInvalidField) {
            setContactStatus({ type: null, message: "" });
            document.getElementById(firstInvalidField)?.focus();
            return;
        }

        setIsSubmitting(true);
        setContactStatus({ type: null, message: "" });

        try {
            const grecaptcha = window.grecaptcha || (await reCaptchaScript());
            if (!grecaptcha) {
                setContactStatus({ type: "error", message: validationMsg.recaptchaError });
                setIsSubmitting(false);
                return;
            }

            grecaptcha.ready(() => {
                grecaptcha.execute(ENV.RECAPTCHA_KEY, { action: "contact" }).then((token) => {
                    const formData = {
                        fullname: contactForm.name.trim(),
                        email: contactForm.email.trim(),
                        message: contactForm.message.trim(),
                        token: token,
                    };
                    return fetch("/api/v1/website/contact/submit", {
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
                            setContactStatus({ type: "success", message: data.message || "Success" });
                            setContactForm({ name: "", email: "", message: "" });
                            setContactErrors({ name: "", email: "", message: "" });
                        } else {
                            setContactStatus({ type: "error", message: data.message || validationMsg.networkError });
                        }
                    });
                }).catch(() => {
                    setContactStatus({ type: "error", message: validationMsg.networkError });
                }).finally(() => {
                    setIsSubmitting(false);
                });
            });
        } catch {
            setContactStatus({ type: "error", message: validationMsg.recaptchaError });
            setIsSubmitting(false);
        }
    };

    React.useEffect(() => {
        document.body.classList.remove('single', 'is-preload');
        setCurrentYear(new Date().getFullYear());

        var aoScript = document.createElement('script');
        aoScript.type = 'text/javascript';
        aoScript.src = "/static/js/aos.js";
    
        document.head.appendChild(aoScript);
        aoScript.onload = () => {
            if (window.AOS) {
                window.AOS.init({});
            }
        };

        var contactEl = document.getElementById('contact');
        if (contactEl && typeof window.IntersectionObserver === 'function') {
            var contactObserver = new window.IntersectionObserver(
                (entries) => {
                    if (entries.some((entry) => entry.isIntersecting)) {
                        reCaptchaScript().catch(() => {});
                        contactObserver.disconnect();
                    }
                },
                { rootMargin: '250px 0px' }
            );
            contactObserver.observe(contactEl);
            return () => contactObserver.disconnect();
        }
    }, [])

    React.useEffect(() => {
        const pageEl = pageRef.current;
        const headerEl = headerRef.current;
        if (!pageEl || !headerEl) return undefined;

        const syncHeaderHeight = () => {
            pageEl.style.setProperty('--sw-header-height', `${headerEl.offsetHeight}px`);
        };
        syncHeaderHeight();

        if (typeof window.ResizeObserver === 'function') {
            const resizeObserver = new window.ResizeObserver(syncHeaderHeight);
            resizeObserver.observe(headerEl);
            return () => resizeObserver.disconnect();
        }

        window.addEventListener('resize', syncHeaderHeight);
        return () => window.removeEventListener('resize', syncHeaderHeight);
    }, []);

    const pageUrl = ENV.BASE_URL + "/" + language + "/";
    const ogImageUrl = ENV.BASE_URL + homeData.meta.image;
    const ogLocale = OG_LOCALES[language] || "en_US";

    return (
      <div className="home-page" ref={pageRef}>
        <Head>
            <meta charSet="UTF-8" />
            <title>{homeData.title}</title>

            <meta name="description" content={homeData.meta.description} />
            <link rel="canonical" href={pageUrl} />
    
            <meta itemProp="name" content={homeData.title}/>
            <meta itemProp="description" content={homeData.meta.description}/>
            <meta itemProp="image" content={ogImageUrl}/>

            <meta property="og:type" content="website"/>
            <meta property="og:site_name" content="SafeWeb"/>
            <meta property="og:locale" content={ogLocale}/>
            <meta property="og:url" content={pageUrl}/>
            <meta property="og:title" content={homeData.title}/>
            <meta property="og:description" content={homeData.meta.description}/>
            <meta property="og:image" content={ogImageUrl}/>
            <meta property="og:image:secure_url" content={ogImageUrl}/>
            <meta property="og:image:type" content="image/png"/>
            <meta property="og:image:width" content="1200"/>
            <meta property="og:image:height" content="630"/>
            <meta property="og:image:alt" content={homeData.title}/>

            <meta name="twitter:card" content="summary_large_image"/>
            <meta name="twitter:url" content={pageUrl}/>
            <meta name="twitter:title" content={homeData.title}/>
            <meta name="twitter:description" content={homeData.meta.description}/>
            <meta name="twitter:image" content={ogImageUrl}/>
            <meta name="twitter:image:alt" content={homeData.title}/>
            
            <link rel="icon" href="/favicon.ico" sizes="32x32" type="image/png"/>
            <link rel="stylesheet" href="/static/css/custom.css"/>
            <link rel="stylesheet" href="/static/css/bootstrap.min.css"/>
            <link rel="stylesheet" href="/static/css/aos.css"></link>
        </Head>

    <div className="top-lighthouse" ref={headerRef}>
    <header className="px-3 px-md-5 py-2">
        <div className="home-header-inner">
            <div className="logo-img">
                <SiteLogo href={"/" + language + "/"} />
            </div>
            <div className="auth-actions">
                <a href={externalUrls.SignUp + "?lang=" + adminLang} className="btn my-2 font-weight-bold atlas-cta header-cta-signup menu-item signUp">{homeData.header.button2}</a>
                <a href={externalUrls.SignIn + "?lang=" + adminLang} className="btn my-2 font-weight-bold atlas-cta cta-white menu-item signIn">{homeData.header.button1}</a>
            </div>
            <div className="header-lang">
                <ThemeToggle lang={language} />
                <div className="language-link"><LanguageMenu/></div>
            </div>
        </div>
    </header>
    </div>

    <section className="jumbotron jumbotron-fluid" id="banner">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-7 text-center text-lg-left">
                    <h1 className="display-3 text-white font-weight-bold my-4">
                        {homeData.header.part1}<br/>{homeData.header.part2}
                    </h1>
                    <p className="lead text-white my-4 hero-lead">
                        {homeData.header.part3}<br/> {homeData.header.part4}
                    </p>
                    <a href={"/" + language + "/download"} target="_blank" className="btn my-4 font-weight-bold atlas-cta cta-green">{homeData.header.button3}</a>
                </div>
                <div className="col-lg-5 mt-4 mt-lg-0">
                    <img
                        src="/static/img/hero-safe-internet.webp"
                        alt={homeData.header.part1}
                        width={960}
                        height={717}
                        fetchPriority="high"
                        decoding="async"
                        className="sw-hero-media mx-auto d-block"
                    />
                </div>
            </div>
        </div>
    </section>

    <section className="sw-section sw-key-features" id="key-features">
        <div className="container">
            <div className="sw-section-header text-center">
                <span className="sw-accent-bar sw-accent-bar--center" aria-hidden="true"></span>
                <h2 className="sw-section-title font-weight-bold">{homeData.topic.head}</h2>
            </div>
            <div className="row">
                <div data-aos="fade-up" data-aos-delay="0" data-aos-duration="1000" data-aos-once="true" className="col-md-4 mb-4 mb-md-0 d-flex">
                    <div className="sw-feature-card text-center">
                        <div className="about-img">
                            <FocusEnvironmentIcon />
                        </div>
                        <h4 className="sw-card-title">{homeData.topic.part1}</h4>
                        <p className="sw-card-desc">{homeData.topic.message1}</p>
                    </div>
                </div>
                <div data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000" data-aos-once="true" className="col-md-4 mb-4 mb-md-0 d-flex">
                    <div className="sw-feature-card text-center">
                        <div className="about-img">
                            <WastedTimeIcon />
                        </div>
                        <h4 className="sw-card-title">{homeData.topic.part2}</h4>
                        <p className="sw-card-desc">{homeData.topic.message2}</p>
                    </div>
                </div>
                <div data-aos="fade-up" data-aos-delay="400" data-aos-duration="1000" data-aos-once="true" className="col-md-4 d-flex">
                    <div className="sw-feature-card text-center">
                        <div className="about-img">
                            <RealtimeReportIcon />
                        </div>
                        <h4 className="sw-card-title">{homeData.topic.part3}</h4>
                        <p className="sw-card-desc">{homeData.topic.message3}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section className="jumbotron jumbotron-fluid feature sw-section" id="feature-begin">
        <div className="container">
            <div className="row align-items-center justify-content-between text-center text-md-left">
                <div data-aos="fade-right" data-aos-duration="1000" data-aos-once="true" className="col-md-6 pr-md-5">
                    <span className="sw-accent-bar sw-accent-bar--responsive" aria-hidden="true"></span>
                    <h2 className="sw-section-title font-weight-bold">{homeData.feature.part1.head}</h2>
                    <p className="sw-feature-copy my-4">
                        {homeData.feature.part1.message}
                        <br/><br/>
                        {homeData.feature.part1.detail}
                    </p>
                    <a href={"/" + language + "/" + homeData.feature.part1.url} className="btn mt-2 font-weight-bold atlas-cta cta-blue">{homeData.feature.part1.button}</a>
                </div>
                <div data-aos="fade-left" data-aos-duration="1000" data-aos-once="true" className="col-md-6 align-self-center mt-5 mt-md-0">
                    <img
                        src="/static/img/safe-kid-shield.webp"
                        alt={homeData.feature.part1.head}
                        width={960}
                        height={644}
                        loading="lazy"
                        decoding="async"
                        className="sw-feature-media mx-auto d-block"
                    />
                </div>
            </div>
        </div>
    </section>

    <section className="jumbotron jumbotron-fluid feature sw-section" id="feature-mid">
        <div className="container">
            <div className="row align-items-center justify-content-between text-center text-md-left">
                <div data-aos="fade-left" data-aos-duration="1000" data-aos-once="true" className="col-md-6 flex-md-last pl-md-5">
                    <span className="sw-accent-bar sw-accent-bar--responsive" aria-hidden="true"></span>
                    <h2 className="sw-section-title font-weight-bold">{homeData.feature.part2.head}</h2>
                    <p className="sw-feature-copy my-4">
                        {homeData.feature.part2.message}
                        <br/><br/>
                        {homeData.feature.part2.detail}
                    </p>
                    <a href={"/" + language + "/" + homeData.feature.part2.url} className="btn mt-2 font-weight-bold atlas-cta cta-blue">{homeData.feature.part2.button}</a>
                </div>
                <div data-aos="fade-right" data-aos-duration="1000" data-aos-once="true" className="col-md-6 align-self-center flex-md-first mt-5 mt-md-0">
                    <img
                        src="/static/img/kid-focus-study.webp"
                        alt={homeData.feature.part2.head}
                        width={960}
                        height={644}
                        loading="lazy"
                        decoding="async"
                        className="sw-feature-media mx-auto d-block"
                    />
                </div>
            </div>
        </div>
    </section>

    <section className="sw-section sw-pricing-section" id="price-table">
        <div className="container">
            <div className="sw-section-header text-center">
                <span className="sw-accent-bar sw-accent-bar--center" aria-hidden="true"></span>
                <h2 className="sw-section-title font-weight-bold d-block">
                    <a href="#price-table">{homeData.payment.title}</a>
                </h2>
            </div>
            <div className="row align-items-stretch">
                <div data-aos="fade-right" data-aos-delay="150" data-aos-duration="1000" data-aos-once="true" className="col-md-4 mb-4 mb-md-0 d-flex">
                    <div className="sw-price-card text-center">
                        <h4 className="sw-price-tier">{homeData.payment.free.type}</h4>
                        <div className="sw-price-value">
                            <span className="sw-price-amount font-weight-bold">{homeData.payment.free.price}</span>
                        </div>
                        <p className="sw-price-period">(<span id="free-period">{homeData.payment.monthly}</span>)</p>
                        <ul className="list-unstyled sw-price-list">
                            <li>{homeData.payment.free.service1}</li>
                            <li>{homeData.payment.free.service2}</li>
                            <li>{homeData.payment.free.service3}</li>
                            <li>{homeData.payment.free.service4}</li>
                            <li>{homeData.payment.free.service5}</li>
                            <li>{homeData.payment.free.service6}</li>
                        </ul>
                        <a href={externalUrls.SignUp} className="btn mt-auto font-weight-bold atlas-cta cta-ghost sw-price-cta">{homeData.payment.free.button}</a>
                    </div>
                </div>
                <div data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" className="col-md-4 mb-4 mb-md-0 d-flex">
                    <div className="sw-price-card sw-price-card--featured text-center" id="price-table__premium">
                        <h4 className="sw-price-tier">{homeData.payment.standard.type}</h4>
                        <div className="sw-price-value">
                            <span id="standard-price" className="sw-price-amount font-weight-bold">{homeData.payment.standard.price}</span>
                        </div>
                        <p className="sw-price-period">(<span id="standard-period">{homeData.payment.monthly}</span>)</p>
                        <ul className="list-unstyled sw-price-list">
                            <li>{homeData.payment.standard.service1}</li>
                            <li>{homeData.payment.standard.service2}</li>
                            <li>{homeData.payment.standard.service3}</li>
                            <li>{homeData.payment.standard.service4}</li>
                            <li>{homeData.payment.standard.service5}</li>
                            <li>{homeData.payment.standard.service6}</li>
                        </ul>
                        <a href={externalUrls.SignUp} target="_blank" className="btn mt-auto font-weight-bold atlas-cta cta-green sw-price-cta">{homeData.payment.standard.button}</a>
                    </div>
                </div>
                <div data-aos="fade-left" data-aos-delay="150" data-aos-duration="1000" data-aos-once="true" className="col-md-4 d-flex">
                    <div className="sw-price-card text-center">
                        <h4 className="sw-price-tier">{homeData.payment.premium.type}</h4>
                        <div className="sw-price-value">
                            <span id="preminum-price" className="sw-price-amount font-weight-bold">{homeData.payment.premium.price}</span>
                        </div>
                        <p className="sw-price-period">(<span id="preminum-period">{homeData.payment.monthly}</span>)</p>
                        <ul className="list-unstyled sw-price-list">
                            <li>{homeData.payment.premium.service1}</li>
                            <li>{homeData.payment.premium.service2}</li>
                            <li>{homeData.payment.premium.service3}</li>
                            <li>{homeData.payment.premium.service4}</li>
                            <li>{homeData.payment.premium.service5}</li>
                            <li>{homeData.payment.premium.service6}</li>
                        </ul>
                        <a href={externalUrls.SignUp} target="_blank" className="btn mt-auto font-weight-bold atlas-cta cta-ghost sw-price-cta">{homeData.payment.premium.button}</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section className="jumbotron jumbotron-fluid sw-section" id="contact">
        <div className="container">
            <div className="row align-items-center justify-content-between">
                <div className="col-md-5 text-white mb-4 mb-md-0">
                    <span className="sw-accent-bar" aria-hidden="true"></span>
                    <h2 className="sw-section-title text-white font-weight-bold">{homeData.footer.title}</h2>
                    <p className="sw-contact-lead my-4">
                        {homeData.footer.part1}<br/>{homeData.footer.part2}
                    </p>
                    <ul className="list-unstyled sw-contact-info">
                        <li><span className="sw-contact-label">{homeData.footer.part3}:</span> {homeData.footer.company}</li>
                        <li><span className="sw-contact-label">{homeData.footer.part4}:</span> {homeData.footer.taxcode}</li>
                        <li><span className="sw-contact-label">{homeData.footer.part5}:</span> {homeData.footer.address}</li>
                        <li><span className="sw-contact-label">{homeData.footer.part6}:</span> {homeData.footer.email}</li>
                    </ul>
                </div>
                <div className="col-md-6">
                    <div className="sw-contact-card">
                        <form noValidate onSubmit={handleContactSubmit} onFocus={() => reCaptchaScript().catch(() => {})}>
                            {contactStatus.message && (
                                <div
                                    role="alert"
                                    className={`sw-form-alert ${contactStatus.type === "success" ? "sw-form-alert--success" : "sw-form-alert--error"}`}
                                >
                                    {contactStatus.message}
                                </div>
                            )}
                            <div className="row">
                                <div className="form-group col-md-6">
                                    <label htmlFor="name">
                                        {homeData.submit.name} <span className="sw-required-star" aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control${contactErrors.name ? " sw-input-error" : ""}`}
                                        id="name"
                                        required
                                        value={contactForm.name}
                                        onChange={handleFieldChange("name")}
                                        onBlur={handleFieldBlur("name")}
                                        aria-invalid={Boolean(contactErrors.name)}
                                        aria-describedby={contactErrors.name ? "name-error" : undefined}
                                    />
                                    {contactErrors.name && (
                                        <p id="name-error" className="sw-field-error" role="alert">{contactErrors.name}</p>
                                    )}
                                </div>
                                <div className="form-group col-md-6">
                                    <label htmlFor="email">
                                        {homeData.submit.email} <span className="sw-required-star" aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        className={`form-control${contactErrors.email ? " sw-input-error" : ""}`}
                                        id="email"
                                        required
                                        value={contactForm.email}
                                        onChange={handleFieldChange("email")}
                                        onBlur={handleFieldBlur("email")}
                                        aria-invalid={Boolean(contactErrors.email)}
                                        aria-describedby={contactErrors.email ? "email-error" : undefined}
                                    />
                                    {contactErrors.email && (
                                        <p id="email-error" className="sw-field-error" role="alert">{contactErrors.email}</p>
                                    )}
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">
                                    {homeData.submit.message} <span className="sw-required-star" aria-hidden="true">*</span>
                                </label>
                                <textarea
                                    className={`form-control${contactErrors.message ? " sw-input-error" : ""}`}
                                    id="message"
                                    rows="4"
                                    required
                                    value={contactForm.message}
                                    onChange={handleFieldChange("message")}
                                    onBlur={handleFieldBlur("message")}
                                    aria-invalid={Boolean(contactErrors.message)}
                                    aria-describedby={contactErrors.message ? "message-error" : undefined}
                                ></textarea>
                                {contactErrors.message && (
                                    <p id="message-error" className="sw-field-error" role="alert">{contactErrors.message}</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                className="btn font-weight-bold atlas-cta atlas-cta-wide cta-green mt-2"
                                id="gocontact"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? validationMsg.sending : homeData.submit.button}
                            </button>
                            <p className="sw-recaptcha-notice">
                                {validationMsg.recaptchaNoticePrefix}
                                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                                    {validationMsg.privacyPolicy}
                                </a>
                                {validationMsg.recaptchaNoticeAnd}
                                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
                                    {validationMsg.termsOfService}
                                </a>
                                {validationMsg.recaptchaNoticeSuffix}
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <footer className="jumbotron jumbotron-fluid" id="copyright">
        <div className="container">
            <div className="row justify-content-between align-items-center">
                <div className="col-md-6 text-white text-center text-md-left my-2 sw-footer-meta">
                    Copyright © 2021-{currentYear} SafeWeb.
                    <br/>
                    <a href={"/" + language + "/privacy-policy/"}>Privacy Policy</a>, <a href={"/" + language + "/eula/"}>EULA</a>
                </div>
                <div className="col-md-6 text-center text-md-right my-2" id="social-media">
                    <a href="https://www.facebook.com/groups/safewebapp" className="d-inline-flex align-items-center justify-content-center ml-2" aria-label="SafeWeb Community">
                        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                        </svg>
                    </a>
                    <a href="https://www.facebook.com/safeweb.app.vn" className="d-inline-flex align-items-center justify-content-center ml-2" aria-label="SafeWeb Facebook">
                        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                        </svg>
                    </a>
                    <a href="https://x.com/SafeWeb_app" className="d-inline-flex align-items-center justify-content-center ml-2" aria-label="SafeWeb X">
                        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </a>
                    <a href="https://www.youtube.com/channel/UC9t4hpAS5jSzPfD2JIIEvrw" className="d-inline-flex align-items-center justify-content-center ml-2" aria-label="SafeWeb YouTube">
                        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                    </a>
                    <a href="mailto:qa@safeweb.app" className="d-inline-flex align-items-center justify-content-center ml-2" aria-label="Email SafeWeb">
                        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </footer>

    <style jsx>{`
    .home-page {
        width: 100%;
        padding-top: var(--sw-header-height, 81px);
    }
    .home-page > :global(section),
    .home-page > :global(footer) {
        overflow-x: clip;
    }

    /* ===== Fixed Header ===== */
    .top-lighthouse {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 100;
        background: var(--sw-header-bg, #26314a);
        transform: translateZ(0);
        backface-visibility: hidden;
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
    .auth-actions :global(.header-cta-signup) {
        background: rgba(0, 255, 173, 0.14);
        border: 1px solid rgba(0, 255, 173, 0.48);
        color: #00ffad;
    }
    .auth-actions :global(.header-cta-signup:hover) {
        background: #00ffad;
        border-color: #00ffad;
        color: #0f172a;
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

    /* ===== Unified Section Rhythm ===== */
    .sw-section {
        padding: 5.5rem 0;
    }
    .sw-section-header {
        margin-bottom: 3.25rem;
    }
    .sw-accent-bar {
        display: inline-block;
        width: 44px;
        height: 4px;
        border-radius: 999px;
        background: linear-gradient(90deg, #00d992 0%, #38bdf8 100%);
        margin-bottom: 1rem;
    }
    .sw-accent-bar--center {
        display: block;
        margin-left: auto;
        margin-right: auto;
    }
    :global(html[data-theme="dark"]) .sw-accent-bar {
        background: linear-gradient(90deg, #00ffad 0%, #38bdf8 100%);
    }
    .home-page :global(h2.sw-section-title) {
        font-size: clamp(1.75rem, 3vw, 2.45rem) !important;
        line-height: 1.25;
        letter-spacing: -0.015em;
        margin: 0;
        color: var(--sw-text-heading, #0f172a);
    }
    .home-page :global(h2.sw-section-title a) {
        color: inherit;
        text-decoration: none;
    }

    /* ===== Hero Banner ===== */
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
        border-bottom: 1px solid rgba(148, 163, 184, 0.14);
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
        font-size: clamp(2rem, 3.15vw, 3.05rem);
        line-height: 1.22;
        letter-spacing: -0.015em;
    }
    #banner .hero-lead {
        color: rgba(226, 232, 240, 0.9) !important;
        line-height: 1.68;
        max-width: 560px;
    }
    .sw-hero-media {
        width: 100%;
        max-width: 480px;
        height: auto;
        border-radius: 22px;
        border: 1px solid rgba(0, 255, 173, 0.22);
        box-shadow: 0 24px 56px rgba(2, 6, 23, 0.55);
    }

    /* ===== Key Features Cards ===== */
    .sw-key-features {
        background: var(--sw-bg-page, #ffffff);
    }
    .sw-feature-card {
        width: 100%;
        height: 100%;
        padding: 2.25rem 1.75rem;
        border-radius: 20px;
        background: var(--sw-bg-surface, #ffffff);
        border: 1px solid var(--sw-border, #e2e8f0);
        box-shadow: var(--sw-card-shadow, 0 12px 32px rgba(15, 23, 42, 0.06));
        transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    }
    .sw-feature-card:hover {
        transform: translateY(-4px);
        border-color: rgba(0, 200, 138, 0.45);
    }
    .sw-card-title {
        font-size: 1.2rem;
        font-weight: 700;
        line-height: 1.35;
        margin-bottom: 0.75rem;
        color: var(--sw-text-heading, #0f172a);
    }
    .sw-card-desc {
        font-size: 0.97rem;
        line-height: 1.65;
        color: var(--sw-text-secondary, #475569);
        margin-bottom: 0;
    }

    /* ===== Feature Showcases ===== */
    .sw-feature-copy {
        font-size: 1.03rem;
        line-height: 1.75;
        color: var(--sw-feature-text, #475569);
    }
    .sw-feature-media {
        width: 100%;
        max-width: 500px;
        height: auto;
        border-radius: 20px;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.16);
    }
    :global(html[data-theme="dark"]) .sw-feature-media {
        border: 1px solid rgba(0, 255, 173, 0.22);
        box-shadow: 0 24px 52px rgba(2, 6, 23, 0.6);
    }

    /* ===== Pricing Cards ===== */
    .sw-pricing-section {
        background: var(--sw-bg-page, #ffffff);
        padding: 5.5rem 0 !important;
    }
    :global(html[data-theme="dark"]) .sw-pricing-section {
        background: #0f172a;
    }
    .sw-price-card {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        padding: 2.25rem 1.75rem;
        border-radius: 22px;
        background: var(--sw-bg-surface, #ffffff);
        border: 1px solid var(--sw-border, #e2e8f0);
        box-shadow: var(--sw-card-shadow, 0 12px 32px rgba(15, 23, 42, 0.06));
        transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    }
    .sw-price-card:hover {
        transform: translateY(-4px);
    }
    .sw-price-card--featured {
        position: relative;
        box-shadow: 0 22px 48px rgba(15, 23, 42, 0.24), 0 0 0 1px rgba(0, 255, 173, 0.35);
    }
    :global(html[data-theme="dark"]) .sw-price-card--featured {
        box-shadow: 0 24px 54px rgba(2, 6, 23, 0.65), 0 0 28px rgba(0, 255, 173, 0.12);
    }
    .sw-price-tier {
        font-size: 1.1rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        margin-bottom: 1.1rem;
        color: var(--sw-text-heading, #0f172a);
    }
    .sw-price-value {
        margin-bottom: 0.25rem;
    }
    .sw-price-amount {
        font-size: clamp(2rem, 3.2vw, 2.75rem);
        line-height: 1.15;
        color: var(--sw-text-heading, #0f172a);
    }
    .sw-price-card--featured .sw-price-amount {
        color: #00ffad;
    }
    .sw-price-period {
        font-size: 0.92rem;
        font-weight: 600;
        color: var(--sw-text-muted, #64748b);
        margin-bottom: 1.5rem;
    }
    .sw-price-card--featured .sw-price-period {
        color: rgba(226, 232, 240, 0.8);
    }
    .sw-price-list {
        text-align: left;
        margin: 0 auto 1.75rem;
        width: 100%;
        max-width: 260px;
        border-top: 1px solid var(--sw-border, #e2e8f0);
        padding-top: 1.25rem;
    }
    .sw-price-card--featured .sw-price-list {
        border-top-color: rgba(148, 163, 184, 0.22);
    }
    .sw-price-list li {
        padding: 0.42rem 0;
        font-size: 0.95rem;
        line-height: 1.5;
    }
    .sw-price-cta {
        width: 100%;
        max-width: 220px;
        align-self: center;
    }

    /* ===== Contact Us ===== */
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
    .sw-contact-lead {
        color: rgba(226, 232, 240, 0.88) !important;
        line-height: 1.7;
    }
    .sw-contact-info li {
        padding: 0.35rem 0;
        color: rgba(226, 232, 240, 0.92);
        font-size: 0.97rem;
    }
    .sw-contact-label {
        color: #00ffad;
        font-weight: 600;
    }
    .sw-contact-card {
        background: rgba(15, 23, 42, 0.56);
        border: 1px solid rgba(148, 163, 184, 0.2);
        border-radius: 20px;
        padding: 2rem;
        box-shadow: 0 20px 44px rgba(2, 6, 23, 0.35);
    }
    #contact :global(.form-control) {
        background: rgba(15, 23, 42, 0.55);
        border: 1px solid rgba(0, 255, 173, 0.4);
        border-radius: 10px;
        color: #f8fafc;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
    }
    #contact :global(.form-control:focus) {
        background: rgba(15, 23, 42, 0.8);
        border-color: #00ffad;
        box-shadow: 0 0 0 3px rgba(0, 255, 173, 0.18);
        color: #ffffff;
    }
    #contact :global(.form-control.sw-input-error) {
        border-color: #f87171 !important;
        box-shadow: 0 0 0 2px rgba(248, 113, 113, 0.18);
    }
    #contact :global(.form-control.sw-input-error:focus) {
        border-color: #f87171 !important;
        box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.25);
    }
    .sw-required-star {
        color: #f87171;
        margin-left: 2px;
    }
    .sw-field-error {
        color: #fca5a5 !important;
        font-size: 0.82rem;
        font-weight: 500;
        margin: 0.35rem 0 0;
        line-height: 1.4;
    }
    .sw-form-alert {
        padding: 0.75rem 1rem;
        border-radius: 10px;
        font-size: 0.9rem;
        font-weight: 500;
        margin-bottom: 1.1rem;
    }
    .sw-form-alert--success {
        background: rgba(0, 255, 173, 0.14);
        border: 1px solid rgba(0, 255, 173, 0.45);
        color: #a7f3d0;
    }
    .sw-form-alert--error {
        background: rgba(239, 68, 68, 0.16);
        border: 1px solid rgba(248, 113, 113, 0.45);
        color: #fecaca;
    }
    .sw-recaptcha-notice {
        margin: 0.75rem 0 0;
        font-size: 0.75rem;
        line-height: 1.5;
        color: rgba(203, 213, 225, 0.78);
        text-align: center;
    }
    .sw-recaptcha-notice a {
        color: #00ffad;
        text-decoration: underline;
    }
    .sw-recaptcha-notice a:hover {
        color: #6ee7b7;
    }

    /* ===== Footer ===== */
    .sw-footer-meta {
        font-size: 0.94rem;
        line-height: 1.65;
    }
    .sw-footer-meta a {
        color: #00ffad;
    }

    /* ===== Responsive ===== */
    @media (min-width: 768px) {
        #banner {
            display: flex;
            align-items: center;
            min-height: calc(100vh - 74px);
            min-height: calc(100dvh - 74px);
            padding-top: 3rem;
            padding-bottom: 4rem;
        }
        #banner h1 {
            margin-top: 0 !important;
        }
        .sw-price-card--featured {
            transform: translateY(-6px);
        }
        .sw-price-card--featured:hover {
            transform: translateY(-10px);
        }
    }
    @media (max-width: 991.98px) {
        #banner .hero-lead {
            margin-left: auto;
            margin-right: auto;
        }
    }
    @media screen and (max-width: 991.98px) and (min-width: 768px) {
        .auth-actions :global(.atlas-cta) {
            padding: 8px 18px !important;
            font-size: 0.9rem;
        }
    }
    @media screen and (max-width: 767.98px) {
        .home-page {
            padding-top: var(--sw-header-height, 118px);
        }
        .sw-section,
        .sw-pricing-section {
            padding: 3.5rem 0 !important;
        }
        .sw-section-header {
            margin-bottom: 2.25rem;
        }
        .sw-accent-bar--responsive {
            display: block;
            margin-left: auto;
            margin-right: auto;
        }
        .sw-contact-card {
            padding: 1.35rem;
        }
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


