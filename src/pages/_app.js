import '../i18n/init';
import i18next from 'i18next';
import Head from 'next/head';
import { useEffect } from 'react';
import TagManager from 'react-gtm-module';
import { ThemeProvider } from '../components/ThemeProvider';

function App ({ Component, pageProps }) {
	i18next.changeLanguage(pageProps.language);
	useEffect(() => {
		TagManager.initialize({ gtmId: "GTM-W4FP622" })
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
