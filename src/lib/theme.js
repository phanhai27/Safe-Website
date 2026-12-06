export const THEME_STORAGE_KEY = 'safeweb-theme';
export const THEME_PREFERENCES = ['system', 'light', 'dark'];

export function isValidPreference(value) {
	return value === 'system' || value === 'light' || value === 'dark';
}

export function getSystemTheme() {
	if (typeof window === 'undefined' || !window.matchMedia) {
		return 'light';
	}
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredPreference() {
	if (typeof window === 'undefined') {
		return 'system';
	}
	try {
		const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
		return isValidPreference(raw) ? raw : 'system';
	} catch (e) {
		return 'system';
	}
}

export function savePreference(preference) {
	if (typeof window === 'undefined') {
		return;
	}
	const safePref = isValidPreference(preference) ? preference : 'system';
	try {
		window.localStorage.setItem(THEME_STORAGE_KEY, safePref);
	} catch (e) {
		// Ignore storage errors in private mode or restricted environments
	}
}

export function resolveTheme(preference) {
	if (preference === 'light' || preference === 'dark') {
		return preference;
	}
	return getSystemTheme();
}

export function applyThemeToDocument(preference) {
	if (typeof document === 'undefined') {
		return 'light';
	}
	const safePref = isValidPreference(preference) ? preference : 'system';
	const resolved = resolveTheme(safePref);
	const root = document.documentElement;
	root.setAttribute('data-theme', resolved);
	root.setAttribute('data-theme-preference', safePref);
	root.style.colorScheme = resolved;
	return resolved;
}

export function getNextPreference(current) {
	const idx = THEME_PREFERENCES.indexOf(current);
	if (idx === -1) {
		return 'light';
	}
	return THEME_PREFERENCES[(idx + 1) % THEME_PREFERENCES.length];
}

// Blocking inline script executed in <Head> before first paint to prevent FOUC
export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var p=window.localStorage.getItem(k);if(p!=='light'&&p!=='dark'&&p!=='system'){p='system';}var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var r=(p==='light'||p==='dark')?p:(m?'dark':'light');var d=document.documentElement;d.setAttribute('data-theme',r);d.setAttribute('data-theme-preference',p);d.style.colorScheme=r;}catch(e){}})();`;
