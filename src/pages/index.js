import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import i18next from 'i18next';
import ENV from '../../env.json';

const DEFAULT_TITLE = 'SafeWeb — Safe Internet & Focus Mode for Families';
const DEFAULT_DESCRIPTION =
	'Protect your kids online and stay focused on PC. Block harmful websites, games, and distracting apps from your phone in real time with SafeWeb.';
const OG_IMAGE_URL = ENV.BASE_URL + '/static/img/og-safeweb-home.png';
const ROOT_URL = ENV.BASE_URL + '/';

export default function Home() {
	const router = useRouter();

	React.useEffect(() => {
		const detected = (i18next.language || 'en').substring(0, 2);
		router.push('/' + detected);
	}, [router]);

	return (
		<Head>
			<meta charSet="UTF-8" />
			<meta key="viewport" name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
			<title>{DEFAULT_TITLE}</title>
			<meta name="description" content={DEFAULT_DESCRIPTION} />
			<link rel="canonical" href={ROOT_URL} />

			<meta itemProp="name" content={DEFAULT_TITLE} />
			<meta itemProp="description" content={DEFAULT_DESCRIPTION} />
			<meta itemProp="image" content={OG_IMAGE_URL} />

			<meta property="og:type" content="website" />
			<meta property="og:site_name" content="SafeWeb" />
			<meta property="og:locale" content="en_US" />
			<meta property="og:url" content={ROOT_URL} />
			<meta property="og:title" content={DEFAULT_TITLE} />
			<meta property="og:description" content={DEFAULT_DESCRIPTION} />
			<meta property="og:image" content={OG_IMAGE_URL} />
			<meta property="og:image:secure_url" content={OG_IMAGE_URL} />
			<meta property="og:image:type" content="image/png" />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content={DEFAULT_TITLE} />

			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:url" content={ROOT_URL} />
			<meta name="twitter:title" content={DEFAULT_TITLE} />
			<meta name="twitter:description" content={DEFAULT_DESCRIPTION} />
			<meta name="twitter:image" content={OG_IMAGE_URL} />
			<meta name="twitter:image:alt" content={DEFAULT_TITLE} />

			<link rel="icon" href="/favicon.ico" sizes="32x32" type="image/png" />
		</Head>
	);
}
