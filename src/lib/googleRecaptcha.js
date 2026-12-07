import ENV from '../../env.json';

let recaptchaPromise = null;

export function reCaptchaScript() {
	if (typeof window === 'undefined') return Promise.resolve(null);
	if (window.grecaptcha) return Promise.resolve(window.grecaptcha);
	if (recaptchaPromise) return recaptchaPromise;

	recaptchaPromise = new Promise((resolve, reject) => {
		const script = document.createElement('script');
		script.type = 'text/javascript';
		script.async = true;
		script.src = 'https://www.google.com/recaptcha/api.js?render=' + ENV.RECAPTCHA_KEY;
		script.onload = () => resolve(window.grecaptcha || null);
		script.onerror = (err) => {
			recaptchaPromise = null;
			reject(err);
		};
		document.head.appendChild(script);
	});

	return recaptchaPromise;
}
