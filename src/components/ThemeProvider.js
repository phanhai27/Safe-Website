import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
	THEME_STORAGE_KEY,
	applyThemeToDocument,
	getNextPreference,
	getStoredPreference,
	isValidPreference,
	savePreference,
} from '../lib/theme';

const ThemeContext = createContext({
	preference: 'system',
	resolvedTheme: 'light',
	mounted: false,
	setPreference: () => {},
	cyclePreference: () => {},
});

export function ThemeProvider({ children }) {
	const [preference, setPreferenceState] = useState('system');
	const [resolvedTheme, setResolvedTheme] = useState('light');
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const initialPref = getStoredPreference();
		const initialResolved = applyThemeToDocument(initialPref);
		setPreferenceState(initialPref);
		setResolvedTheme(initialResolved);
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!mounted || typeof window === 'undefined') {
			return undefined;
		}

		const mediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

		const handleSystemChange = () => {
			if (preference === 'system') {
				const nextResolved = applyThemeToDocument('system');
				setResolvedTheme(nextResolved);
			}
		};

		if (mediaQuery) {
			if (typeof mediaQuery.addEventListener === 'function') {
				mediaQuery.addEventListener('change', handleSystemChange);
			} else if (typeof mediaQuery.addListener === 'function') {
				mediaQuery.addListener(handleSystemChange);
			}
		}

		const handleStorage = (event) => {
			if (event.key !== THEME_STORAGE_KEY) {
				return;
			}
			const nextPref = isValidPreference(event.newValue) ? event.newValue : 'system';
			const nextResolved = applyThemeToDocument(nextPref);
			setPreferenceState(nextPref);
			setResolvedTheme(nextResolved);
		};

		window.addEventListener('storage', handleStorage);

		return () => {
			if (mediaQuery) {
				if (typeof mediaQuery.removeEventListener === 'function') {
					mediaQuery.removeEventListener('change', handleSystemChange);
				} else if (typeof mediaQuery.removeListener === 'function') {
					mediaQuery.removeListener(handleSystemChange);
				}
			}
			window.removeEventListener('storage', handleStorage);
		};
	}, [mounted, preference]);

	const setPreference = useCallback((nextPref) => {
		const safePref = isValidPreference(nextPref) ? nextPref : 'system';
		savePreference(safePref);
		const nextResolved = applyThemeToDocument(safePref);
		setPreferenceState(safePref);
		setResolvedTheme(nextResolved);
	}, []);

	const cyclePreference = useCallback(() => {
		setPreferenceState((prev) => {
			const nextPref = getNextPreference(prev);
			savePreference(nextPref);
			const nextResolved = applyThemeToDocument(nextPref);
			setResolvedTheme(nextResolved);
			return nextPref;
		});
	}, []);

	const value = useMemo(
		() => ({
			preference,
			resolvedTheme,
			mounted,
			setPreference,
			cyclePreference,
		}),
		[preference, resolvedTheme, mounted, setPreference, cyclePreference]
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	return useContext(ThemeContext);
}
