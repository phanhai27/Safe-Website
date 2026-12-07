import '../i18n/init';
import i18next from 'i18next';
import Head from 'next/head';
import { useEffect } from 'react';
import TagManager from 'react-gtm-module';
import { ThemeProvider } from '../components/ThemeProvider';

function App ({ Component, pageProps }) {
	i18next.changeLanguage(pageProps.language);
	useEffect(() => {
		let cancelled = false;
		const initGtm = () => {
			if (!cancelled) {
				TagManager.initialize({ gtmId: 'GTM-W4FP622' });
			}
		};

		if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
			const idleId = window.requestIdleCallback(initGtm, { timeout: 2500 });
			return () => {
				cancelled = true;
				window.cancelIdleCallback(idleId);
			};
		}

		const timer = setTimeout(initGtm, 2000);
		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	}, []);
	return (
		<ThemeProvider>
			<Head>
				<meta key="viewport" name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
			</Head>
			<Component {...pageProps} />
		</ThemeProvider>
	);
};

export default App;
