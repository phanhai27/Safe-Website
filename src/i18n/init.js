import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import { defaultLanguage } from './config';
import enDict from '../locales/en/dictionary.json';
import viDict from '../locales/vi/dictionary.json';
import zhDict from '../locales/zh/dictionary.json';
import jaDict from '../locales/ja/dictionary.json';

const locales = {
	en: { translations: enDict },
	vi: { translations: viDict },
	zh: { translations: zhDict },
	ja: { translations: jaDict },
};

const detection = {
	// order and from where user language should be detected
	order: [
		'querystring',
		'cookie',
		'localStorage',
		'sessionStorage',
		'navigator',
		'htmlTag',
		'path',
		'subdomain',
	],

	// keys or params to lookup language from
	lookupCookie: 'lng',
	lookupLocalStorage: 'lng',
	lookupFromPathIndex: 0,
	lookupFromSubdomainIndex: 0,

	// cache user language on
	caches: ['localStorage', 'cookie'],
	excludeCacheFor: ['cimode'], // languages to not persist (cookie, localStorage)

	// optional set cookie options, reference:[MDN Set-Cookie docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie)
	cookieOptions: { path: '/', sameSite: 'strict' },
};

i18next.use(LanguageDetector).init({
	detection: detection,
	fallbackLng: defaultLanguage,
	resources: locales,
	ns: ['translations'],
	defaultNS: 'translations',
	returnObjects: true,
	debug: false,
	interpolation: {
		escapeValue: false, // not needed for react!!
	},
	react: {
		wait: true,
	},
});

export default i18next;
